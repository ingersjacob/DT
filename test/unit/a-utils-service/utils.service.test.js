(function() {
    'use strict';

    describe('UtilsService test', function() {
        var sut;
        var table;
        var CONSTANTS;
        var LANGUAGE;
        var Entity;
        var ModelManager;
        var Classification;

        var columns;

        var contactsColumns;
        var personsColumns;

        var contactsTable;

        var personsTable;

        var contactsDBEntity;
        var personsDBEntity;

        var connectionJoin;
        var connectionJoinReverce;
        var connectionInclusion;
        var connectionInclusionReverce;

        var dbModel;
        var languageModel;
        var savedTimes = 0;

        var entity;
        var compositeEntity;

        window.saveAs = function(blob, filename) {
            savedTimes++;
        };

        function languageFixture() {
            entity = new Entity('entity1');
            var ret = [];

            ret.push({entity : entity});

            var entityWithSQL1 = new Entity('entity2');
            entityWithSQL1.sql = 'some SQL'
            ret.push({entity : entityWithSQL1});

            var entityWithSQL2 = new Entity('entity3');
            entityWithSQL2.sql = 'some SQL 2'
            ret.push({entity : entityWithSQL2});            

            var entityWithSQL3 = new Entity('entity4');
            entityWithSQL3.sql = 'some SQL 3'
            ret.push({entity : entityWithSQL3});


            compositeEntity = new Entity('composite entity');
            compositeEntity.constituents = [entityWithSQL1, entityWithSQL2];

            ret.push({entity : compositeEntity});

            return ret;
        }

        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_UtilsService_, _CONSTANTS_, _ModelManager_, _LANGUAGE_, _Classification_, _Entity_) {
                sut = _UtilsService_;

                LANGUAGE = _LANGUAGE_;

                ModelManager = _ModelManager_;
                CONSTANTS = _CONSTANTS_;
                Classification = _Classification_;
                savedTimes = 0;
                Entity = _Entity_;

                contactsColumns = [{
                    'length': '4',
                    'name': 'CONTACTSID',
                    'isKey': true,
                    'type': CONSTANTS.DB.TYPE.INTEGER
                }, {
                    'length': '100',
                    'table': 'CONTACTS',
                    'name': 'FIRSTNAME',
                    'type': CONSTANTS.DB.TYPE.VARCHAR
                }, {
                    'length': '100',
                    'table': 'CONTACTS',
                    'name': 'LASTNAME',
                    'type': CONSTANTS.DB.TYPE.VARCHAR
                }, {
                    'length': '100',
                    'table': 'CONTACTS',
                    'name': 'TITLE',
                    'type': CONSTANTS.DB.TYPE.VARCHAR
                }, {
                    'length': '100',
                    'table': 'CONTACTS',
                    'name': 'JOBTITLE',
                    'type': CONSTANTS.DB.TYPE.VARCHAR
                }, {
                    'length': '4',
                    'table': 'CONTACTS',
                    'name': 'EXISTFLAG',
                    'type': CONSTANTS.DB.TYPE.INTEGER
                }, {
                    'length': '4',
                    'table': 'CONTACTS',
                    'name': 'IMAGEID',
                    'type': CONSTANTS.DB.TYPE.INTEGER
                }, {
                    'length': '512',
                    'table': 'CONTACTS',
                    'name': 'NOTES',
                    'type': CONSTANTS.DB.TYPE.VARCHAR
                }];

                personsColumns = [{
                        'length': '4',
                        'table': 'PERSONS',
                        'name': 'PERSONDETAILSID',
                        'isKey': true,

                        'type': CONSTANTS.DB.TYPE.INTEGER
                    }, {
                        'length': '4',
                        'table': 'PERSONS',
                        'name': 'CONTACTSID',
                        'type': CONSTANTS.DB.TYPE.INTEGER
                    }, {
                        'length': '4',
                        'table': 'PERSONS',
                        'name': 'LOCATION',
                        'type': CONSTANTS.DB.TYPE.INTEGER
                    },

                    {
                        'length': '30',
                        'table': 'PERSONS',
                        'name': 'PHONE',
                        'type': CONSTANTS.DB.TYPE.VARCHAR
                    }, {
                        'length': '30',
                        'table': 'PERSONS',
                        'name': 'MOBILEPHONE',
                        'type': CONSTANTS.DB.TYPE.VARCHAR
                    }, {
                        'length': '255',
                        'table': 'PERSONS',
                        'name': 'EMAIL',
                        'type': CONSTANTS.DB.TYPE.VARCHAR
                    }, {
                        'length': '30',
                        'table': 'PERSONS',
                        'name': 'PAGER',
                        'type': CONSTANTS.DB.TYPE.VARCHAR
                    }, {
                        'length': '30',
                        'table': 'PERSONS',
                        'name': 'FAX',
                        'type': CONSTANTS.DB.TYPE.VARCHAR
                    }, {
                        'length': '55',
                        'table': 'PERSONS',
                        'name': 'WEBADDRESS',
                        'type': CONSTANTS.DB.TYPE.VARCHAR
                    }, {
                        'length': '100',
                        'table': 'PERSONS',
                        'name': 'COMPANY',
                        'type': CONSTANTS.DB.TYPE.VARCHAR
                    }, {
                        'length': '255',
                        'table': 'PERSONS',
                        'name': 'ADDRESS',
                        'type': CONSTANTS.DB.TYPE.VARCHAR
                    }, {
                        'length': '10',
                        'table': 'PERSONS',
                        'name': 'ZIPCODE',
                        'type': CONSTANTS.DB.TYPE.VARCHAR
                    }, {
                        'length': '100',
                        'table': 'PERSONS',
                        'name': 'CITY',
                        'type': CONSTANTS.DB.TYPE.VARCHAR
                    }, {
                        'length': '100',
                        'table': 'PERSONS',
                        'name': 'COUNTRY',
                        'type': CONSTANTS.DB.TYPE.VARCHAR
                    }

                ];

                contactsTable = {
                    name: 'CONTACTS',
                    columns: contactsColumns
                };

                personsTable = {
                    name: 'PERSONS',
                    columns: personsColumns
                };

                contactsDBEntity = {
                    entity: contactsTable,
                    connections: []
                };
                personsDBEntity = {
                    entity: personsTable,
                    connections: []
                };

                connectionJoin = {
                    object: contactsDBEntity,
                    subject: personsDBEntity,
                    from: {
                        entity: {
                            name: 'CONTACTSID'
                        }
                    },
                    to: {
                        entity: {
                            name: 'CONTACTSID'
                        }
                    },
                    link: {},
                    isInclusion: true,
                    isJoin: true
                };
                connectionJoinReverce = {
                    object: personsDBEntity,
                    subject: contactsDBEntity,
                    from: {
                        entity: {
                            name: 'CONTACTSID'
                        }
                    },
                    to: {
                        entity: {
                            name: 'CONTACTSID'
                        }
                    },
                    link: {},
                    isInclusion: true,
                    isJoin: true,
                    isReverce: true

                };
                connectionInclusion = {
                    object: contactsDBEntity,
                    subject: personsDBEntity,
                    from: {
                        entity: {  
                            name: 'IMAGEID'
                        }
                    },
                    to: {
                        entity: {
                            name: 'PERSONDETAILSID'
                        }
                    },
                    link: {},
                    isInclusion: false,
                    isJoin: true
                };
                connectionInclusionReverce = {
                    object: personsDBEntity,
                    subject: contactsDBEntity,
                    from: {
                        entity: {
                            name: 'PERSONDETAILSID'
                        }
                    },
                    to: {
                        entity: {
                            name: 'IMAGEID'
                        }
                    },
                    link: {},
                    isInclusion: false,
                    isJoin: true,
                    isReverce: true
                };

                columns = [
                    { 'name': 'column1' },
                    { 'name': 'column2' },
                    { 'name': 'column3' },
                    { 'name': 'column4' },
                    { 'name': 'column5' },
                    { 'name': 'column6' },
                    { 'name': 'column7' },
                    { 'name': 'column8' },
                    { 'name': 'column9' },
                    { 'name': 'column10' },
                    { 'name': 'column11' },
                    { 'name': 'column12' },
                    { 'name': 'column13' },
                    { 'name': 'column14' },
                    { 'name': 'column15' },
                    { 'name': 'column16' },
                    { 'name': 'column17' }
                ];

                contactsDBEntity.connections.push(connectionJoin);
                contactsDBEntity.connections.push(connectionInclusion);

                personsDBEntity.connections.push(connectionJoinReverce);
                personsDBEntity.connections.push(connectionInclusionReverce);


                dbModel = [contactsDBEntity, personsDBEntity];
                languageModel = languageFixture();

                ModelManager.setDBModel(dbModel);
                ModelManager.setLanguageModel(languageModel);

                table = {
                    'name': 'STAFF',
                    'columns': [
                        { 'name': 'column1', 'hidden': true, 'type': CONSTANTS.DB.TYPE.INT },
                        { 'name': 'column2', 'excluded': false, 'type': CONSTANTS.DB.TYPE.SMALLINT },
                        { 'name': 'column3', 'type': CONSTANTS.DB.TYPE.SMALLINT },
                        { 'name': 'column4', 'type': CONSTANTS.DB.TYPE.DECIMAL },
                        { 'name': 'column5', 'type': CONSTANTS.DB.TYPE.DECIMAL },
                        { 'name': 'column6', 'type': CONSTANTS.DB.TYPE.FLOAT },
                        { 'name': 'column7', 'type': CONSTANTS.DB.TYPE.FLOAT },
                        { 'name': 'column8', 'type': CONSTANTS.DB.TYPE.CHAR },
                        { 'name': 'column9', 'type': CONSTANTS.DB.TYPE.CHAR },
                        { 'name': 'column10', 'type': CONSTANTS.DB.TYPE.TIME },
                        { 'name': 'column11', 'type': CONSTANTS.DB.TYPE.TIME },
                        { 'name': 'column12', 'type': CONSTANTS.DB.TYPE.TIMESTAMP },
                        { 'name': 'column13', 'type': CONSTANTS.DB.TYPE.TIMESTAMP },
                        { 'name': 'column14', 'type': CONSTANTS.DB.TYPE.DATE },
                        { 'name': 'column15', 'type': CONSTANTS.DB.TYPE.DATE },
                        { 'name': 'column16', 'type': CONSTANTS.DB.TYPE.VARCHAR },
                        { 'name': 'column17', 'type': CONSTANTS.DB.TYPE.VARCHAR }
                    ]
                };
            });
        });


        it('UtilsService should return false if a class is no in classes list', function() {
            

            var clazz = {
                name : 'somename'
            };
            expect(sut.isInClasses(clazz)).toEqual(false);

            clazz = LANGUAGE.EN.CLASSES[0].children[6].children[0]; 

            expect(sut.isInClasses(clazz)).toEqual(true);


        });
        

        it('UtilsService should filter compatible columns (INT) on filterCompatibleColumnsByType called', function() {


            var intResult = [
                { 'name': 'column1', 'hidden': true, 'type': CONSTANTS.DB.TYPE.INT },
                { 'name': 'column2', 'excluded': false, 'type': CONSTANTS.DB.TYPE.SMALLINT },
                { 'name': 'column3', 'type': CONSTANTS.DB.TYPE.SMALLINT },
                { 'name': 'column4', 'type': CONSTANTS.DB.TYPE.DECIMAL },
                { 'name': 'column5', 'type': CONSTANTS.DB.TYPE.DECIMAL },
                { 'name': 'column6', 'type': CONSTANTS.DB.TYPE.FLOAT },
                { 'name': 'column7', 'type': CONSTANTS.DB.TYPE.FLOAT }

            ];

            var result = sut.filterCompatibleColumnsByType(CONSTANTS.DB.TYPE.INT, table.columns);

            expect(intResult).toEqual(result);

            result = sut.filterCompatibleColumnsByType(CONSTANTS.DB.TYPE.SMALLINT, table.columns);

            expect(intResult).toEqual(result);

            result = sut.filterCompatibleColumnsByType(CONSTANTS.DB.TYPE.DECIMAL, table.columns);

            expect(intResult).toEqual(result);

            result = sut.filterCompatibleColumnsByType(CONSTANTS.DB.TYPE.FLOAT, table.columns);

            expect(intResult).toEqual(result);

            result = sut.filterCompatibleColumnsByType(CONSTANTS.DB.TYPE.INTEGER, table.columns);

            expect(intResult).toEqual(result);
        });

        it('UtilsService should filter compatible columns (CHAR) on filterCompatibleColumnsByType called', function() {


            var etalon = [
                { 'name': 'column8', 'type': CONSTANTS.DB.TYPE.CHAR },
                { 'name': 'column9', 'type': CONSTANTS.DB.TYPE.CHAR },
                { 'name': 'column10', 'type': CONSTANTS.DB.TYPE.TIME },
                { 'name': 'column11', 'type': CONSTANTS.DB.TYPE.TIME },
                { 'name': 'column12', 'type': CONSTANTS.DB.TYPE.TIMESTAMP },
                { 'name': 'column13', 'type': CONSTANTS.DB.TYPE.TIMESTAMP },
                { 'name': 'column14', 'type': CONSTANTS.DB.TYPE.DATE },
                { 'name': 'column15', 'type': CONSTANTS.DB.TYPE.DATE },
                { 'name': 'column16', 'type': CONSTANTS.DB.TYPE.VARCHAR },
                { 'name': 'column17', 'type': CONSTANTS.DB.TYPE.VARCHAR }
            ];

            var result = sut.filterCompatibleColumnsByType(CONSTANTS.DB.TYPE.CHAR, table.columns);

            expect(result).toEqual(etalon);

            result = sut.filterCompatibleColumnsByType(CONSTANTS.DB.TYPE.DATE, table.columns);

            expect(result).toEqual(etalon);

            result = sut.filterCompatibleColumnsByType(CONSTANTS.DB.TYPE.VARCHAR, table.columns);

            expect(result).toEqual(etalon);

            result = sut.filterCompatibleColumnsByType(CONSTANTS.DB.TYPE.VARCHAR.toUpperCase(), table.columns);

            expect(result).toEqual(etalon);
        });
        it('UtilsService should copy values of two tables', function() {
            var dist = {
                'name': 'STAFF',
                'columns': columns
            };

            sut.shallowCopyTableObjects(table, dist);

            expect(table).toEqual(dist);
            expect(table === dist).toBeFalsy();

        });

        it('UtilsService should throw if columns number does no match', function() {
            var dist = {
                'name': 'STAFF',
                'columns': [
                    { 'name': 'column1' },
                    { 'name': 'column2' }
                ]
            };

            expect(function() {
                sut.shallowCopyTableObjects(table, dist);
            }).toThrow();
        });

        it('UtilsService should throw source does not have any columns and dist has', function() {
            var dist = {
                'name': 'STAFF',
                'columns': columns
            };

            var src = {
                'name': 'STAFF'
            };

            expect(function() {
                sut.shallowCopyTableObjects(src, dist);
            }).toThrow();
        });

        it('UtilsService should NOT throw source does not have any columns and dist does not', function() {
            var dist = {
                'name': 'STAFF'
            };

            var src = {
                'name': 'STAFF'
            };

            expect(function() {
                sut.shallowCopyTableObjects(src, dist);
            }).not.toThrow();
        });


        it('UtilsService should copy only hidden  properties of two tables', function() {
            var dist = {
                'name': 'STAFFERRRRRR',
                'columns': columns
            };

            dist.columns[0].hidden = true;
            dist.columns[2].hidden = false;

            sut.shallowCopyTableColumnsHiddenObjects(table, dist);

            expect(table.name).not.toEqual(dist.name);
            expect(table.columns[0].hidden).toEqual(dist.columns[0].hidden);
            expect(table.columns[1].hidden).toEqual(dist.columns[1].hidden);
            expect(table.columns[2].hidden).toEqual(dist.columns[2].hidden);
            expect(table === dist).toBeFalsy();

        });

        it('UtilsService should throw if columns number does no match', function() {
            var dist = {
                'name': 'STAFF',
                'columns': [
                    { 'name': 'column1' },
                    { 'name': 'column2' }
                ]
            };

            expect(function() {
                sut.shallowCopyTableColumnsHiddenObjects(table, dist);
            }).toThrow();
        });

        it('UtilsService should throw if source does not have any columns and dist has on shallowCopyTableColumnsHiddenObjects called', function() {
            var dist = {
                'name': 'STAFF',
                'columns': [
                    { 'name': 'column1' },
                    { 'name': 'column2' }
                ]
            };

            var src = {
                'name': 'STAFF'
            };

            expect(function() {
                sut.shallowCopyTableColumnsHiddenObjects(src, dist);
            }).toThrow();
        });

        it('UtilsService should NOT throw source does not have any columns and dist does not on shallowCopyTableColumnsHiddenObjects called', function() {
            var dist = {
                'name': 'STAFF'
            };

            var src = {
                'name': 'STAFF'
            };

            expect(function() {
                sut.shallowCopyTableColumnsHiddenObjects(src, dist);
            }).not.toThrow();
        });




        it('UtilsService should copy only hidden  properties of two tables on shallowCopyTableColumnsExcludedObjects called', function() {
            var dist = {
                'name': 'STAFFERRRRRR',
                'columns': columns
            };

            dist.columns[0].hidden = true;
            dist.columns[2].hidden = false;

            sut.shallowCopyTableColumnsExcludedObjects(table, dist);

            expect(table.name).not.toEqual(dist.name);
            expect(table.columns[0].excluded).toEqual(dist.columns[0].excluded);
            expect(table.columns[1].excluded).toEqual(dist.columns[1].excluded);
            expect(table.columns[2].excluded).toEqual(dist.columns[2].excluded);
            expect(table === dist).toBeFalsy();

        });

        it('UtilsService should throw if columns number does no match on shallowCopyTableColumnsExcludedObjects called', function() {
            var dist = {
                'name': 'STAFF',
                'columns': [
                    { 'name': 'column1' },
                    { 'name': 'column2' }
                ]
            };

            expect(function() {
                sut.shallowCopyTableColumnsExcludedObjects(table, dist);
            }).toThrow();
        });

        it('UtilsService should throw if source does not have any columns and dist has on shallowCopyTableColumnsExcludedObjects called', function() {
            var dist = {
                'name': 'STAFF',
                'columns': [
                    { 'name': 'column1' },
                    { 'name': 'column2' }
                ]
            };

            var src = {
                'name': 'STAFF'
            };

            expect(function() {
                sut.shallowCopyTableColumnsExcludedObjects(src, dist);
            }).toThrow();
        });

        it('UtilsService should NOT throw source does not have any columns and dist does not on shallowCopyTableColumnsExcludedObjects called', function() {
            var dist = {
                'name': 'STAFF'
            };

            var src = {
                'name': 'STAFF'
            };

            expect(function() {
                sut.shallowCopyTableColumnsExcludedObjects(src, dist);
            }).not.toThrow();
        });

        it('UtilsService must save to file', function() {
            sut.saveToFile('somefile');
            expect(savedTimes).toEqual(1);
        });

        it('UtilsService should shallow copy two columns', function() {
            var dist = {
                'name': 'STAFF',
                'excluded': true
            };

            var src = {
                'name': 'MAF',
                'hidden': true,
                'isKey': true

            };
            sut.shallowCopyColumnObjects(src, dist);

            expect(src).toEqual(dist);
            expect(src === dist).toBeFalsy();
        });        

        it('UtilsService must check if an object is a function', function() {
            expect(sut.isFunction(undefined)).toBeFalsy();
            expect(sut.isFunction(null)).toBeFalsy();
            expect(sut.isFunction('notFunction')).toBeFalsy();

            expect(sut.isFunction(1)).toBeFalsy();
            expect(sut.isFunction(NaN)).toBeFalsy();

            var func = function() {

            };

            expect(sut.isFunction(func)).toBeTruthy();

        });        


        it('UtilsService must find syntax phrases for noun to noun connection by name or throw if nothing is found', function() {

            var relationship = LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS[3];

            var result = sut.findNounToNounConnectionsForSyntax(LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0]);

            expect(result).toEqual(relationship.connections);

            expect(function() {
                sut.findNounToNounConnectionsForSyntax({name : 'some name'});
            }).toThrow();            

            expect(function() {
                sut.findNounToNounConnectionsForSyntax(undefined);
            }).toThrow();
        });        

        it('UtilsService must find class group for class to adj connection', function() {

            //expect(sut.findNounToAdjectiveGroupForClass(LANGUAGE.EN.CLASSES[0])).toEqual()


            expect(sut.findNounToAdjectiveGroupForClass(LANGUAGE.EN.CLASSES[0].children[0])).toEqual(1);
            expect(sut.findNounToAdjectiveGroupForClass(LANGUAGE.EN.CLASSES[0].children[1])).toEqual(2);
            expect(sut.findNounToAdjectiveGroupForClass(LANGUAGE.EN.CLASSES[0].children[2])).toEqual(2);
            expect(sut.findNounToAdjectiveGroupForClass(LANGUAGE.EN.CLASSES[0].children[3])).toEqual(1);
            expect(sut.findNounToAdjectiveGroupForClass(LANGUAGE.EN.CLASSES[0].children[4])).toEqual(1);
            expect(sut.findNounToAdjectiveGroupForClass(LANGUAGE.EN.CLASSES[0].children[5])).toEqual(2);

            expect(sut.findNounToAdjectiveGroupForClass(LANGUAGE.EN.CLASSES[0].children[6].children[0])).toEqual(2);

            expect(function() {
                expect(sut.findNounToAdjectiveGroupForClass({ id : 'does not exists'})).toEqual(2);
            }).toThrow();


        });        

        it('UtilsService must find class group for class to verb connection', function() {

            expect(sut.findNounToVerbGroupForClass(LANGUAGE.EN.CLASSES[0].children[0])).toEqual(1);
            expect(sut.findNounToVerbGroupForClass(LANGUAGE.EN.CLASSES[0].children[1])).toEqual(2);
            expect(sut.findNounToVerbGroupForClass(LANGUAGE.EN.CLASSES[0].children[2])).toEqual(2);
            expect(sut.findNounToVerbGroupForClass(LANGUAGE.EN.CLASSES[0].children[3])).toEqual(1);
            expect(sut.findNounToVerbGroupForClass(LANGUAGE.EN.CLASSES[0].children[4])).toEqual(1);
            expect(sut.findNounToVerbGroupForClass(LANGUAGE.EN.CLASSES[0].children[5])).toEqual(2);

            expect(sut.findNounToVerbGroupForClass(LANGUAGE.EN.CLASSES[0].children[6].children[0])).toEqual(2);

            expect(function() {
                expect(sut.findNounToVerbGroupForClass({ id : 'does not exists'}));
            }).toThrow();


        });        


        it('UtilsService must find class group for class to noun to noun connection', function() {

            //expect(sut.findNounToAdjectiveGroupForClass(LANGUAGE.EN.CLASSES[0])).toEqual()


            expect(sut.findNounToNounGroupForClass(LANGUAGE.EN.CLASSES[0].children[0])).toEqual(1);
            expect(sut.findNounToNounGroupForClass(LANGUAGE.EN.CLASSES[0].children[1])).toEqual(2);
            expect(sut.findNounToNounGroupForClass(LANGUAGE.EN.CLASSES[0].children[2])).toEqual(2);
            expect(sut.findNounToNounGroupForClass(LANGUAGE.EN.CLASSES[0].children[3])).toEqual(1);
            expect(sut.findNounToNounGroupForClass(LANGUAGE.EN.CLASSES[0].children[4])).toEqual(1);
            expect(sut.findNounToNounGroupForClass(LANGUAGE.EN.CLASSES[0].children[5])).toEqual(2);
            expect(sut.findNounToNounGroupForClass(LANGUAGE.EN.CLASSES[0].children[6])).toEqual(3);

            expect(sut.findNounToNounGroupForClass(LANGUAGE.EN.CLASSES[0].children[6].children[0])).toEqual(6);

            expect(function() {
                expect(sut.findNounToNounGroupForClass({ id : 'does not exists'})).toEqual(2);
            }).toThrow();


        });        


        it('UtilsService must search for nearest parent for a classification', function() {

            var quantitySubclassEntity = new Entity('Quantity subclass');
            var quantitySubclassSubclassEntity = new Entity('Quantity subclass subclass');

            var quantitySubclass = new Classification(quantitySubclassEntity, LANGUAGE.EN.CLASSES[0].children[6].children[0]);
            var quantitySubclassSubclass = new Classification(quantitySubclassSubclassEntity, quantitySubclass);

            expect(sut.findParentInClassificationTree(quantitySubclass)).toEqual(LANGUAGE.EN.CLASSES[0].children[6].children[0]);
            expect(sut.findParentInClassificationTree(quantitySubclassSubclass)).toEqual(LANGUAGE.EN.CLASSES[0].children[6].children[0]);
        });        

        it('UtilsService must filterout entities that are good candidates to constituents', function() {

            var res = sut.filterCandidatesForComposits(entity);

            expect(res.length).toEqual(3);

            res = sut.filterCandidatesForComposits(compositeEntity);

            expect(res.length).toEqual(3);
        
        });        

        it('UtilsService must intersect two lists of entities', function() {

            var list = ['e1', 'e2', 'e3'];

            var filter = ['e3', 'e1'];
            var res = sut.intersectEntitiesByName(list, filter);

            expect(res.length).toEqual(2);
            expect(res[0]).toEqual('e1');
            expect(res[1]).toEqual('e3');
        
        });        

        it('UtilsService must fetch name from classification', function() {

            var classification = new Classification(entity, {});

            expect(sut.getNameFromClassification(classification)).toEqual(entity.name);

            classification = { name : entity.name};

            expect(sut.getNameFromClassification(classification)).toEqual(entity.name);
        });        

        it('isEntityPresentedInList in UtilsService must return index of entity in question', function() {

            var notInList = new Entity('e');

            var e1 = new Entity('e1');
            var e2 = new Entity('e2');
            var e3 = new Entity('e3');
            var e4 = new Entity('e4');

            var list = [e1, e2, e3, e4];

            expect(sut.isEntityPresentedInList(list, notInList)).toEqual(-1);
            expect(sut.isEntityPresentedInList(list, e1)).toEqual(0);
            expect(sut.isEntityPresentedInList(list, e4)).toEqual(3);


        });        

        it('isPredefinedClassification must destinguish between predefined classification and one that created in the application', function() {

            var  predefined = LANGUAGE.EN.CLASSES[0];
 

            expect(sut.isPredefinedClassification(predefined)).toBeTruthy();

            var classification = new Classification(entity, predefined);

            expect(sut.isPredefinedClassification(predefined)).toBeTruthy();
        });
    });
})();
