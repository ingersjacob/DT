import { LANGUAGE } from '../data/language';
import { modelManager } from '../services/model-manager';
import { Entity } from '../model/entity';
import { Table } from '../model/table';
import { Column } from '../model/column';
import { Term } from '../model/term';
import { Classification } from '../model/classification';
import { relationshipService } from '../services/relationships';
import { SQLToPrologConverter } from '../sql/sql-to-prolog-converter';
import * as _ from '../lib/collections';
import { vsprintf } from '../lib/format';
import { isUndefined, equals, isDefined } from '../lib/objects';

/**
 * Class that builds model from state machine raw data result
 */

export class ModelBuilder {
    tables: any;
    columns: any;
    keys: any;
    excludeColumns: any;
    joins: any;
    inclusions: any;
    entities: any;
    terms: any;
    categories: any;
    syntax: any;
    subtypes: any;
    instances: any;
    facts: any;
    images: any;
    sqls: any;
    constituents: any;
    unitsOfMeasure: any;
    dictionaryExtensions: any;
    relationships: any;
    disjoints: any;
    result: any;

    constructor(model: any) {
        this.tables = model.tables;
        this.columns = model.columns;
        this.keys = model.keys;
        this.excludeColumns = model.excludeColumns;
        this.joins = model.joins;
        this.inclusions = model.inclusions;
        this.entities = model.entities;
        this.terms = model.terms;
        this.categories = model.categories;
        this.syntax = model.syntaxes;
        this.subtypes = model.subtypes;
        this.instances = model.instances;
        this.facts = model.facts;
        this.images = model.images;
        this.sqls = model.sqls;
        this.constituents = model.constituents;
        this.unitsOfMeasure = model.unitsOfMeasure;
        this.dictionaryExtensions = model.dictionaryExtensions;
        this.relationships = model.relationships;
        this.disjoints = model.disjoints;

        this.result = {
            db: [],
            language: [],
        };
    }

    processLanguage() {
        /**
         * Set classification to entity and add entity to classification tree
         * @param entity
         * @param parentId
         * @param type
         */
        function buidClassificationParentBranch(entity: any, parentId: any, type: any) {
            const parentEntity = entities[parentId];
            let parentClassification: any = null;

            if (!parentEntity) {
                //there is no such parent, lets find it in the classification tree
                parentClassification = LANGUAGE.EN.NAME_TO_CLASS_LOOKUP[parentId];

                if (!parentClassification.children) {
                    parentClassification.children = [];
                }

                const classf = new Classification(entity, parentClassification, type, entity.name);

                parentClassification.children.push(classf);

                return;
            }

            _.forEach(parentEntity.classifications, (classification: any) => {
                if (!classification.isEntityMySubclass(entity)) {
                    const classf = new Classification(entity, classification, type, entity.name);
                    classification.children.push(classf);
                }
            });
        }

        var entities: any = {};
        const simulateEntitiesIDs: any[] = [];
        const terms: any = {};

        function isSimaulateEntity(id: any) {
            return simulateEntitiesIDs.indexOf(id) >= 0;
        }

        function createVerbComplement(entity: any, phrase: any, loadedCode: any) {
            entity.verbComplement = {
                loadedCode,
                name: phrase.name,
                text: vsprintf(phrase.text, [entity.terms[0].name]),
                code: phrase.code,
                alternatives: phrase.alternatives,
            };
        }

        /**
         * Add phrase to entity
         *
         * 5 combinations of prepositions have special case of phrase text
         *
         * @param entity
         * @param frame
         */
        function createPhrase(entity: any, frame: any) {
            const prepositions: any[] = [];

            _.forEach(frame.prepositions, (prepositionCode: any) => {
                const preposition = _.find(LANGUAGE.EN.PREPOSITIONS, { code: +prepositionCode });
                prepositions.push(preposition?.name);
            });

            if (prepositions[0] && !prepositions[1] && !prepositions[2] && !prepositions[3]) {
                _.pull(prepositions, undefined);
                entity.phrase = {
                    name: LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].name,
                    text: vsprintf(
                        LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].template,
                        LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].sorter(prepositions),
                    ),
                };
                entity.prepositions = processPrepositions(prepositions);
            } else if (prepositions[0] && !prepositions[1] && prepositions[2] && !prepositions[3]) {
                _.pull(prepositions, undefined);
                entity.phrase = {
                    name: LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].name,
                    text: vsprintf(
                        LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].template,
                        LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].sorter(prepositions),
                    ),
                };
                entity.prepositions = processPrepositions(prepositions);
            } else if (prepositions[0] && prepositions[1] && !prepositions[2] && !prepositions[3]) {
                _.pull(prepositions, undefined);
                entity.phrase = {
                    name: LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].name,
                    text: vsprintf(
                        LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].template,
                        LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].sorter(prepositions),
                    ),
                };
                entity.prepositions = processPrepositions(prepositions);
            } else if (prepositions[0] && prepositions[1] && prepositions[2] && !prepositions[3]) {
                _.pull(prepositions, undefined);
                entity.phrase = {
                    name: LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].name,
                    text: vsprintf(
                        LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].template,
                        LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].sorter(prepositions),
                    ),
                };
                entity.prepositions = processPrepositions(prepositions);
            } else if (prepositions[0] && prepositions[1] && prepositions[2] && prepositions[3]) {
                entity.phrase = {
                    name: LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].name,
                    text: vsprintf(
                        LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].template,
                        LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].sorter(prepositions),
                    ),
                };
                entity.prepositions = processPrepositions(prepositions);
            }

            // saving reads the prepositions from here
            if (entity.phrase) {
                entity.phrase.prepositions = entity.phrase.text;
            }

            function processPrepositions(prepositions: any) {
                return _.map(prepositions, (prpst: any) => {
                    return { name: prpst };
                });
            }
        }

        // creating entities objects for each id
        _.forEach(this.entities, (entity: any) => {
            //case when created simulating entities for compound terms
            if (entity.name.indexOf('___') === 0) {
                simulateEntitiesIDs.push(entity.id);
                return;
            }
            entities[entity.id] = new Entity(entity.name, entity.id);
        });

        // creating terms objects for each id
        _.forEach(this.terms, (term: any) => {
            terms[term.id] = new Term(term.name, LANGUAGE.WORD_TYPE.NOUN);
        });

        /**
         * Creating compound terms
         * @param dExt
         * @param type
         * @returns {*}
         */
        function createCompoundTerm(dExt: any, type: any) {
            const name = terms[dExt.firstTermId].name + ' ' + terms[dExt.dependentTermId].name;
            const term = new Term(name, LANGUAGE.WORD_TYPE.NOUN);
            term.compoundType = type;
            term.type = LANGUAGE.WORD_TYPE.NOUN;
            term.addCompoundTerm(terms[dExt.firstTermId]);
            term.addCompoundTerm(terms[dExt.dependentTermId]);
            return term;
        }

        // Creating compound terms by a05 keys
        _.forEach(this.dictionaryExtensions, (dExt: any) => {
            switch (dExt.type) {
                case 'an1': {
                    terms[dExt.termId] = createCompoundTerm(dExt, LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN);
                    break;
                }
                case 'nn1': {
                    terms[dExt.termId] = createCompoundTerm(dExt, LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NOUN);
                    break;
                }
                case 'an2': {
                    terms[dExt.termId] = createCompoundTerm(dExt, LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NAME);
                    break;
                }
                case 'nn2': {
                    terms[dExt.termId] = createCompoundTerm(dExt, LANGUAGE.COMPOUND_TERM_TYPE.NAME_NOUN);
                    break;
                }
                case 'nn3': {
                    terms[dExt.termId] = createCompoundTerm(dExt, LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NAME);
                    break;
                }
                case 'ann1': {
                    const name =
                        terms[dExt.firstTermId].name +
                        ' ' +
                        terms[dExt.dependentTermId].terms[0].name +
                        ' ' +
                        terms[dExt.dependentTermId].terms[1].name;
                    const term = new Term(name, LANGUAGE.WORD_TYPE.NOUN);
                    term.compoundType = LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN_NOUN;
                    term.type = LANGUAGE.WORD_TYPE.NOUN;
                    term.addCompoundTerm(terms[dExt.firstTermId]);
                    term.addCompoundTerm(terms[dExt.dependentTermId].terms[0]);
                    term.addCompoundTerm(terms[dExt.dependentTermId].terms[1]);
                    terms[dExt.termId] = term;
                    break;
                }
                default: {
                    throw 'no dictionary extension type ' + dExt.type + ' found';
                }
            }
        });

        // set up categories to terms
        _.forEach(this.categories, (category: any) => {
            const term = terms[category.termId];

            if (isUndefined(term)) {
                throw 'no term with id ' + category.termId + ' found for categories';
            }

            term.setType(category.type);
        });

        // set up terms to linked entities
        _.forEach(this.images, (image: any) => {
            //case when created simulating images for compound terms
            if (isSimaulateEntity(image.entityId)) {
                return;
            }

            const entity = entities[image.entityId];

            const term = terms[image.termId];

            if (isUndefined(term)) {
                throw 'no term with id ' + image.termId + ' found for image : ' + image.entityId + ' to ' + image.termId;
            }
            if (isUndefined(entity)) {
                throw 'no entity with id ' + image.entityId + ' found for image : ' + image.entityId + ' to ' + image.termId;
            }

            if (entity.terms && entity.terms.length === 0) {
                entity.type = term.type;
            }
            entity.terms.push(term);
        });

        // creating phrases by preposition a05 keys
        _.forEach(this.facts, (frame: any) => {
            const entity = entities[frame.entityId];
            //noun or adj
            if (equals(frame.prepositionType, '0')) {
                createPhrase(entity, frame);
                return;
            }
            //verb who
            if (
                frame.prepositionType &&
                (frame.prepositionType.indexOf('np') !== -1 || frame.prepositionType.indexOf('ni') !== -1)
            ) {
                createVerbComplement(entity, LANGUAGE.EN.VERB_PHRASES[0], frame.prepositionType);
                createPhrase(entity, frame);
            }
            //verb whowhat
            if (
                frame.prepositionType &&
                frame.prepositionType.indexOf('na') !== -1 &&
                frame.prepositionType.indexOf('naa') === -1
            ) {
                createVerbComplement(entity, LANGUAGE.EN.VERB_PHRASES[1], frame.prepositionType);
                createPhrase(entity, frame);
            }
            //verb whowhatwho
            if (frame.prepositionType && frame.prepositionType.indexOf('nd') !== -1) {
                createVerbComplement(entity, LANGUAGE.EN.VERB_PHRASES[2], frame.prepositionType);
                createPhrase(entity, frame);
            }
            //verb whowhatwho
            if (frame.prepositionType && frame.prepositionType.indexOf('naa') !== -1) {
                createVerbComplement(entity, LANGUAGE.EN.VERB_PHRASES[3], frame.prepositionType);
                createPhrase(entity, frame);
            }
        });

        // add classification to entity
        _.forEach(this.subtypes, (subtype: any) => {
            //case when created simulating images for compound terms
            if (isSimaulateEntity(subtype.entityId)) {
                return;
            }

            const entity = entities[subtype.entityId];

            if (isUndefined(entity)) {
                throw 'no entity with id ' + subtype.entityId + ' found for subtype';
            }

            buidClassificationParentBranch(entity, subtype.type, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
        });

        // add classification (as instance) to entity
        _.forEach(this.instances, (instance: any) => {
            //case when created simulating images for compound terms
            if (isSimaulateEntity(instance.entityId)) {
                return;
            }
            const entity = entities[instance.entityId];

            if (isUndefined(entity)) {
                throw 'no entity with id ' + instance.entityId + ' found for instance';
            }

            buidClassificationParentBranch(entity, instance.type, LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE);

            /*

            var classification = {
                name: instance.type,
                type: LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE
            }

            entity.classifications.push(classification);

            ModelManager.addSubclass(entity, instance.type);

            ModelManager.addEntityToTree(LANGUAGE.EN.CLASSES[0], entity, classification);

            */
        });

        // add syntax to terms
        _.forEach(this.syntax, (syntax: any) => {
            const term = terms[syntax.termId];

            if (isUndefined(term)) {
                throw 'no term with id ' + syntax.termId + ' found for syntax';
            }

            if (equals(term.type, LANGUAGE.WORD_TYPE.NOUN)) {
                const singular = syntax.content[0];
                const plural = syntax.content[1];

                let he: any, she: any, it: any;

                if (isDefined(syntax.content[2])) {
                    he = syntax.content[2].indexOf('h') !== -1;
                    she = syntax.content[2].indexOf('s') !== -1;
                    it = syntax.content[2].indexOf('i') !== -1;
                }

                term.setNounGrammar(singular, plural, he, she, it);
            } else if (equals(term.type, LANGUAGE.WORD_TYPE.VERB)) {
                const todo = syntax.content[0];
                const nowdoes = syntax.content[1];
                const yesterdaydid = syntax.content[2];
                const hasdone = syntax.content[3];
                const isdoing = syntax.content[4];

                term.setVerbGrammar(todo, nowdoes, yesterdaydid, hasdone, isdoing);
            } else if (equals(term.type, LANGUAGE.WORD_TYPE.ADJECTIVE)) {
                const base = syntax.content[0];
                const comparative = syntax.content[1];
                const superlative = syntax.content[2];
                term.setAdjectiveGrammar(base, comparative, superlative);
            } else if (equals(term.type, LANGUAGE.WORD_TYPE.PROPER_NAME)) {
                //skip
            } else {
                throw 'Not implemented yet for ' + term.type;
            }
        });

        // add sqls to entity and convert sql to dbcommand
        _.forEach(this.sqls, (sql: any) => {
            const entity = entities[sql.entityId];

            if (isUndefined(entity)) {
                throw 'no entity with id ' + sql.entityId + ' found for sql';
            }

            entity.sql = sql.sql;

            const converter = new SQLToPrologConverter(sql.sql);

            try {
                converter.process();
                entity.dbcommand = converter.finalProlog;
            } catch (e) {
                console.log(e);
            }
        });

        // add constituents to entities
        _.forEach(this.constituents, (constituent: any) => {
            const entity = entities[constituent.entityId];
            _.forEach(constituent.constituents, (cons: any) => {
                const contit = entities[cons];

                if (!contit) {
                    throw 'no constituent with id ' + cons + ' found for entity ' + constituent.entityId;
                }

                entity.constituents.push(contit.name);
                contit.constituentIn.push(entity.name);
            });
        });

        // add unitsOfMeasure to entities
        _.forEach(this.unitsOfMeasure, (unitOfMeasure: any) => {
            const entity = entities[unitOfMeasure.entityId];
            if (isUndefined(entity)) {
                throw 'no entity with id ' + unitOfMeasure.entityId + ' found for unit of measure';
            }

            entity.unitOfMeasure = unitOfMeasure.uom;
        });

        function hasPreposition(selection: any, code: any) {
            return (
                isUndefined(code) ||
                !!_.find(LANGUAGE.EN.PREPOSITIONS, (preposition: any) => {
                    return preposition.code === +code && selection.prepositions?.includes(preposition.name);
                })
            );
        }

        /**
         * Remember the statement exactly as it is in the file, so that saving writes the same one back.
         * A relationship without a matching phrase is kept too: it is not offered in the dialog, but it is not lost.
         */
        function withLoadedStatement(selection: any, rel: any, object: any, subject: any) {
            const isAttribute = isDefined(rel.prepositionCode);
            const start = isAttribute ? 'attribute(' + rel.prepositionCode + ',' : rel.key + (rel.key.includes('(') ? ',' : '(');
            const template = start + '$%s$,$%s$)';
            return {
                ...(selection ?? {
                    text: vsprintf(template, [object.name, subject.name]),
                    type: isAttribute ? LANGUAGE.RELATIONSHIP_TYPE.SYNTAX : undefined,
                    isUnrecognised: true,
                }),
                loaded: [{ template, from: object, to: subject }],
            };
        }

        // add relationships to entities
        const relationships = this.relationships;
        _.forEach(relationships, (rel: any) => {
            if (!rel) {
                return;
            }

            const object = entities[rel.firstEntityId];
            const subject = entities[rel.secondEntityId];
            const list = relationshipService.initBlocks(object, subject).toJS();
            const selection = _.find(list, (r: any) => {
                return r.a05 && r.a05.indexOf(rel.key) !== -1 && hasPreposition(r, rel.prepositionCode);
            });

            modelManager.initRelationships(object, subject, [withLoadedStatement(selection, rel, object, subject)]);
        });

        // add disjoints to entities
        _.forEach(this.disjoints, (disjoint: any) => {
            const entity = entities[disjoint.firstEntityId];
            const disjointEntity = entities[disjoint.secondEntityId];

            entity.addDisjoint(disjointEntity);
        });

        this.result.language = _.values(entities);
    }

    process() {
        this.processLanguage();

        function handleLength(length: any) {
            return typeof length === 'string' && length.indexOf(',') > -1 ? length.slice(1, -1) : length;
        }

        //processing database model
        _.forEach(this.tables, (t: any) => {
            const table = new Table(t.name, [], t.creator);

            const res = _.filter(this.columns, (column: any) => {
                return t.name === column.table && t.creator === column.creator;
            });

            _.forEach(res, (c: any) => {
                const column = new Column(c.name, c.type.trim(), handleLength(c.length), c.caseConversion);

                _.forEach(this.keys, (key: any) => {
                    if (key.table === table.name && key.creator === table.creator && key.columns.indexOf(column.name) > -1) {
                        column.isKey = true;
                    }
                });

                _.forEach(this.excludeColumns, (ec: any) => {
                    if (ec.table === table.name && ec.creator === table.creator && ec.name === column.name) {
                        column.excluded = true;
                    }
                });

                table.columns.push(column);
            });

            this.result.db.push(table);
        });
    }
}
