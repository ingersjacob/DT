(function() {
    'use strict';

    /**
     * Class that builds model from state machine raw data result
     */

    angular.module('customizerApp')
        .factory('ModelBuilder', ModelBuilder);


    function ModelBuilder(LANGUAGE, ModelManager, Entity, Table, Column, Term, Classification, RelationshipService, SQLToPrologConverter) {



        var ModelBuilder = function(model) {

            Object.defineProperties(this, {
                'tables': {
                    enumerable: false,
                    writable: true,
                    value: model.tables
                },
                'columns': {
                    enumerable: false,
                    writable: true,
                    value: model.columns
                },
                'keys': {
                    enumerable: false,
                    writable: true,
                    value: model.keys
                },
                'excludeColumns': {
                    enumerable: false,
                    writable: true,
                    value: model.excludeColumns
                },
                'joins': {
                    enumerable: false,
                    writable: true,
                    value: model.joins
                },
                'inclusions': {
                    enumerable: false,
                    writable: true,
                    value: model.inclusions
                },
                'entities': {
                    enumerable: false,
                    writable: true,
                    value: model.entities
                },
                'terms': {
                    enumerable: false,
                    writable: true,
                    value: model.terms
                },
                'categories': {
                    enumerable: false,
                    writable: true,
                    value: model.categories
                },
                'syntax': {
                    enumerable: false,
                    writable: true,
                    value: model.syntaxes
                },
                'subtypes': {
                    enumerable: false,
                    writable: true,
                    value: model.subtypes
                },
                'instances': {
                    enumerable: false,
                    writable: true,
                    value: model.instances
                },
                'facts': {
                  enumerable: false,
                  writable: true,
                  value: model.facts
                },
                'images': {
                    enumerable: false,
                    writable: true,
                    value: model.images
                },
                'sqls': {
                    enumerable: false,
                    writable: true,
                    value: model.sqls
                },
                'constituents': {
                    enumerable: false,
                    writable: true,
                    value: model.constituents
                },
                'unitsOfMeasure': {
                    enumerable: false,
                    writable: true,
                    value: model.unitsOfMeasure
                },
                'dictionaryExtensions': {
                    enumerable: false,
                    writable: true,
                    value: model.dictionaryExtensions
                },
                'relationships': {
                    enumerable: false,
                    writable: true,
                    value: model.relationships
                },
                'disjoints': {
                    enumerable: false,
                    writable: true,
                    value: model.disjoints
                },
                'result': {
                    enumerable: false,
                    writable: true,
                    value: {
                        db: [],
                        language: []
                    }
                }
            });
        };



        ModelBuilder.prototype = {};

        var methods = {
            processLanguage: function() {

                /**
                 * Set classification to entity and add entity to classification tree
                 * @param entity
                 * @param parentId
                 * @param type
                 */
                function buidClassificationParentBranch(entity, parentId, type) {
                    var parentEntity = entities[parentId];
                    var parentClassification = null;

                    if (!parentEntity) {
                        //there is no such parent, lets find it in the classification tree
                        parentClassification = LANGUAGE.EN.NAME_TO_CLASS_LOOKUP[parentId];

                        if (!parentClassification.children) {
                            parentClassification.children = [];
                        }

                        var classf = new Classification(entity, parentClassification, type, entity.name);

                        parentClassification.children.push(classf);

                        return;
                    }

                    _.forEach(parentEntity.classifications, function(classification) {
                        if (!classification.isEntityMySubclass(entity)) {

                            var classf = new Classification(entity, classification, type, entity.name);
                            classification.children.push(classf);
                        }

                    });

                };

                var entities = {};
                var simulateEntitiesIDs = [];
                var terms = {};

                /**
                 * Search relationship selection by starting a05 code
                 * @param relationships Array of complete relationships list between object and subject
                 * @param key relationship a05 code
                 */
                function findRelationshipSelection(relationships, key) {
                    return _.find(relationships, function (r) {
                        return r.a05 && r.a05.indexOf(key) !== -1;
                    });
                }

                /**
                 * Search relationship selections by starting a05 code
                 * @param relationships Array of complete relationships list between object and subject
                 * @param key relationship a05 code
                 */
                function findRelationshipSelections(relationships, key) {
                    return _.filter(relationships, function (r) {
                        return r.a05 && r.a05.indexOf(key) !== -1;
                    });
                }

                function isSimaulateEntity(id) {
                  return simulateEntitiesIDs.indexOf(id) >= 0;
                }

                function createVerbComplement(entity, phrase) {
                    entity.verbComplement = {
                        name: phrase.name,
                        text: vsprintf(phrase.text, [entity.terms[0].name]),
                        code: phrase.code,
                        alternatives: phrase.alternatives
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
                function createPhrase(entity, frame) {
                    var prepositions = [];

                    _.forEach(frame.prepositions, function (prepositionCode) {
                        var preposition = _.find(LANGUAGE.EN.PREPOSITIONS, { code: +prepositionCode });
                        prepositions.push(_.get(preposition, 'name'));
                    });

                    if (prepositions[0] && !prepositions[1] && !prepositions[2] && !prepositions[3]) {
                        _.pull(prepositions, undefined);
                        entity.phrase = {
                            name: LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].name,
                            text: vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].sorter(prepositions))
                        };
                        entity.prepositions = processPrepositions(prepositions);
                    }
                    if (prepositions[0] && !prepositions[1] && prepositions[2] && !prepositions[3]) {
                        _.pull(prepositions, undefined);
                        entity.phrase = {
                            name: LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].name,
                            text: vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].sorter(prepositions))
                        };
                        entity.prepositions = processPrepositions(prepositions);
                    }
                    if (prepositions[0] && prepositions[1] && !prepositions[2] && !prepositions[3]) {
                        _.pull(prepositions, undefined);
                        entity.phrase = {
                            name: LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].name,
                            text: vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].sorter(prepositions))
                        };
                        entity.prepositions = processPrepositions(prepositions);
                    }
                    if (prepositions[0] && prepositions[1] && prepositions[2] && !prepositions[3]) {
                        _.pull(prepositions, undefined);
                        entity.phrase = {
                            name: LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].name,
                            text: vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].sorter(prepositions))
                        };
                        entity.prepositions = processPrepositions(prepositions);
                    }
                    if (prepositions[0] && prepositions[1] && prepositions[2] && prepositions[3]) {
                        entity.phrase = {
                            name: LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].name,
                            text: vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].sorter(prepositions))
                        };
                        entity.prepositions = processPrepositions(prepositions);
                    }

                    function processPrepositions(prepositions) {
                        return _.map(prepositions, function (prpst) {
                            return {name: prpst};
                        });
                    }
                }

                // creating entities objects for each id
                _.forEach(this.entities, function(entity) {
                    //case when created simulating entities for compound terms
                    if (entity.name.indexOf('___') === 0) {
                        simulateEntitiesIDs.push(entity.id);
                        return;
                    }
                    entities[entity.id] = new Entity(entity.name, entity.id);
                });

                // creating terms objects for each id
                _.forEach(this.terms, function(term) {
                    terms[term.id] = new Term(term.name, LANGUAGE.WORD_TYPE.NOUN);
                });

                /**
                 * Creating compound terms
                 * @param dExt
                 * @param type
                 * @returns {*}
                 */
                function createCompoundTerm(dExt, type) {
                    var name = terms[dExt.firstTermId].name + ' '  + terms[dExt.dependentTermId].name;
                    var term = new Term(name, LANGUAGE.WORD_TYPE.NOUN);
                    term.compoundType = type;
                    term.type = LANGUAGE.WORD_TYPE.NOUN;
                    term.addCompoundTerm(terms[dExt.firstTermId]);
                    term.addCompoundTerm(terms[dExt.dependentTermId]);
                    return term;
                }

                // Creating compound terms by a05 keys
                _.forEach(this.dictionaryExtensions, function (dExt) {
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
                        var name = terms[dExt.firstTermId].name + ' '  + terms[dExt.dependentTermId].terms[0].name + ' ' + terms[dExt.dependentTermId].terms[1].name;
                        var term = new Term(name, LANGUAGE.WORD_TYPE.NOUN);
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
                _.forEach(this.categories, function(category) {

                    var term = terms[category.termId];

                    if (angular.isUndefined(term)) {
                        throw 'no term with id ' + category.termId + ' found for categories';
                    }

                    term.setType(category.type);

                });

                // set up terms to linked entities
                _.forEach(this.images, function (image) {
                    //case when created simulating images for compound terms
                    if (isSimaulateEntity(image.entityId)) {
                        return;
                    }

                    var entity = entities[image.entityId];

                    var term = terms[image.termId];

                    if (angular.isUndefined(term)) {
                        throw 'no term with id ' + image.termId + ' found for image : ' + image.entityId + ' to ' + image.termId;
                    }
                    if (angular.isUndefined(entity)) {
                        throw 'no entity with id ' + image.entityId + ' found for image : ' + image.entityId + ' to ' + image.termId;
                    }


                    if (entity.terms && entity.terms.length === 0) {
                        entity.type = term.type;
                    }
                    entity.terms.push(term);

                });

                // creating phrases by preposition a05 keys
                _.forEach(this.facts, function (frame) {
                    var entity = entities[frame.entityId];
                    //noun or adj
                    if (angular.equals(frame.prepositionType, "0")) {
                        createPhrase(entity, frame);
                        return;
                    }
                    //verb who
                    if (frame.prepositionType && (frame.prepositionType.indexOf("np") !== -1 || frame.prepositionType.indexOf("ni") !== -1)) {
                        createVerbComplement(entity, LANGUAGE.EN.VERB_PHRASES[0]);
                        createPhrase(entity, frame);
                    }
                    //verb whowhat
                    if (frame.prepositionType && frame.prepositionType.indexOf("na") !== -1 && frame.prepositionType.indexOf("naa") === -1) {
                        createVerbComplement(entity, LANGUAGE.EN.VERB_PHRASES[1]);
                        createPhrase(entity, frame);
                    }
                    //verb whowhatwho
                    if (frame.prepositionType && frame.prepositionType.indexOf("nd") !== -1) {
                        createVerbComplement(entity, LANGUAGE.EN.VERB_PHRASES[2]);
                        createPhrase(entity, frame);
                    }
                    //verb whowhatwho
                    if (frame.prepositionType && frame.prepositionType.indexOf("naa") !== -1) {
                        createVerbComplement(entity, LANGUAGE.EN.VERB_PHRASES[3]);
                        createPhrase(entity, frame);
                    }
                });

                // add classification to entity
                _.forEach(this.subtypes, function(subtype) {
                    //case when created simulating images for compound terms
                    if (isSimaulateEntity(subtype.entityId)) {
                      return;
                    }

                    var entity = entities[subtype.entityId];

                    if (angular.isUndefined(entity)) {
                        throw 'no entity with id ' + subtype.entityId + ' found for subtype';
                    }

                    buidClassificationParentBranch(entity, subtype.type, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
                });

                // add classification (as instance) to entity
                _.forEach(this.instances, function(instance) {
                    //case when created simulating images for compound terms
                    if (isSimaulateEntity(instance.entityId)) {
                      return;
                    }
                    var entity = entities[instance.entityId];

                    if (angular.isUndefined(entity)) {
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
                _.forEach(this.syntax, function(syntax) {
                    var term = terms[syntax.termId];

                    if (angular.isUndefined(term)) {
                        throw 'no term with id ' + category.termId + ' found for syntax';
                    }

                    if (angular.equals(term.type, LANGUAGE.WORD_TYPE.NOUN)) {
                        var singular = syntax.content[0];
                        var plural = syntax.content[1];

                        var he, she, it;

                        if (angular.isDefined(syntax.content[2])) {
                            he = syntax.content[2].indexOf('h') !== -1;
                            she = syntax.content[2].indexOf('s') !== -1;
                            it = syntax.content[2].indexOf('i') !== -1;
                        }

                        term.setNounGrammar(singular, plural, he, she, it);
                    } else if (angular.equals(term.type, LANGUAGE.WORD_TYPE.VERB)) {
                        var todo = syntax.content[0];
                        var nowdoes = syntax.content[1];
                        var yesterdaydid = syntax.content[2];
                        var hasdone = syntax.content[3];
                        var isdoing = syntax.content[4];

                        term.setVerbGrammar(todo, nowdoes, yesterdaydid, hasdone, isdoing);

                    } else if (angular.equals(term.type, LANGUAGE.WORD_TYPE.ADJECTIVE)) {
                        var base = syntax.content[0];
                        var comparative = syntax.content[1];
                        var superlative = syntax.content[2];
                        term.setAdjectiveGrammar(base, comparative, superlative);
                    } else if (angular.equals(term.type, LANGUAGE.WORD_TYPE.PROPER_NAME)) {
                        //skip
                    } else {
                      throw 'Not implemented yet for ' + term.type;
                    }

                });

                // add sqls to entity and convert sql to dbcommand
                _.forEach(this.sqls, function(sql) {
                    var entity = entities[sql.entityId];

                    if (angular.isUndefined(entity)) {
                        throw 'no entity with id ' + subtype.entityId + ' found for subtype';
                    }


                    entity.sql = sql.sql;
    
                    var converter = new SQLToPrologConverter(sql.sql);
    
                    try {
                        converter.process();
                        entity.dbcommand = converter.finalProlog;
                    } catch (e) {
                        console.log(e);
                    }
                });

                // add constituents to entities
                _.forEach(this.constituents, function(constituent) {
                    var entity = entities[constituent.entityId];
                    _.forEach(constituent.constituents, function(cons) {
                        var contit = entities[cons];

                        if (!contit) {
                            throw 'no constituent with id ' + cons + ' found for entity ' + constituent.entityId;
                        }

                        entity.constituents.push(contit.name);
                        contit.constituentIn.push(entity.name);
                    });
                });

                // add unitsOfMeasure to entities
                _.forEach(this.unitsOfMeasure, function (unitOfMeasure) {
                  var entity = entities[unitOfMeasure.entityId];
                  if (angular.isUndefined(entity)) {
                    throw 'no entity with id ' + unitOfMeasure.entityId + ' found for unit of measure';
                  }

                  entity.unitOfMeasure = unitOfMeasure.uom;
                });

                // add relationships to entities
                var relationships = this.relationships;
                _.forEach(relationships, function (rel) {
                    if (!rel) {
                        return;
                    }

                    var object = entities[rel.firstEntityId];
                    var subject = entities[rel.secondEntityId];
                    var list = RelationshipService.initBlocks(object, subject);
                    list = list.toJS();
                    var selection = _.find(list, function (r) {
                        return r.a05 && r.a05.indexOf(rel.key) !== -1;
                    });

                    ModelManager.initRelationships(object, subject, [selection]);

                });

                // add disjoints to entities
                _.forEach(this.disjoints, function(disjoint){
                    var entity = entities[disjoint.firstEntityId];
                    var disjointEntity = entities[disjoint.secondEntityId];

                    entity.addDisjoint(disjointEntity)
                });

                this.result.language = _.values(entities);

            },
            process: function() {
                var thiz = this;

                this.processLanguage();

                function handleLength(length) {
                    return typeof length === 'string' && length.indexOf(',') > -1 ? length.slice(1, -1) : length;
                }

                //processing database model
                _.forEach(this.tables, function(t) {

                    var table = new Table(t.name, [], t.creator);


                    var res = _.filter(thiz.columns, function(column) {
                        return t.name === column.table && t.creator === column.creator;
                    });

                    _.forEach(res, function(c) {
                        var column = new Column(c.name, c.type.trim(), handleLength(c.length), c.caseConversion);


                        _.forEach(thiz.keys, function(key) {
                            if (key.table === table.name && key.creator === table.creator && key.columns.indexOf(column.name) > -1 ) {
                                column.isKey = true;
                            }
                        });

                        _.forEach(thiz.excludeColumns, function (ec) {
                           if (ec.table === table.name && ec.creator === table.creator && ec.name === column.name) {
                               column.excluded = true;
                           }
                        });


                        table.columns.push(column);
                    });

                    thiz.result.db.push(table);
                });
            },
            tablesSainityCheck: function() {
                _.forEach(this.tables, function(t) {


                    var res = _.filter(this.tables, function(table) {
                        return (angular.equals(t.name, table.name));
                    });

                    if (res.length !== 1) {
                        throw "Table duplicated : " + t.name;
                    }

                });


            },
            columnsSainityCheck: function() {
                _.forEach(this.columns, function(c) {
                    var res = _.filter(this.columns, function(column) {
                        return (angular.equals(c.name, column.name)) && (angular.equals(c.table, column.table));
                    });

                    if (res.length !== 1) {
                        throw "Column duplicated : " + t.name;
                    }

                });
            }

        };
        angular.extend(ModelBuilder.prototype, methods);


        return ModelBuilder;
    }


})();
