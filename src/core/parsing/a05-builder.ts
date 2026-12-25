import { CONSTANTS } from '../data/constants';
import { LANGUAGE } from '../data/language';
import { modelManager } from '../services/model-manager';
import * as _ from '../lib/collections';
import { formatDate, formatTime, vsprintf } from '../lib/format';
import { isDefined } from '../lib/objects';

const getNameFromClassification = (classification: any) => {
    return classification.getName ? classification.getName() : classification.name;
};

/**
 * Function return verb syntax code for frame fact
 *
 * Code depend on verb complement type and contain separation between preposition
 *
 * @param verbComplement Complement of verb entity syntax
 * @param phrase Syntax phrase
 * @returns {*}
 */
const getVerSyntaxCode = (verbComplement: any, phrase: any) => {
    const index = !phrase ? 0 : phrase.name.indexOf('+') === -1 ? 1 : 2;
    // not every combination in a file has its own code, so keep the one that was loaded
    return verbComplement.loadedCode ?? verbComplement.code[index];
};

/**
 * Get codes array of prepositions in phrase
 * @param phrase object
 * @returns {*}
 */
const getPrepositionsCodes = (phrase: any) => {
    if (!phrase) {
        return [0, 0, 0, 0];
    }
    const prepositions = phrase.prepositions;
    const prepositionsCodes: any[] = [],
        items = prepositions.split('something');
    _.pull(items, '');
    _.forEach(items, (item: any) => {
        if (item.indexOf('/') !== -1) {
            _.forEach(item.split('/'), (preposition: any) => {
                prepositionsCodes.push(getPrepositionCode(preposition.trim()));
            });
        } else {
            prepositionsCodes.push(getPrepositionCode(item.trim()));
            prepositionsCodes.push(0);
        }
    });

    /**
     * Get preposition code from LANGUAGE.EN.PREPOSITIONS map by name
     * @param preposition name
     * @returns {*}
     */
    function getPrepositionCode(preposition: any) {
        return _.find(LANGUAGE.EN.PREPOSITIONS, (item: any) => {
            return item.name === preposition;
        }).code;
    }

    return prepositionsCodes.length === 2 ? prepositionsCodes.concat([0, 0]) : prepositionsCodes;
};

/**
 * Get subclasses of parent of entity or neighbors of entity
 * @param entity
 * @param list of subclasses to filling (as return)
 */
function fetchSubclassesToMap(entity: any, list: any) {
    _.forEach(entity.getParentClassifications().toWhichIsSubclass, (classification: any) => {
        const name = getNameFromClassification(classification);
        list.push(name);
    });
}

/**
 * Handler to find preposition by name
 * @param name
 * @returns {Function}
 */
function findPrepositionByNameHandler(name: any) {
    return (preposition: any) => {
        return preposition.name === name;
    };
}

/**
 * Method create array of string a05 presentation of relationship connections
 * @param connection One of relationship connection
 * @param relationship Relationship object
 * @param entitiesMap Map name to prolog entity identifier
 * @returns {*}
 */
function createConnectionA05(connection: any, relationship: any, entitiesMap: any) {
    if (connection.loaded) {
        return _.map(connection.loaded, ({ template, from, to }: any) => {
            return vsprintf(template, [entitiesMap[from.name], entitiesMap[to.name]]);
        });
    }

    const object = relationship.objectEntity;
    const subject = relationship.subjectEntity;

    //primary entity for cases when adjective/verb always first for entities identifier sequence
    const primaryEntity = object.isNoun() && !subject.isNoun() ? subject : object;
    const secondEntity = object.isNoun() && !subject.isNoun() ? object : subject;

    let firstId = entitiesMap[primaryEntity.name];
    let secondId = entitiesMap[secondEntity.name];
    if (connection.swap) {
        //case for swap relationship when object depend on object
        firstId = entitiesMap[secondEntity.name];
        secondId = entitiesMap[primaryEntity.name];
    }

    if (connection.type === LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION) {
        return [vsprintf(connection.a05, [firstId, secondId])];
    }
    if (connection.type === LANGUAGE.RELATIONSHIP_TYPE.SYNTAX) {
        const attributes: any[] = [];
        if (connection.prepositions) {
            for (let index = 0; index < connection.prepositions.length; index++) {
                const preposition = _.find(
                    LANGUAGE.EN.PREPOSITIONS,
                    findPrepositionByNameHandler(connection.prepositions[index]),
                );
                attributes.push(vsprintf(connection.a05, [preposition.code, firstId, secondId]));
            }
        }
        return attributes;
    }
    if (connection.type === LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION_ONLY) {
        return connection.a05 ? [vsprintf(connection.a05, [firstId, secondId])] : [];
    }
}

/**
 *      A class that will build a A05 formatted string from the models. The constructor takes following arguments
 *      @dbModel - a collection of DBTableModelDrawableEntity objects
 *      @languageModel - a collection of ConceptualModelDrawableEntity objects
 */

export class A05Builder {
    dbModel: any;
    entitiesModel: any;
    result: any;

    constructor(dbModel: any, entitiesModelVar: any) {
        this.dbModel = dbModel;
        this.entitiesModel = entitiesModelVar;
        this.result = '';
    }

    /**
     * Process database model to a05 code
     * @returns {string}
     */
    processDBModel() {
        const result: any[] = [];

        _.forEach(this.dbModel, (dbTable: any) => {
            result.push(vsprintf('table($%s$,$%s$).', [dbTable.entity.creator, dbTable.entity.name]));
            const keys: any[] = [];
            _.forEach(dbTable.entity.columns, (column: any) => {
                result.push(
                    vsprintf('column($%s$,$%s$,$%s$,colinfo($%s$,$%s$),$%s$,$n$).', [
                        dbTable.entity.creator,
                        dbTable.entity.name,
                        column.name,
                        handleColumnType(column.type),
                        handleColumnLength(column.length),
                        column.caseConversion,
                    ]),
                );

                if (column.excluded) {
                    result.push(
                        vsprintf('exclude_column($%s$,$%s$,$%s$).', [dbTable.entity.creator, dbTable.entity.name, column.name]),
                    );
                }

                if (column.isKey) {
                    keys.push(column.name);
                }
            });

            if (keys.length > 0) {
                result.push(vsprintf('key($%s$,$%s$,[$%s$]).', [dbTable.entity.creator, dbTable.entity.name, keys.join('$,$')]));
            }

            _.forEach(dbTable.connections, (connection: any) => {
                if (connection.isReverce) {
                    return true;
                }

                if (connection.isJoin) {
                    if (connection.type === LANGUAGE.DEPENDENCY.SUPERSET) {
                        result.push(
                            vsprintf('join_path($%s$,$%s$,[$%s$],$%s$,$%s$,[$%s$]).', [
                                connection.subject.entity.creator,
                                connection.subject.entity.name,
                                connection.to.entity.name,
                                connection.object.entity.creator,
                                connection.object.entity.name,
                                connection.from.entity.name,
                            ]),
                        );
                    }
                    if (connection.type === LANGUAGE.DEPENDENCY.SUBSET) {
                        result.push(
                            vsprintf('join_path($%s$,$%s$,[$%s$],$%s$,$%s$,[$%s$]).', [
                                connection.object.entity.creator,
                                connection.object.entity.name,
                                connection.from.entity.name,
                                connection.subject.entity.creator,
                                connection.subject.entity.name,
                                connection.to.entity.name,
                            ]),
                        );
                    }
                }
                if (connection.isInclusion) {
                    result.push(
                        vsprintf('inc_dep($%s$,$%s$,[$%s$],$%s$,$%s$,[$%s$]).', [
                            connection.subject.entity.creator,
                            connection.subject.entity.name,
                            connection.to.entity.name,
                            connection.object.entity.creator,
                            connection.object.entity.name,
                            connection.from.entity.name,
                        ]),
                    );
                }
            });
        });

        function handleColumnType(type: any) {
            const length = type.length;
            const TOTAL_LENGTH = 8;
            for (let i = 0; i < TOTAL_LENGTH - length; i++) {
                type += ' ';
            }
            return type;
        }

        function handleColumnLength(length: any) {
            return typeof length === 'string' && length.indexOf(',') > -1 ? '(' + length + ')' : length;
        }

        return result.join('\n');
    }

    /**
     * Process language model to a05 code
     * @returns {Array}
     */
    processLanguageModel() {
        let result: any[] = [];
        let subtypesIntersects: any[] = [];
        const entitiesMap: any = {};
        const disjointsMap: any = {};
        let entityCounter = 0;
        let termsCounter = 0;
        let compoundEntityCounter = 0;

        const terms: any[] = [];

        /**
         * Generating term names
         * @returns {string}
         */
        function createNextTermName() {
            termsCounter++;
            return 't' + termsCounter;
        }

        /**
         * Convert term to a05 code
         *
         * Terms can be basic and `compound`, this  method process basic term
         *
         * @param term object
         * @param entityName
         */
        function processSimpleTerm(term: any, entityName: any) {
            const processedTerm = processAndReuseTerm(term);

            result.push(vsprintf('image($%s$,$%s$).', [entityName, processedTerm.id]));
        }

        /**
         * Generate full a05 code of `term` and return generated term name
         * @param term object
         * @returns {string}
         */
        function processTerm(term: any) {
            const termName = createNextTermName();
            result.push(vsprintf('term($%s$,$%s$).', [termName, term.name]));
            processTermCategoryAndSyntax(term, termName);
            return termName;
        }

        /**
         * Generate a05 code of `term` + fill up `terms` array or mark term as reused
         * @param term object
         * @returns {{reused: boolean, id: *}}
         */
        var processAndReuseTerm = (term: any) => {
            const exist = _.find(terms, (existTerm: any) => {
                //faster way to avoid $$hashKey property
                return _.isEqual(_.omit(existTerm.term, ['$$hashKey']), _.omit(term, ['$$hashKey']));
            });
            let id: any = null;
            let reused = false;
            if (!exist) {
                id = processTerm(term);
                terms.push({ id: id, term: term });
            } else {
                id = exist.id;
                reused = true;
            }
            return { reused: reused, id: id };
        };

        /**
         * Convert term to a05 code
         *
         * Terms can be basic and `compound`, this  method process `compound` term
         *
         * @param term object
         */
        function processCompoundTerm(term: any) {
            const processedTerm = processAndReuseTerm(term);
            if (!processedTerm.reused) {
                entityCounter++;
                const engineEntityName = 'e' + entityCounter;
                const compoundEntityName = '___epe' + (compoundEntityCounter === 0 ? '' : compoundEntityCounter - 1);
                result.push(vsprintf('description($%s$,$%s$).', [engineEntityName, compoundEntityName]));
                result.push(vsprintf('subtype($%s$,$thing$).', [engineEntityName]));
                result.push(vsprintf('image($%s$,$%s$).', [engineEntityName, processedTerm.id]));
            }
            compoundEntityCounter++;
            return processedTerm.id;
        }

        /**
         * Generate a05 `category` and `syntax` code based on term part of speech
         * @param term object
         * @param termName generated a05 term`s name
         */
        function processTermCategoryAndSyntax(term: any, termName: any) {
            result.push(vsprintf('category($%s$,$%s$).', [termName, term.type]));
            switch (term.type) {
                case LANGUAGE.WORD_TYPE.NOUN: {
                    const singular = term.nounGrammar.singular ? term.nounGrammar.singular : '';
                    const plural = term.nounGrammar.plural ? term.nounGrammar.plural : '';
                    const he = term.nounGrammar.he ? 'h' : '';
                    const she = term.nounGrammar.she ? 's' : '';
                    const it = term.nounGrammar.it ? 'i' : '';
                    result.push(vsprintf('syntax($%s$,[$%s$,$%s$,$%s$]).', [termName, singular, plural, he + she + it]));
                    break;
                }
                case LANGUAGE.WORD_TYPE.ADJECTIVE: {
                    const base = term.adjectiveGrammar.base;
                    const comparative = term.adjectiveGrammar.comparative;
                    const superlative = term.adjectiveGrammar.superlative;

                    result.push(vsprintf('syntax($%s$,[$%s$,$%s$,$%s$]).', [termName, base, comparative, superlative]));
                    break;
                }
                case LANGUAGE.WORD_TYPE.VERB: {
                    const todo = term.verbGrammar.todo;
                    const nowdoes = term.verbGrammar.nowdoes;
                    const yesterdaydid = term.verbGrammar.yesterdaydid;
                    const hasdone = term.verbGrammar.hasdone;
                    const isdoing = term.verbGrammar.isdoing;
                    result.push(
                        vsprintf('syntax($%s$,[$%s$,$%s$,$%s$,$%s$,$%s$]).', [
                            termName,
                            todo,
                            nowdoes,
                            yesterdaydid,
                            hasdone,
                            isdoing,
                        ]),
                    );
                    break;
                }
                case LANGUAGE.WORD_TYPE.PROPER_NAME: {
                    result.push(vsprintf('syntax($%s$,[$%s$]).', [termName, term.name]));
                    break;
                }
                default: {
                    console.log('a05-builder "' + term.type + '" term type is not supported to build term');
                }
            }
        }

        // quick return if model is null
        if (!isDefined(this.entitiesModel)) {
            return result;
        }

        // mapping entities name to generated a05 entities ids|names
        _.forEach(this.entitiesModel.languageModel, (entityWrapper: any, i: any) => {
            const entity = entityWrapper.entity;
            entitiesMap[entity.name] = 'e' + ++entityCounter;
        });

        // generate basic a05 code
        _.forEach(this.entitiesModel.languageModel, (entityWrapper: any, i: any) => {
            const entity = entityWrapper.entity;
            const entityName = entitiesMap[entity.name];

            result.push(vsprintf('description($%s$,$%s$).', [entityName, entity.name]));

            _.forEach(entity.classifications, (classification: any) => {
                let name = getNameFromClassification(classification.parent);
                name = entitiesMap[name] ? entitiesMap[name] : name;

                let classificationName = vsprintf('subtype($%s$,$%s$).', [entityName, name]);

                switch (classification.type) {
                    case LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS:
                        break;
                    case LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE:
                        classificationName = vsprintf('instance($%s$,$%s$).', [name, entityName]);
                        break;
                    case LANGUAGE.ENTITY_CLASSIFICATION.COMPOSITE:
                    default:
                        throw 'Classification ' + name + ' is not supported';
                }

                result.push(classificationName);
            });

            // terms processing
            _.forEach(entity.terms, (term: any, j: any) => {
                // compound terms processing
                if (term.isCompoundTerm()) {
                    let termName: any,
                        compoundTermNames: any[] = [];
                    // each type of mixin terms has individual processing
                    switch (term.compoundType) {
                        case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN: {
                            _.forEach(term.terms, (cTerm: any) => {
                                compoundTermNames.push(processCompoundTerm(cTerm));
                            });
                            termName = createNextTermName();
                            result.push(vsprintf('category($%s$,$noun$).', [termName]));
                            result.push(
                                vsprintf('term($%s$,adj($%s$,$%s$)).', [termName, compoundTermNames[0], compoundTermNames[1]]),
                            );
                            result.push(vsprintf('cterm($%s$,$%s$).', [termName, term.name]));
                            result.push(
                                vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$an1$]).', [
                                    compoundTermNames[1],
                                    termName,
                                    compoundTermNames[0],
                                ]),
                            );
                            result.push(vsprintf('image($%s$,$%s$).', [entityName, termName]));
                            break;
                        }
                        case LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NOUN: {
                            //second noun should be processed first
                            _.forEachRight(term.terms, (cTerm: any) => {
                                compoundTermNames.push(processCompoundTerm(cTerm));
                            });
                            termName = createNextTermName();
                            result.push(vsprintf('category($%s$,$noun$).', [termName]));
                            result.push(
                                vsprintf('term($%s$,appos($%s$,$%s$)).', [termName, compoundTermNames[1], compoundTermNames[0]]),
                            );
                            result.push(vsprintf('cterm($%s$,$%s$).', [termName, term.name]));
                            result.push(
                                vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$nn1$]).', [
                                    compoundTermNames[0],
                                    termName,
                                    compoundTermNames[1],
                                ]),
                            );
                            result.push(vsprintf('image($%s$,$%s$).', [entityName, termName]));
                            break;
                        }
                        case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NAME: {
                            _.forEach(term.terms, (cTerm: any) => {
                                compoundTermNames.push(processCompoundTerm(cTerm));
                            });
                            termName = createNextTermName();
                            result.push(vsprintf('category($%s$,$noun$).', [termName]));
                            result.push(
                                vsprintf('term($%s$,adj($%s$,$%s$)).', [termName, compoundTermNames[0], compoundTermNames[1]]),
                            );
                            result.push(vsprintf('cterm($%s$,$%s$).', [termName, term.name]));
                            result.push(
                                vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$an2$])).', [
                                    compoundTermNames[0],
                                    termName,
                                    compoundTermNames[1],
                                ]),
                            );
                            result.push(vsprintf('image($%s$,$%s$).', [entityName, termName]));
                            break;
                        }
                        case LANGUAGE.COMPOUND_TERM_TYPE.NAME_NOUN: {
                            _.forEach(term.terms, (cTerm: any) => {
                                compoundTermNames.push(processCompoundTerm(cTerm));
                            });
                            termName = createNextTermName();
                            result.push(vsprintf('category($%s$,$noun$).', [termName]));
                            result.push(
                                vsprintf('term($%s$,appos($%s$,$%s$)).', [termName, compoundTermNames[0], compoundTermNames[1]]),
                            );
                            result.push(vsprintf('cterm($%s$,$%s$).', [termName, term.name]));
                            result.push(
                                vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$nn2$]).', [
                                    compoundTermNames[1],
                                    termName,
                                    compoundTermNames[0],
                                ]),
                            );
                            result.push(vsprintf('image($%s$,$%s$).', [entityName, termName]));
                            break;
                        }
                        case LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NAME: {
                            //second noun should be processed first
                            _.forEachRight(term.terms, (cTerm: any) => {
                                compoundTermNames.push(processCompoundTerm(cTerm));
                            });
                            termName = createNextTermName();
                            result.push(vsprintf('category($%s$,$noun$).', [termName]));
                            result.push(
                                vsprintf('term($%s$,appos($%s$,$%s$)).', [termName, compoundTermNames[0], compoundTermNames[1]]),
                            );
                            result.push(vsprintf('cterm($%s$,$%s$).', [termName, term.name]));
                            result.push(
                                vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$nn3$]).', [
                                    compoundTermNames[1],
                                    termName,
                                    compoundTermNames[0],
                                ]),
                            );
                            result.push(vsprintf('image($%s$,$%s$).', [entityName, termName]));
                            break;
                        }
                        case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN_NOUN: {
                            _.forEach(term.terms, (cTerm: any) => {
                                compoundTermNames.push(processCompoundTerm(cTerm));
                            });
                            const tempTermName = createNextTermName();
                            termName = createNextTermName();
                            result.push(vsprintf('category($%s$,$noun$).', [tempTermName]));
                            result.push(vsprintf('category($%s$,$noun$).', [termName]));
                            result.push(
                                vsprintf('term($%s$,appos($%s$,$%s$)).', [
                                    tempTermName,
                                    compoundTermNames[1],
                                    compoundTermNames[2],
                                ]),
                            );
                            result.push(vsprintf('term($%s$,adj($%s$,$%s$)).', [termName, compoundTermNames[0], tempTermName]));
                            result.push(vsprintf('cterm($%s$,$%s$).', [termName, term.name]));
                            result.push(
                                vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$nn1$]).', [
                                    compoundTermNames[2],
                                    tempTermName,
                                    compoundTermNames[1],
                                ]),
                            );
                            result.push(
                                vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$ann1$]).', [
                                    tempTermName,
                                    termName,
                                    compoundTermNames[0],
                                ]),
                            );
                            ++entityCounter;
                            result.push(
                                vsprintf('description($%s$,$%s$).', [
                                    'e' + entityCounter,
                                    '___epe' + (compoundEntityCounter - 1),
                                ]),
                            );
                            result.push(vsprintf('subtype($%s$,$thing$).', ['e' + entityCounter]));
                            result.push(vsprintf('image($%s$,$%s$).', ['e' + entityCounter, tempTermName]));
                            result.push(vsprintf('image($%s$,$%s$).', [entityName, termName]));
                            compoundEntityCounter++;
                            break;
                        }
                    }
                    return;
                }

                //process basic term if term is not compound
                processSimpleTerm(term, entityName);
            });

            // if entity has phrase (or special case as verb) set up a05 `frame` code
            if (entity.phrase || entity.verbComplement) {
                switch (entity.type) {
                    case LANGUAGE.WORD_TYPE.NOUN:
                    case LANGUAGE.WORD_TYPE.ADJECTIVE: {
                        result.push(
                            vsprintf('frame($%s$,[$0$,%s,%s,%s,%s]).', [entityName].concat(getPrepositionsCodes(entity.phrase))),
                        );
                        break;
                    }
                    case LANGUAGE.WORD_TYPE.VERB: {
                        const verbSyntaxCode = getVerSyntaxCode(entity.verbComplement, entity.phrase);
                        result.push(
                            vsprintf(
                                'frame($%s$,[$%s$,%s,%s,%s,%s]).',
                                [entityName, verbSyntaxCode].concat(getPrepositionsCodes(entity.phrase)),
                            ),
                        );
                        break;
                    }
                }
            }

            if (entity.sql) {
                result.push(vsprintf('sql($%s$,$%s$).', [entityName, entity.sql]));
            }
            if (entity.dbcommand) {
                result.push(vsprintf('db($%s$,set(%s)).', [entityName, entity.dbcommand]));
            }
            if (entity.unitOfMeasure) {
                result.push(
                    vsprintf('unit_of_measure($%s$,$%s$,%s).', [
                        entityName,
                        entity.unitOfMeasure.name,
                        entity.unitOfMeasure.scaleFactor,
                    ]),
                );
            }
        });

        // generate constituents and disjoint a05 codes
        _.forEach(this.entitiesModel.languageModel, (entityWrapper: any, i: any) => {
            const entity = entityWrapper.entity;

            const entityName = entitiesMap[entity.name];

            const argumetns: any[] = [];

            _.forEach(entity.constituents, (constituent: any) => {
                argumetns.push(entitiesMap[constituent]);
            });

            if (entity.constituents.length > 0) {
                result.push(vsprintf('has_parts($%s$,[$%s$]).', [entityName, argumetns.join('$,$')]));
            }

            _.forEach(entity.disjoints, (disjoint: any) => {
                const sortedDisjoints = [entityName, entitiesMap[disjoint.name]].sort();
                const sortedDisjointsString = sortedDisjoints.join();
                if (!disjointsMap[sortedDisjointsString]) {
                    disjointsMap[sortedDisjointsString] = true;
                    result.push(vsprintf('disjoint($%s$,$%s$).', sortedDisjoints));
                }
            });

            const classificationsList: any[] = [];

            // fill up classificationsList array by class siblings of entity
            fetchSubclassesToMap(entity, classificationsList);

            // searching for intersects entity and disjoints
            _.forEach(entity.disjoints, (disjoint: any) => {
                const disjointClassificationsList: any[] = [];
                fetchSubclassesToMap(disjoint, disjointClassificationsList);

                subtypesIntersects = subtypesIntersects.concat(_.intersection(classificationsList, disjointClassificationsList));
            });

            subtypesIntersects = _.uniq(subtypesIntersects);
        });

        _.forEach(subtypesIntersects, (intersect: any) => {
            result.push('subtypes_intersect($' + entitiesMap[intersect] + '$).');
        });

        // generate connections a05 codes
        _.forEach(this.entitiesModel.relationships, (relationship: any) => {
            _.forEach(relationship.selections, (connection: any) => {
                const connectionA05Attributes = createConnectionA05(connection, relationship, entitiesMap);
                for (let index = 0; index < connectionA05Attributes!.length; index++) {
                    result.push(connectionA05Attributes![index] + '.');
                }
            });
        });

        /**
         * Sorting result of a05 array to alphabet order
         * @param arr
         * @returns {*}
         */
        function sortResult(arr: any) {
            let tempArr: any[] = [],
                n: any;
            // preparing array to sorting
            // change numbers type from string to int
            for (var i = 0; i < arr.length; i++) {
                tempArr[i] = arr[i].match(/(\d+)|(\D+)/g);
                for (let j = 0; j < tempArr[i].length; j++) {
                    if (tempArr[i][j].match('^0')) {
                        continue;
                    }
                    if (!isNaN((n = parseInt(tempArr[i][j])))) {
                        tempArr[i][j] = n;
                    }
                }
            }
            // sorting by alphabet
            tempArr.sort((a: any, b: any) => {
                for (let i = 0; i < a.length; i++) {
                    if (b.length < i || a[i] < b[i]) {
                        return -1;
                    }
                    if (a[i] > b[i]) {
                        return 1;
                    }
                }
                return 0;
            });
            for (var i = 0; i < tempArr.length; i++) {
                arr[i] = tempArr[i].join('');
            }
            return arr;
        }

        result = sortResult(result).join('\n');

        return result;
    }

    /*
     *   WIll traverce the models and create a string of A05 format which will be save to
     *   result field.
     */
    process() {
        const dateString = formatDate(new Date());
        const timeString = formatTime(new Date());

        let result = 'workunit($Customization Tool Work Unit$).\n';

        result += 'version($' + CONSTANTS.APP.VERSION + '$,$' + CONSTANTS.APP.DEFAULT_LANGUAGE + '$).\n';
        result += 'schema($' + modelManager.getFileName() + '$).\n';

        const processedDbModel = this.processDBModel();
        if (processedDbModel.length > 0) {
            result += processedDbModel;
            result += '\n';
        }
        const processedLanguageModel = this.processLanguageModel();
        if (processedLanguageModel.length > 0) {
            result += processedLanguageModel;
            result += '\n';
        }

        result += 'job_step(1).\n';
        result += 'create($$,$' + dateString + '$,$' + timeString + '$).\n';
        result += 'abstract($$).\n';
        result += 'dev_level($11.4$).\n';

        this.result = result;
    }
}
