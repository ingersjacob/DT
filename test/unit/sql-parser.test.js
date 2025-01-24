(function() {
    'use strict';

    describe('SQL parser test', function() {

        var CONSTANTS;

        var sut;
        var WRONG_SQL_SEQUENCE = ['SOME', 'WRONG', 'SQL'];
        var WRONG_SQL_SEMILICON_MISSING = ['CREATE', 'TABLE', 'awesometable', '(', ')'];
        var RIGHT_SQL_SEQUENCE_SHORT = ['CREATE', 'TABLE', 'awesometable', '(', ')', ';'];
        var RIGHT_SQL_SEQUENCE_WITH_COLUMNS = ['CREATE', 'TABLE', 'awesometable', '(', 'PersonID', 'int', ')', ';'];
        var RIGHT_SQL_SEQUENCE_WITH_COLUMNS_AND_PRIMARY_KEY = ['CREATE', 'TABLE', 'awesometable', '(', 'PersonID', 'int', 'PRIMARY', 'KEY', ')', ';'];
        var RIGHT_SQL_SEQUENCE_WITH_COLUMNS_DIFFERENT_TYPES = ['CREATE', 'TABLE', 'awesometable', '(', 'PersonID', 'int', ',', 'Last Name', 'varchar', '(', '255' ,')', ')', ';'];
        var RIGHT_SQL_SEQUENCE_WITH_COLUMNS_DIFFERENT_TYPES_AND_PRIMARY_KEY = ['CREATE', 'TABLE', 'awesometable', '(', 'PersonID', 'int', ',', 'Last Name', 'varchar', '(', '255' ,')', 'PRIMARY', 'KEY', ')', ';'];
        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(SQLParser, _CONSTANTS_) {
                CONSTANTS = _CONSTANTS_;
                sut = new SQLParser(RIGHT_SQL_SEQUENCE_SHORT);
            });
        });

        it('Parser creates a table on simple SQL sequens', function() {
            var etalon = [{
                'name': 'awesometable',
                'columns': []
            }];
            sut.process();
            expect(sut.result).toEqual(etalon);

        });
        it('Parser creates a table on simple SQL sequens with columns and primary keys', function() {
            sut.sequence = RIGHT_SQL_SEQUENCE_WITH_COLUMNS_AND_PRIMARY_KEY;
            var etalon = [{
                'name': 'awesometable',
                'columns': [{
                    'name': 'PersonID',
                    'type': CONSTANTS.DB.TYPE.INT,
                    'isKey': true
                }]
            }];
            sut.process();
            expect(sut.result).toEqual(etalon);            

            sut.result = [];
            sut.sequence = RIGHT_SQL_SEQUENCE_WITH_COLUMNS_DIFFERENT_TYPES_AND_PRIMARY_KEY;
            etalon = [{
                'name': 'awesometable',
                'columns': [{
                    'name': 'PersonID',
                    'type': CONSTANTS.DB.TYPE.INT
                }, {
                    'name': 'Last Name',
                    'type': CONSTANTS.DB.TYPE.VARCHAR,
                    'isKey': true
                }]
            }];
            sut.process();
            expect(sut.result).toEqual(etalon);
        });        
        it('Parser creates a table on simple SQL sequens with columns', function() {
            sut.sequence = RIGHT_SQL_SEQUENCE_WITH_COLUMNS;
            var etalon = [{
                'name': 'awesometable',
                'columns': [{
                    'name': 'PersonID',
                    'type': CONSTANTS.DB.TYPE.INT
                }]
            }];
            sut.process();
            expect(sut.result).toEqual(etalon);
        });
        it('Parser creates a table on simple SQL sequens with columns (few columns of defferent types)', function() {
            sut.sequence = RIGHT_SQL_SEQUENCE_WITH_COLUMNS_DIFFERENT_TYPES;
            var etalon = [{
                'name': 'awesometable',
                'columns': [{
                    'name': 'PersonID',
                    'type': CONSTANTS.DB.TYPE.INT
                }, {
                    'name': 'Last Name',
                    'type': CONSTANTS.DB.TYPE.VARCHAR
                }]
            }];
            sut.process();
            expect(sut.result).toEqual(etalon);


        });

        it('Parser gives a error is decision table is ambiguous', function() {
            var ambiguousTable = [
                { 'SYMBOL': 'CREATE', 'STATE': 'INIT', 'TOSTATE': 'CREATING', 'CALLBACK': undefined },
                { 'SYMBOL': 'CREATE', 'STATE': 'INIT', 'TOSTATE': 'SOME', 'CALLBACK': undefined }

            ];

            sut.setStateTable(ambiguousTable);

            expect(function() {
                sut.process();
            }).toThrow();
        });
        it('Parser adds a column on commitColumn called', function() {
            var etalon = {
                'type': CONSTANTS.DB.TYPE.INT,
                'name': 'PersonID'

            };

            sut.buffer.push('PersonID');
            sut.buffer.push(CONSTANTS.DB.TYPE.INT);
            sut.commitColumn(sut);
            expect(sut.columns[0]).toEqual(etalon);
            expect(sut.buffer.length).toEqual(0);

        });



    });
})();