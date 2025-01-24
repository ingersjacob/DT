(function() {
    'use strict';

    var CONSTANTS;
    var LANGUAGE;


    describe('Model builder test', function() {
        var simpleDBSequenceResult,
            simpleEntitySequenceResult,
            sut,
            sutCompound,
            sutDuplicates;

        var RIGHT_TABLE_SEQUENCE_SHORT = [{
                'name' : 'CONTACTS',
                'creator': 'DBNAME'
            }],
            RIGHT_TABLE_SEQUENCE_SHORT_DUPLICATES = [{
              'name': 'CONTACTS',
                'creator': 'DBNAME'
            }, {
              'name': 'CONTACTS',
                'creator': 'DBNAME'
            }],
            RIGHT_COLUMN_SEQUENCE_SHORT = [{
              'length': '4',
              'isInteger': 'l',
              'isNoun': 'n',
              'table': 'CONTACTS',
              'name': 'CONTACTSID',
              'type': 'INTEGER ',
               'creator': 'DBNAME'
            }],
            RIGHT_KEY_SEQUENCE_SHORT = [{
              'table': 'CONTACTS',
              'columns': ['CONTACTSID'],
                'creator': 'DBNAME'
            }],
            RIGHT_JOINS_SEQUENCE_SHORT = [{
              'fromTable': 'PERSONS',
              'fromColumn': 'CONTACTSID',
              'toTable': 'CONTACTS',
              'toColumn': 'CONTACTSID',
                'creator': 'DBNAME'
            }],
            RIGHT_INCLUSIONS_SEQUENCE_SHORT = [{
              'fromTable': 'PERSONS',
              'fromColumn': 'CONTACTSID',
              'toTable': 'CONTACTS',
              'toColumn': 'CONTACTSID',
                'creator': 'DBNAME'
            }],
            RIGHT_COLUMN_SEQUENCE_SHORT_DUPLICATES = [{
              'length': '4',
              'isInteger': 'l',
              'isNoun': 'n',
              'table': 'CONTACTS',
              'name': 'CONTACTSID',
              'type': '',
                'creator': 'DBNAME'
            }, {
              'table': 'CONTACTS',
              'name': 'CONTACTSID',
                'creator': 'DBNAME'
            }];

        var RIGHT_ENTITY_SEQUENCE_SHORT = [
              {
                'id': 'e1',
                'name': 'first'
              },
              {
                'id': 'e2',
                'name': 'second'
              },
              {
                'id': 'e3',
                'name': 'third'
              },
              {
                'id': 'e4',
                'name': '___epe'
              },
              {
                'id': 'e5',
                'name': '___epe0'
              },
              {
                'id': 'e6',
                'name': '___epe1'
              },
              {
                'id': 'e7',
                'name': '___epe2'
              }
            ],
            RIGHT_TERM_SEQUENCE_SHORT = [
              {
                'id' : 't1',
                'name' : 'firstterm'
              },
              {
                'id' : 't2',
                'name' : 'very'
              },
              {
                'id' : 't3',
                'name' : 'compound'
              },
              {
                'id' : 't4',
                'name' : 'term'
              }
            ],
            RIGHT_IMAGE_SEQUENCE_SHORT = [
              {
                'entityId' : 'e1',
                'termId' : 't1'
              },
              {
                'entityId' : 'e1',
                'termId' : 't6'
              },
              {
                'entityId' : 'e4',
                'termId' : 't2'
              },
              {
                'entityId' : 'e5',
                'termId' : 't3'
              },
              {
                'entityId' : 'e6',
                'termId' : 't4'
              },
              {
                'entityId' : 'e7',
                'termId' : 't5'
              }
            ],
            RIGHT_CATEGORY_SEQUENCE_SHORT = [
              {
                'termId' : 't1',
                'type' : 'noun'
              },
              {
                'termId' : 't2',
                'type' : 'adj'
              },
              {
                'termId' : 't3',
                'type' : 'noun'
              },
              {
                'termId' : 't4',
                'type' : 'noun'
              },
              {
                'termId' : 't5',
                'type' : 'noun'
              },
              {
                'termId' : 't6',
                'type' : 'noun'
              }
            ],
            RIGHT_SUBTYPE_SEQUENCE_SHORT = [
              {
                'entityId' : 'e1',
                'type' : 'quantity'
              },
              {
                'entityId' : 'e4',
                'type' : 'thing'
              },
              {
                'entityId' : 'e5',
                'type' : 'thing'
              },
              {
                'entityId' : 'e6',
                'type' : 'thing'
              },
              {
                'entityId' : 'e7',
                'type' : 'thing'
              }
            ],
            RIGHT_INSTANCE_SEQUENCE_SHORT = [{
              'entityId': 'e1',
              'type': 'address'
            }],
            RIGHT_SYNTAX_SEQUENCE_SHORT = [{
              'termId': 't1',
              'content': ['firstterm', 'firstterms', 'hi']
            }],
            RIGHT_UNIT_OF_MEASURE_SEQUENCE_SHORT = [{
              'entityId' : 'e1',
              'uom' : {
                'name' : 'some unit',
                'scaleFactor' : 'scale factor'
              }
            }],
            RIGHT_DICTIONARY_EXTENSION_SEQUENCE_SHORT = [
              {
                'dependentTermId': 't4',
                'termId': 't5',
                'firstTermId': 't3',
                'type': 'nn1'
              },
              {
                'dependentTermId': 't5',
                'termId': 't6',
                'firstTermId': 't2',
                'type': 'ann1'
              }
            ];

        var RIGHT_SQL_SEQUENCE_SHORT = [{
              'entityId' : 'e1',
              'sql' : 'some sql'
            }],
            RIGHT_CONSTITUENTS_SEQUENCE_SHORT = [{
              'entityId' : 'e1',
              'constituents' : ['e2', 'e3']
            }];

        var first;
        var second;
        var third;

        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(ModelBuilder, _CONSTANTS_, _LANGUAGE_, _Column_, _Table_, Term, Entity, ModelManager) {

                /*
                * This method affects other tests with trash data from this test. Mock it.
                */
                ModelManager.addEntityToTree = function() {};

                first = new Entity('first', 'e1');
                second = new Entity('second', 'e2');
                third = new Entity('third', 'e3');

                LANGUAGE = _LANGUAGE_;

                CONSTANTS = _CONSTANTS_;

                var col = new _Column_('CONTACTSID', 'INTEGER', '4');
                col.isKey = true;
                var tab = new _Table_('CONTACTS', [col], 'DBNAME');

                var term = new Term('firstterm', LANGUAGE.WORD_TYPE.NOUN);
                term.setNounGrammar('firstterm', 'firstterms', true, false, true);

                var compoundTerm = new Term('very compound term', LANGUAGE.WORD_TYPE.NOUN);
                compoundTerm.setCompoundType(LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN_NOUN);
                var term1 = new Term('very', LANGUAGE.WORD_TYPE.ADJECTIVE);
                //term1.setAdjectiveGrammar('very', 'more', 'most');
                var term2 = new Term('compound', LANGUAGE.WORD_TYPE.NOUN);
                //term2.setNounGrammar('compound', 'compounds', true, true, true);
                var term3 = new Term('term', LANGUAGE.WORD_TYPE.NOUN);
                //term3.setNounGrammar('term', 'terms', true, true, true);
                compoundTerm.addCompoundTerm(term1);
                compoundTerm.addCompoundTerm(term2);
                compoundTerm.addCompoundTerm(term3);

                simpleDBSequenceResult = [tab];
                simpleEntitySequenceResult = [{
                    'name': 'first',
                    'id': 'e1',
                    'sql': 'some sql',
                    'classifications': [{
                            name: 'quantity',
                            type: LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS
                        },
                        {
                            name: 'address',
                            type: LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE
                        }
                    ],
                    'terms': [term, compoundTerm],
                    'constituents' : [second.name,third.name],
                    'unitOfMeasure' : {name: 'some unit', scaleFactor: 'scale factor'}
                }];

                var db = {tables: RIGHT_TABLE_SEQUENCE_SHORT, columns: RIGHT_COLUMN_SEQUENCE_SHORT,
                    keys: RIGHT_KEY_SEQUENCE_SHORT, joins: RIGHT_JOINS_SEQUENCE_SHORT, inclusions: RIGHT_INCLUSIONS_SEQUENCE_SHORT,
                    entities: RIGHT_ENTITY_SEQUENCE_SHORT, terms: RIGHT_TERM_SEQUENCE_SHORT, categories: RIGHT_CATEGORY_SEQUENCE_SHORT,
                    syntaxes: RIGHT_SYNTAX_SEQUENCE_SHORT, subtypes: RIGHT_SUBTYPE_SEQUENCE_SHORT, instances: RIGHT_INSTANCE_SEQUENCE_SHORT,
                    images: RIGHT_IMAGE_SEQUENCE_SHORT, sqls: RIGHT_SQL_SEQUENCE_SHORT, constituents: RIGHT_CONSTITUENTS_SEQUENCE_SHORT,
                    unitsOfMeasure: RIGHT_UNIT_OF_MEASURE_SEQUENCE_SHORT, dictionaryExtensions: RIGHT_DICTIONARY_EXTENSION_SEQUENCE_SHORT}
                sut = new ModelBuilder(db);

                sutDuplicates = new ModelBuilder({ tables: RIGHT_TABLE_SEQUENCE_SHORT_DUPLICATES, columns: RIGHT_COLUMN_SEQUENCE_SHORT_DUPLICATES });
            });
        });

        afterEach(function() {
            //cean up global constant not to mess up other tests
            LANGUAGE.EN.CLASSES[0].children[0].children = [];
        });

        it('ModelBuilder must build right model', function() {
            sut.process();

            expect(sut.result.db).toEqual(simpleDBSequenceResult);

            var resultEntity = sut.result.language[0];
            var etalon = simpleEntitySequenceResult[0];

            expect(resultEntity.terms).toEqual(etalon.terms);
            expect(resultEntity.name).toEqual(etalon.name);
            expect(resultEntity.id).toEqual(etalon.id);

            expect(resultEntity.classifications[0].isSubclass()).toBeTruthy();
            expect(resultEntity.classifications[0].getParent()).toEqual(LANGUAGE.EN.CLASSES[0].children[6].children[0]);

            expect(resultEntity.sql).toEqual(etalon.sql);
            expect(resultEntity.constituents).toEqual(etalon.constituents);

            expect(resultEntity.unitOfMeasure).toEqual(etalon.unitOfMeasure);
        });


        it('ModelBuilder must throw exception if table model contains duplicates', function() {
            expect(function() {
                sutDuplicates.tablesSainityCheck()
            }).toThrow();
        });

        it('ModelBuilder must throw exception if column model contains duplicates', function() {
            expect(function() {
                sutDuplicates.columnsSainityCheck()
            }).toThrow();

        });
    });
})();