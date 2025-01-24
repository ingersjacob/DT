(function() {
    'use strict';

    /**
     *      A class that will build a A05 formatted string from the models. The constructor takes following arguments
     *      @dbModel - a collection of DBTableModelDrawableEntity objects
     *      @languageModel - a collection of ConceptualModelDrawableEntity objects
     */

    angular.module('customizerApp')
        .factory('A05Builder', A05Builder);

    function A05Builder(CONSTANTS, LANGUAGE, ModelManager) {
        var A05Builder = function(dbModel, entitiesModelVar) {
            Object.defineProperties(this, {
                'dbModel': {
                    enumerable: false,
                    writable: true,
                    value: dbModel
                },
                'entitiesModel': {
                    enumerable: false,
                    writable: true,
                    value: entitiesModelVar
                },
                'result': {
                    enumerable: false,
                    writable: true,
                    value: ''
                }
            });
        };

        A05Builder.prototype = {};

        var getNameFromClassification = function(classification) {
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
        var getVerSyntaxCode = function (verbComplement, phrase) {
            var index = !phrase ? 0 : phrase.name.indexOf('+') === -1 ? 1 : 2;
            return verbComplement.code[index];

        };

        /**
         * Get codes array of prepositions in phrase
         * @param phrase object
         * @returns {*}
         */
        var getPrepositionsCodes = function (phrase) {
            if (!phrase) {
                return [0, 0, 0, 0];
            }
            var prepositions = phrase.prepositions;
            var prepositionsCodes = [],
                items = prepositions.split('something');
            _.pull(items, '');
            _.forEach(items, function (item) {
                if (item.indexOf('/') !== -1) {
                    _.forEach(item.split('/'), function (preposition) {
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
            function getPrepositionCode(preposition) {
                return _.find(LANGUAGE.EN.PREPOSITIONS, function (item) {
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
        function fetchSubclassesToMap(entity, list) {
            _.forEach(entity.getParentClassifications().toWhichIsSubclass, function(classification) {
                var name = getNameFromClassification(classification);
                list.push(name);
            });
        }

        /**
         * Handler to find preposition by name
         * @param name
         * @returns {Function}
         */
        function findPrepositionByNameHandler(name) {
            return function (preposition) {
                return preposition.name === name;
            }
        }

        /**
         * Method create array of string a05 presentation of relationship connections
         * @param connection One of relationship connection
         * @param relationship Relationship object
         * @param entitiesMap Map name to prolog entity identifier
         * @returns {*}
         */
        function createConnectionA05(connection, relationship, entitiesMap) {
            var object = relationship.objectEntity;
            var subject = relationship.subjectEntity;

            //primary entity for cases when adjective/verb always first for entities identifier sequence
            var primaryEntity = object.isNoun() && !subject.isNoun() ? subject : object;
            var secondEntity = object.isNoun() && !subject.isNoun() ? object : subject;

            var firstId = entitiesMap[primaryEntity.name];
            var secondId = entitiesMap[secondEntity.name];
            if (connection.swap) {
                //case for swap relationship when object depend on object
                firstId = entitiesMap[secondEntity.name];
                secondId = entitiesMap[primaryEntity.name];
            }

            if(connection.type === LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION) {
                return [vsprintf(connection.a05, [firstId, secondId])];
            }
            if(connection.type === LANGUAGE.RELATIONSHIP_TYPE.SYNTAX) {
                var attributes = [];
                if (connection.prepositions) {
                    for (var index = 0; index < connection.prepositions.length; index++) {
                        var preposition = _.find(LANGUAGE.EN.PREPOSITIONS, findPrepositionByNameHandler(connection.prepositions[index]));
                        attributes.push(vsprintf(connection.a05, [preposition.code, firstId, secondId]))
                    }
                }
                return attributes;
            }
            if (connection.type === LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION_ONLY) {
                return connection.a05 ? [vsprintf(connection.a05, [firstId, secondId])] : [];
            }
        }

        var methods = {
            /**
             * Process database model to a05 code
             * @returns {string}
             */
            processDBModel: function() {
                var thiz = this;
                var result = [];
                _.forEach(thiz.dbModel, function(dbTable) {
                    result.push(vsprintf('table($%s$,$%s$).', [dbTable.entity.creator, dbTable.entity.name]));
                    var keys = [];
                    _.forEach(dbTable.entity.columns, function(column) {

                        result.push(vsprintf('column($%s$,$%s$,$%s$,colinfo($%s$,$%s$),$%s$,$n$).', [dbTable.entity.creator, dbTable.entity.name, column.name, handleColumnType(column.type), handleColumnLength(column.length), column.caseConversion]));

                        if (column.excluded) {
                            result.push(vsprintf('exclude_column($%s$,$%s$,$%s$).', [dbTable.entity.creator, dbTable.entity.name, column.name]));
                        }

                        if (column.isKey) {
                            keys.push(column.name);
                        }
                    });

                    if (keys.length > 0) {
                        result.push(vsprintf('key($%s$,$%s$,[$%s$]).', [dbTable.entity.creator, dbTable.entity.name, keys.join('$,$')]));
                    }

                    _.forEach(dbTable.connections, function(connection) {
                        if (connection.isReverce) {
                            return true;
                        }

                        if (connection.isJoin) {
                            if (connection.type === LANGUAGE.DEPENDENCY.SUPERSET) {
                                result.push(vsprintf('join_path($%s$,$%s$,[$%s$],$%s$,$%s$,[$%s$]).', [connection.subject.entity.creator, connection.subject.entity.name, connection.to.entity.name, connection.object.entity.creator, connection.object.entity.name, connection.from.entity.name]));
                            }
                            if (connection.type === LANGUAGE.DEPENDENCY.SUBSET) {
                                result.push(vsprintf('join_path($%s$,$%s$,[$%s$],$%s$,$%s$,[$%s$]).', [connection.object.entity.creator, connection.object.entity.name, connection.from.entity.name, connection.subject.entity.creator, connection.subject.entity.name, connection.to.entity.name]));
                            }

                        }
                        if (connection.isInclusion) {
                            result.push(vsprintf('inc_dep($%s$,$%s$,[$%s$],$%s$,$%s$,[$%s$]).', [connection.subject.entity.creator, connection.subject.entity.name, connection.to.entity.name, connection.object.entity.creator, connection.object.entity.name, connection.from.entity.name]));
                        }
                    });

                });

                function handleColumnType(type) {
                    var length = type.length;
                    var TOTAL_LENGTH = 8;
                    for (var i = 0; i < TOTAL_LENGTH - length; i++) {
                        type += ' ';
                    }
                    return type;
                }

                function handleColumnLength(length) {
                    return typeof length === 'string' && length.indexOf(',') > -1 ? '(' + length + ')' : length;
                }

                return result.join('\n');
            },

            /**
             * Process language model to a05 code
             * @returns {Array}
             */
            processLanguageModel: function() {

                var result = [];
                var subtypesIntersects = [];
                var entitiesMap = {};
                var disjointsMap = {};
                var intersectsMap = {};
                var entityCounter = 0;
                var termsCounter = 0;
                var compoundEntityCounter = 0;

                var terms = [];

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
                function processSimpleTerm(term, entityName) {
                    var processedTerm = processAndReuseTerm(term);
                    
                    result.push(vsprintf('image($%s$,$%s$).', [entityName, processedTerm.id]));
                }

                /**
                 * Generate full a05 code of `term` and return generated term name
                 * @param term object
                 * @returns {string}
                 */
                function processTerm(term) {
                    var termName = createNextTermName();
                    result.push(vsprintf('term($%s$,$%s$).', [termName, term.name]));
                    processTermCategoryAndSyntax(term, termName);
                    return termName;
                }

                /**
                 * Generate a05 code of `term` + fill up `terms` array or mark term as reused
                 * @param term object
                 * @returns {{reused: boolean, id: *}}
                 */
                var processAndReuseTerm = function (term) {
                    var exist = _.find(terms, function (existTerm) {
                        //faster way to avoid $$hashKey property
                        return _.isEqual(_.omit(existTerm.term, ['$$hashKey']), _.omit(term, ['$$hashKey']));
                    });
                    var id = null;
                    var reused = false;
                    if (!exist) {
                        id = processTerm(term);
                        terms.push({id: id, term: term});
                    } else {
                        id = exist.id;
                        reused = true;

                    }
                    return {reused: reused, id: id};
                };

                /**
                 * Convert term to a05 code
                 *
                 * Terms can be basic and `compound`, this  method process `compound` term
                 *
                 * @param term object
                 */
                function processCompoundTerm(term) {
                    var processedTerm = processAndReuseTerm(term);
                    if (!processedTerm.reused) {
                        entityCounter++;
                        var engineEntityName = 'e' + entityCounter;
                        var compoundEntityName = '___epe' + (compoundEntityCounter === 0 ? '' : compoundEntityCounter - 1);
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
                function processTermCategoryAndSyntax(term, termName) {
                    result.push(vsprintf('category($%s$,$%s$).', [termName, term.type]));
                    switch (term.type) {
                        case LANGUAGE.WORD_TYPE.NOUN:
                        {
                            var singular = term.nounGrammar.singular ? term.nounGrammar.singular : '';
                            var plural = term.nounGrammar.plural ? term.nounGrammar.plural : '';
                            var he = term.nounGrammar.he ? 'h' : '';
                            var she = term.nounGrammar.she ? 's' : '';
                            var it = term.nounGrammar.it ? 'i' : '';
                            result.push(vsprintf('syntax($%s$,[$%s$,$%s$,$%s$]).', [termName, singular, plural, (he + she + it)]));
                            break;
                        }
                        case LANGUAGE.WORD_TYPE.ADJECTIVE:
                        {
                            var base = term.adjectiveGrammar.base;
                            var comparative = term.adjectiveGrammar.comparative;
                            var superlative = term.adjectiveGrammar.superlative;

                            result.push(vsprintf('syntax($%s$,[$%s$,$%s$,$%s$]).', [termName, base, comparative, superlative]));
                            break;
                        }
                        case LANGUAGE.WORD_TYPE.VERB:
                        {
                            var todo = term.verbGrammar.todo;
                            var nowdoes = term.verbGrammar.nowdoes;
                            var yesterdaydid = term.verbGrammar.yesterdaydid;
                            var hasdone = term.verbGrammar.hasdone;
                            var isdoing = term.verbGrammar.isdoing;
                            result.push(vsprintf('syntax($%s$,[$%s$,$%s$,$%s$,$%s$,$%s$]).', [termName, todo, nowdoes, yesterdaydid, hasdone, isdoing]));
                            break;
                        }
                        case LANGUAGE.WORD_TYPE.PROPER_NAME:
                        {
                            result.push(vsprintf('syntax($%s$,[$%s$]).', [termName, term.name]));
                            break;
                        }
                        default:
                        {
                            console.log('a05-builder "' + term.type + '" term type is not supported to build term');
                        }
                    }
                }

                // quick return if model is null
                if (!angular.isDefined(this.entitiesModel)) {
                    return result;
                }

                // mapping entities name to generated a05 entities ids|names
                _.forEach(this.entitiesModel.languageModel, function(entityWrapper, i) {
                        var entity = entityWrapper.entity;
                        entitiesMap[entity.name] = 'e' + (++entityCounter);
                });


                // generate basic a05 code
                _.forEach(this.entitiesModel.languageModel, function(entityWrapper, i) {
                    var entity = entityWrapper.entity;
                    var entityName = entitiesMap[entity.name];

                    result.push(vsprintf('description($%s$,$%s$).', [entityName, entity.name]));

                    _.forEach(entity.classifications, function(classification) {

                        var name = getNameFromClassification(classification.parent);
                        name = entitiesMap[name] ? entitiesMap[name] : name;

                        var classificationName = vsprintf('subtype($%s$,$%s$).', [entityName, name]);


                        switch (classification.type) {
                            case LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS:
                                break;
                            case LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE:
                                classificationName = vsprintf('instance($%s$,$%s$).', [name, entityName]);
                                break;
                            case LANGUAGE.ENTITY_CLASSIFICATION.COMPOSITE:
                            default:
                                throw 'Classification ' + name + ' is not supported'

                        }

                        result.push(classificationName);
                    });

                    // terms processing
                    _.forEach(entity.terms, function(term, j) {

                        // compound terms processing
                        if (term.isCompoundTerm())
                        {
                            var termName, compoundTermNames = [];
                            // each type of mixin terms has individual processing
                            switch (term.compoundType) {
                              case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN: {
                                    _.forEach(term.terms, function (cTerm) {
                                      compoundTermNames.push(processCompoundTerm(cTerm));
                                    });
                                    termName = createNextTermName();
                                    result.push(vsprintf('category($%s$,$noun$).', [termName]));
                                    result.push(vsprintf('term($%s$,adj($%s$,$%s$)).', [termName, compoundTermNames[0], compoundTermNames[1]]));
                                    result.push(vsprintf('cterm($%s$,$%s$).', [termName, term.name]));
                                    result.push(vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$an1$]).', [compoundTermNames[1], termName, compoundTermNames[0]]));
                                    result.push(vsprintf('image($%s$,$%s$).', [entityName, termName]));
                                  break;
                              }
                              case LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NOUN: {
                                    //second noun should be processed first
                                    _.forEachRight(term.terms, function (cTerm) {
                                      compoundTermNames.push(processCompoundTerm(cTerm));
                                    });
                                    termName = createNextTermName();
                                    result.push(vsprintf('category($%s$,$noun$).', [termName]));
                                    result.push(vsprintf('term($%s$,appos($%s$,$%s$)).', [termName, compoundTermNames[1], compoundTermNames[0]]));
                                    result.push(vsprintf('cterm($%s$,$%s$).', [termName, term.name]));
                                    result.push(vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$nn1$]).', [compoundTermNames[0], termName, compoundTermNames[1]]));
                                    result.push(vsprintf('image($%s$,$%s$).', [entityName, termName]));
                                    break;
                              }
                              case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NAME: {
                                    _.forEach(term.terms, function (cTerm) {
                                      compoundTermNames.push(processCompoundTerm(cTerm));
                                    });
                                    termName = createNextTermName();
                                    result.push(vsprintf('category($%s$,$noun$).', [termName]));
                                    result.push(vsprintf('term($%s$,adj($%s$,$%s$)).', [termName, compoundTermNames[0], compoundTermNames[1]]));
                                    result.push(vsprintf('cterm($%s$,$%s$).', [termName, term.name]));
                                    result.push(vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$an2$])).', [compoundTermNames[0], termName, compoundTermNames[1]]));
                                    result.push(vsprintf('image($%s$,$%s$).', [entityName, termName]));
                                    break;
                              }
                              case LANGUAGE.COMPOUND_TERM_TYPE.NAME_NOUN: {
                                    _.forEach(term.terms, function (cTerm) {
                                      compoundTermNames.push(processCompoundTerm(cTerm));
                                    });
                                    termName = createNextTermName();
                                    result.push(vsprintf('category($%s$,$noun$).', [termName]));
                                    result.push(vsprintf('term($%s$,appos($%s$,$%s$)).', [termName, compoundTermNames[0], compoundTermNames[1]]));
                                    result.push(vsprintf('cterm($%s$,$%s$).', [termName, term.name]));
                                    result.push(vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$nn2$]).', [compoundTermNames[1], termName, compoundTermNames[0]]));
                                    result.push(vsprintf('image($%s$,$%s$).', [entityName, termName]));
                                    break;
                              }
                              case LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NAME: {
                                    //second noun should be processed first
                                    _.forEachRight(term.terms, function (cTerm) {
                                      compoundTermNames.push(processCompoundTerm(cTerm));
                                    });
                                    termName = createNextTermName();
                                    result.push(vsprintf('category($%s$,$noun$).', [termName]));
                                    result.push(vsprintf('term($%s$,appos($%s$,$%s$)).', [termName, compoundTermNames[0], compoundTermNames[1]]));
                                    result.push(vsprintf('cterm($%s$,$%s$).', [termName, term.name]));
                                    result.push(vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$nn3$]).', [compoundTermNames[1], termName, compoundTermNames[0]]));
                                    result.push(vsprintf('image($%s$,$%s$).', [entityName, termName]));
                                    break;
                              }
                              case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN_NOUN: {
                                    _.forEach(term.terms, function (cTerm) {
                                      compoundTermNames.push(processCompoundTerm(cTerm));
                                    });
                                    var tempTermName = createNextTermName();
                                    termName = createNextTermName();
                                    result.push(vsprintf('category($%s$,$noun$).', [tempTermName]));
                                    result.push(vsprintf('category($%s$,$noun$).', [termName]));
                                    result.push(vsprintf('term($%s$,appos($%s$,$%s$)).', [tempTermName, compoundTermNames[1], compoundTermNames[2]]));
                                    result.push(vsprintf('term($%s$,adj($%s$,$%s$)).', [termName, compoundTermNames[0], tempTermName]));
                                    result.push(vsprintf('cterm($%s$,$%s$).', [termName, term.name]));
                                    result.push(vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$nn1$]).', [compoundTermNames[2], tempTermName, compoundTermNames[1]]));
                                    result.push(vsprintf('dictionary_extension($%s$,$%s$,[$%s$],[$ann1$]).', [tempTermName, termName, compoundTermNames[0]]));
                                    ++entityCounter;
                                    result.push(vsprintf('description($%s$,$%s$).', ['e' + entityCounter, '___epe' + (compoundEntityCounter - 1)]));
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
                        switch (entity.type){
                            case LANGUAGE.WORD_TYPE.NOUN:
                            case LANGUAGE.WORD_TYPE.ADJECTIVE: {
                                result.push(vsprintf('frame($%s$,[$0$,%s,%s,%s,%s]).', [entityName].concat(getPrepositionsCodes(entity.phrase))));
                                break;
                            }
                            case LANGUAGE.WORD_TYPE.VERB: {
                                var verbSyntaxCode = getVerSyntaxCode(entity.verbComplement, entity.phrase);
                                result.push(vsprintf('frame($%s$,[$%s$,%s,%s,%s,%s]).', [entityName, verbSyntaxCode].concat(getPrepositionsCodes(entity.phrase))));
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
                        result.push(vsprintf('unit_of_measure($%s$,$%s$,%s).', [entityName, entity.unitOfMeasure.name, entity.unitOfMeasure.scaleFactor]))
                    }
                });

                // generate constituents and disjoint a05 codes
                _.forEach(this.entitiesModel.languageModel, function(entityWrapper, i) {
                    var entity = entityWrapper.entity;

                    var entityName = entitiesMap[entity.name];

                    var argumetns = [];

                    _.forEach(entity.constituents, function(constituent) {
                        argumetns.push(entitiesMap[constituent]);
                    });

                    if (entity.constituents.length > 0) {
                        result.push(vsprintf('has_parts($%s$,[$%s$]).', [entityName, argumetns.join('$,$')]));
                    }


                    _.forEach(entity.disjoints, function(disjoint) {
                        var sortedDisjoints = [entityName, entitiesMap[disjoint.name]].sort();
                        var sortedDisjointsString = sortedDisjoints.join();
                        if (!disjointsMap[sortedDisjointsString]) {
                            disjointsMap[sortedDisjointsString] = true;
                            result.push(vsprintf('disjoint($%s$,$%s$).', sortedDisjoints));
                        }
                    });



                    var classificationsList = [];

                    // fill up classificationsList array by class siblings of entity
                    fetchSubclassesToMap(entity, classificationsList);

                    // searching for intersects entity and disjoints
                    _.forEach(entity.disjoints, function(disjoint) {

                        var disjointClassificationsList = [];
                        fetchSubclassesToMap(disjoint, disjointClassificationsList);

                        subtypesIntersects = subtypesIntersects.concat(_.intersection(classificationsList, disjointClassificationsList));
                    });

                    subtypesIntersects = _.uniq(subtypesIntersects);

                });

                _.forEach(subtypesIntersects, function(intersect) {
                    result.push('subtypes_intersect($' + entitiesMap[intersect] + '$).');
                });


                // generate connections a05 codes
                _.forEach(this.entitiesModel.relationships, function(relationship) {
                    _.forEach(relationship.selections, function(connection) {
                        var connectionA05Attributes = createConnectionA05(connection, relationship, entitiesMap);
                        for (var index = 0; index < connectionA05Attributes.length; index++) {
                            result.push(connectionA05Attributes[index] + '.');
                        }

                    });
                });

                /**
                 * Sorting result of a05 array to alphabet order
                 * @param arr
                 * @returns {*}
                 */
                function sortResult(arr) {
                    var tempArr = [], n;
                    // preparing array to sorting
                    // change numbers type from string to int
                    for(var i = 0; i < arr.length; i++) {
                        tempArr[i] = arr[i].match(/(\d+)|(\D+)/g);
                        for(var j = 0; j < tempArr[i].length; j++) {
                            if(tempArr[i][j].match('^0')) {
                                continue;
                            }
                            if(!isNaN(n = parseInt(tempArr[i][j]))){
                                tempArr[i][j] = n;
                            }
                        }
                    }
                    // sorting by alphabet
                    tempArr.sort(function (a, b) {
                        for(var i = 0; i < a.length; i++) {
                            if(b.length < i || a[i] < b[i]) {
                                return -1;
                            }
                            if(a[i] > b[i]) {
                                return 1;
                            }
                        }
                        return 0;
                    });
                    for(var i = 0; i < tempArr.length; i++) {
                        arr[i] = tempArr[i].join('');
                    }
                    return arr;
                }

                result = sortResult(result).join('\n');

                return result;

            },
            /*
             *   WIll traverce the models and create a string of A05 format which will be save to 
             *   result field.
             */
            process: function() {
                var dateString = moment().format('YYYY-MM-DD');
                var timeString = moment().format('HH.mm');


                var result = 'workunit($Customization Tool Work Unit$).\n';

                result += 'version($' + CONSTANTS.APP.VERSION + '$,$' + CONSTANTS.APP.DEFAULT_LANGUAGE + '$).\n';
                result += 'schema($' + ModelManager.getFileName() + '$).\n';

                var processedDbModel = this.processDBModel();
                if (processedDbModel.length > 0) {
                    result += processedDbModel;
                    result += '\n';
                }
                var processedLanguageModel = this.processLanguageModel();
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

        };
        angular.extend(A05Builder.prototype, methods);


        return A05Builder;
    }


})();
