(function() {
    'use strict';

    describe('A05 parser test', function() {

        var CONSTANTS;

        var sut;
        var sutEmptySyntax;
        var sutLong;

        var RIGHT_SEQUENCE_SHORT_RESULT = [
            'workunit', '(', '$', 'Customization', 'Tool', 'Work', 'Unit', '$', ')', '.', 'table', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ')',
            '.', 'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'CONTACTSID', '$', ',', 'colinfo', '(', '$', 'INTEGER ', '$' , ',', '$',
            '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.'

        ];

        var RIGHT_SEQUENCE_SHORT_EMPTY_SYNTAX_RESULT = [
            'workunit', '(', '$', 'Customization Tool Work Unit', '$', ')', '.',
            'description', '(', '$', 'e1', '$', ',', '$', 'first', '$', ')', '.',
            'image', '(', '$', 'e1', '$', ',', '$', 't1', '$', ')', '.',
            'category', '(', '$', 't1', '$', ',', '$', 'noun', '$', ')', '.',
            'syntax', '(', '$', 't1', '$', ',', '[', '$', 'firstterm', '$', ',', '$', 'firstterms', '$', ',', '$', '$', ']', ')', '.',
            'term', '(', '$', 't1', '$', ',', '$', 'firstterm', '$', ')', '.',

        ];

        var RIGHT_SEQUENCE_LONG_RESULT = [
            'workunit', '(', '$', 'Customization', 'Tool', 'Work', 'Unit', '$', ')', '.',
            'table', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ')', '.',
            'table', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'CONTACTSID', '$', ',', 'colinfo', '(', '$', 'INTEGER ', '$' , ',', '$', '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.',

            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'FIRSTNAME', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'LASTNAME', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'TITLE', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'JOBTITLE', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',

            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'EXISTFLAG', '$', ',', 'colinfo', '(', '$', 'INTEGER ', '$' , ',', '$', '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'IMAGEID', '$', ',', 'colinfo', '(', '$', 'INTEGER ', '$' , ',', '$', '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.',

            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'NOTES', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '512', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',

            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'PERSONDETAILSID', '$', ',', 'colinfo', '(', '$', 'INTEGER ', '$' , ',', '$', '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'CONTACTSID', '$', ',', 'colinfo', '(', '$', 'INTEGER ', '$' , ',', '$', '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'LOCATION', '$', ',', 'colinfo', '(', '$', 'INTEGER ', '$' , ',', '$', '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.',

            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'PHONE', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '30', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'MOBILEPHONE', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '30', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'EMAIL', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '255', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'PAGER', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '30', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'FAX', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '30', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'WEBADDRESS', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '55', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'COMPANY', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'ADDRESS', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '255', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'ZIPCODE', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '10', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'CITY', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'COUNTRY', '$', ',', 'colinfo', '(', '$', 'VARCHAR ', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',

            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'LASTCHANGED', '$', ',', 'colinfo', '(', '$', 'TIMESTMP', '$', ',', '$', '10', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'EXISTFLAG', '$', ',', 'colinfo', '(', '$', 'BOOLEAN ', '$', ',', '$', '4', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'MAILTIMESTAMP', '$', ',', 'colinfo', '(', '$', 'DATE    ', '$', ',', '$', '4', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',

            'key', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '[', '$', 'CONTACTSID', '$', ']', ')', '.',
            'key', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '[', '$', 'PERSONDETAILSID', '$', ']', ')', '.',
            'inc_dep', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '[', '$', 'CONTACTSID', '$', ']', ',', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '[', '$', 'CONTACTSID', '$', ']', ')', '.',
            'join_path', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '[', '$', 'CONTACTSID', '$', ']', ',', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '[', '$', 'CONTACTSID', '$', ']', ')', '.',

            'description', '(', '$', 'e1', '$', ',', '$', 'first', '$', ')', '.',
            'description', '(', '$', 'e2', '$', ',', '$', 'second', '$', ')', '.',
            'description', '(', '$', 'e3', '$', ',', '$', 'third', '$', ')', '.',
            'image', '(', '$', 'e1', '$', ',', '$', 't1', '$', ')', '.',
            'category', '(', '$', 't1', '$', ',', '$', 'noun', '$', ')', '.',
            'syntax', '(', '$', 't1', '$', ',', '[', '$', 'firstterm', '$', ',', '$', 'firstterms', '$', ',', '$', 'hsi', '$', ']', ')', '.',
            'syntax', '(', '$', 't74', '$', ',', '[', '$', 'position', '$', ',', '$', 'positions', '$', ',', '$', 'i', '$', ']', ')', '.',
            
            'term', '(', '$', 't1', '$', ',', '$', 'firstterm', '$', ')', '.',
            'subtype', '(', '$', 'e1', '$', ',', '$', 'quantity', '$', ')', '.',
            'sql', '(', '$', 'e1', '$', ',', '$', 'SELECT X1.PRODPRICE FROM EPE.PRODUCTS X1', '$', ')', '.',
            'has_parts', '(', '$', 'e1', '$', ',', '[','$', 'e2', '$', ',', '$', 'e3', '$', ']',')', '.',
            'unit_of_measure', '(', '$', 'e1', '$', ',', '$', 'dollar', '$', ',', '100.0', ')', '.',
        ];

        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(A05Parser, _CONSTANTS_) {
                CONSTANTS = _CONSTANTS_;
                sut = new A05Parser(RIGHT_SEQUENCE_SHORT_RESULT);
                sutLong = new A05Parser(RIGHT_SEQUENCE_LONG_RESULT);
                sutEmptySyntax = new A05Parser(RIGHT_SEQUENCE_SHORT_EMPTY_SYNTAX_RESULT);
            });
        });

        it('Parser creates a table on simple  sequens', function() {
            var tables = [{
                'name': 'CONTACTS'
            }];
            var columns = [{
                'length': '4',
                'caseConversion': 'l',
                'national': 'n',
                'table': 'CONTACTS',
                'name': 'CONTACTSID',
                'type': CONSTANTS.A05_ALPHABET.INTEGER
            }];
            sut.process();

            // expect(sut.result.tables).toEqual(tables);
            expect(sut.result.columns[0].length).toEqual(columns[0].length);
            expect(sut.result.columns[0].caseConversion).toEqual(columns[0].caseConversion);
            expect(sut.result.columns[0].national).toEqual(columns[0].national);
            expect(sut.result.columns[0].table).toEqual(columns[0].table);
            expect(sut.result.columns[0].name).toEqual(columns[0].name);
            expect(sut.result.columns[0].type).toEqual(columns[0].type);

        });
        it('Parser creates  simple  sequens with empty syntax', function() {
            var tables = [{
                'name': 'CONTACTS'
            }, {
                'name': 'PERSONS'
            }];

            var terms = [
                {
                    id : 't1',
                    name : 'firstterm'
                }
            ];

            var entities = [
                {
                    id : 'e1',
                    name : 'first'
                }
            ];
            var categories = [
                {
                    termId : 't1',
                    type : 'noun'
                }
            ];
            var images = [
                {
                    entityId : 'e1',
                    termId : 't1'
                }
            ];
            var syntaxes = [
                {
                    termId : 't1',
                    content : [
                        'firstterm', 'firstterms'
                    ]
                }
            ];

            sutEmptySyntax.process();

            expect(sutEmptySyntax.result.terms[0].id).toEqual(terms[0].id);
            expect(sutEmptySyntax.result.terms[0].name).toEqual(terms[0].name);

            expect(sutEmptySyntax.result.entities[0].id).toEqual(entities[0].id);
            expect(sutEmptySyntax.result.entities[0].name).toEqual(entities[0].name);

            expect(sutEmptySyntax.result.syntaxes[0].termId).toEqual(syntaxes[0].termId);
            expect(sutEmptySyntax.result.syntaxes[0].content).toEqual(syntaxes[0].content);

            expect(sutEmptySyntax.result.images[0].termId).toEqual(images[0].termId);
            expect(sutEmptySyntax.result.images[0].entityId).toEqual(images[0].entityId);

            expect(sutEmptySyntax.result.categories[0].termId).toEqual(categories[0].termId);
            expect(sutEmptySyntax.result.categories[0].type).toEqual(categories[0].type);
        });
        it('Parser creates a table on long  sequens', function() {
            var tables = [{
                'name': 'CONTACTS'
            }, {
                'name': 'PERSONS'
            }];

            var terms = [
                {
                    id : 't1',
                    name : 'firstterm'
                }
            ];

            var entities = [
                {
                    id : 'e1',
                    name : 'first',
                    sql : 'SELECT X1.PRODPRICE FROM EPE.PRODUCTS X1'
                },
                {
                    id : 'e2',
                    name : 'second'
                },
                {
                    id : 'e3',
                    name : 'third'
                },
            ];
            var constituents = [
                {
                    entityId : 'e1',
                    constituents : ['e2', 'e3']
                }
            ];
            var categories = [
                {
                    termId : 't1',
                    type : 'noun'
                }
            ];
            var sqls = [
                {
                    entityId : 'e1',
                    sql : 'SELECT X1.PRODPRICE FROM EPE.PRODUCTS X1'
                }
            ];
            var images = [
                {
                    entityId : 'e1',
                    termId : 't1'
                }
            ];
            var syntaxes = [
                {
                    termId : 't1',
                    content : [
                        'firstterm', 'firstterms', 'hsi'
                    ]
                }
            ];
            var subtypes = [
                {
                    entityId : 'e1',
                    type : 'quantity'
                }
            ];
            var sqls = [
                {
                    entityId : 'e1',
                    sql : 'SELECT X1.PRODPRICE FROM EPE.PRODUCTS X1'
                }
            ];

            var unit_of_measure = [
              {
                  entityId : 'e1',
                  uom : {
                    name: 'dollar',
                    scaleFactor: '100.0'
                  }
              }
            ];

            var keys = [
                {
                    table : 'CONTACTS',
                    columns : ['CONTACTSID'],
                },                {
                    table : 'PERSONS',
                    columns : ['PERSONDETAILSID'],
                }

            ];
            var joins = [
                {
                    fromTable : 'CONTACTS',
                    fromColumn : 'CONTACTSID',
                    toTable : 'PERSONS',
                    toColumn : 'CONTACTSID'
                }
            ];

            var inclusions = [
                {
                    fromTable : 'CONTACTS',
                    fromColumn : 'CONTACTSID',
                    toTable : 'PERSONS',
                    toColumn : 'CONTACTSID'
                }
            ];

            var columns = [{
                    'length': '4',
                    'caseConversion': 'l',
                    'national': 'n',
                    'table': 'CONTACTS',
                    'name': 'CONTACTSID',
                    'isKey': true,
                    'type': CONSTANTS.A05_ALPHABET.INTEGER
                }, {
                    'length': '100',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'CONTACTS',
                    'name': 'FIRSTNAME',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '100',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'CONTACTS',
                    'name': 'LASTNAME',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '100',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'CONTACTS',
                    'name': 'TITLE',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '100',
                    'caseConversion': false,
                    'national': 'n',
                    'table': 'CONTACTS',
                    'name': 'JOBTITLE',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '4',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'CONTACTS',
                    'name': 'EXISTFLAG',
                    'type': CONSTANTS.A05_ALPHABET.INTEGER
                }, {
                    'length': '4',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'CONTACTS',
                    'name': 'IMAGEID',
                    'type': CONSTANTS.A05_ALPHABET.INTEGER
                }, {
                    'length': '512',
                    'caseConversion': false,
                    'national': 'n',
                    'table': 'CONTACTS',
                    'name': 'NOTES',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                },



                {
                    'length': '4',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'PERSONDETAILSID',
                    'isKey': true,

                    'type': CONSTANTS.A05_ALPHABET.INTEGER
                }, {
                    'length': '4',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'CONTACTSID',
                    'type': CONSTANTS.A05_ALPHABET.INTEGER
                }, {
                    'length': '4',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'LOCATION',
                    'type': CONSTANTS.A05_ALPHABET.INTEGER
                },

                {
                    'length': '30',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'PHONE',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '30',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'MOBILEPHONE',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '255',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'EMAIL',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '30',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'PAGER',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '30',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'FAX',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '55',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'WEBADDRESS',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '100',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'COMPANY',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '255',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'ADDRESS',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '10',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'ZIPCODE',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '100',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'CITY',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '100',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'COUNTRY',
                    'type': CONSTANTS.A05_ALPHABET.VARCHAR
                }, {
                    'length': '10',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'LASTCHANGED',
                    'type': CONSTANTS.A05_ALPHABET.TIMESTAMP
                }, {
                    'length': '4',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'EXISTFLAG',
                    'type': CONSTANTS.A05_ALPHABET.BOOLEAN
                }, {
                    'length': '4',
                    'caseConversion': 'n',
                    'national': 'n',
                    'table': 'PERSONS',
                    'name': 'MAILTIMESTAMP',
                    'type': CONSTANTS.A05_ALPHABET.DATE
                }

            ];
            sutLong.process();

            // expect(sut.result.tables).toEqual(tables);
            expect(sutLong.result.tables[0].name).toEqual(tables[0].name);
            expect(sutLong.result.tables[1].name).toEqual(tables[1].name);

            expect(sutLong.result.columns[0].length).toEqual(columns[0].length);
            expect(sutLong.result.columns[0].caseConversion).toEqual(columns[0].caseConversion);
            expect(sutLong.result.columns[0].national).toEqual(columns[0].national);
            expect(sutLong.result.columns[0].table).toEqual(columns[0].table);
            expect(sutLong.result.columns[0].name).toEqual(columns[0].name);
            expect(sutLong.result.columns[0].type).toEqual(columns[0].type);

            expect(sutLong.result.columns[1].length).toEqual(columns[1].length);
            expect(sutLong.result.columns[1].caseConversion).toEqual(columns[1].caseConversion);
            expect(sutLong.result.columns[1].national).toEqual(columns[1].national);
            expect(sutLong.result.columns[1].table).toEqual(columns[1].table);
            expect(sutLong.result.columns[1].name).toEqual(columns[1].name);
            expect(sutLong.result.columns[1].type).toEqual(columns[1].type);

            expect(sutLong.result.columns[21].length).toEqual(columns[21].length);
            expect(sutLong.result.columns[21].caseConversion).toEqual(columns[21].caseConversion);
            expect(sutLong.result.columns[21].national).toEqual(columns[21].national);
            expect(sutLong.result.columns[21].table).toEqual(columns[21].table);
            expect(sutLong.result.columns[21].name).toEqual(columns[21].name);
            expect(sutLong.result.columns[21].type).toEqual(columns[21].type);

            expect(sutLong.result.keys[0].table).toEqual(keys[0].table);
            expect(sutLong.result.keys[0].columns).toEqual(keys[0].columns);

            expect(sutLong.result.keys[1].table).toEqual(keys[1].table);
            expect(sutLong.result.keys[1].columns).toEqual(keys[1].columns);

            expect(sutLong.result.joins[0].toColumn).toEqual(joins[0].toColumn);
            expect(sutLong.result.joins[0].toTable).toEqual(joins[0].toTable);
            expect(sutLong.result.joins[0].fromColumn).toEqual(joins[0].fromColumn);
            expect(sutLong.result.joins[0].fromTable).toEqual(joins[0].fromTable);

            expect(sutLong.result.inclusions[0].toColumn).toEqual(inclusions[0].toColumn);
            expect(sutLong.result.inclusions[0].toTable).toEqual(inclusions[0].toTable);
            expect(sutLong.result.inclusions[0].fromColumn).toEqual(inclusions[0].fromColumn);
            expect(sutLong.result.inclusions[0].fromTable).toEqual(inclusions[0].fromTable);

            expect(sutLong.result.terms[0].id).toEqual(terms[0].id);
            expect(sutLong.result.terms[0].name).toEqual(terms[0].name);

            expect(sutLong.result.entities[0].id).toEqual(entities[0].id);
            expect(sutLong.result.entities[0].name).toEqual(entities[0].name);

            expect(sutLong.result.syntaxes[0].termId).toEqual(syntaxes[0].termId);
            expect(sutLong.result.syntaxes[0].content).toEqual(syntaxes[0].content);

            expect(sutLong.result.images[0].termId).toEqual(images[0].termId);
            expect(sutLong.result.images[0].entityId).toEqual(images[0].entityId);

            expect(sutLong.result.subtypes[0].entityId).toEqual(subtypes[0].entityId);
            expect(sutLong.result.subtypes[0].type).toEqual(subtypes[0].type);

            expect(sutLong.result.categories[0].termId).toEqual(categories[0].termId);
            expect(sutLong.result.categories[0].type).toEqual(categories[0].type);

            expect(sutLong.result.sqls[0].entityId).toEqual(sqls[0].entityId);
            expect(sutLong.result.sqls[0].sql).toEqual(sqls[0].sql);

            expect(sutLong.result.unitsOfMeasure[0].entityId).toEqual(unit_of_measure[0].entityId);
            expect(sutLong.result.unitsOfMeasure[0].uom.name).toEqual(unit_of_measure[0].uom.name);
            expect(sutLong.result.unitsOfMeasure[0].uom.scaleFactor).toEqual(unit_of_measure[0].uom.scaleFactor);

            expect(sutLong.result.constituents[0]).toEqual(constituents[0]);



        });

    });
})();