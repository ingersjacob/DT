(function () {
    'use strict';

    /**
     * A parser to parse an SQL statement into a tree structure.
     * Is a state machine which takes an SQL sequence as input and 
     * creates a Javascript structure as output.
     */

    angular.module('customizerApp')
        .factory('SQLParser', SQLParser);

    function SQLParser(CONSTANTS, AbstractStateMachine) {

        var SQLParser = function (sequence) {

            var states = [
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.CREATE, 'STATE' : CONSTANTS.STATES.INIT, 'TOSTATE': CONSTANTS.STATES.CREATING, 'CALLBACK' : undefined},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.TABLE, 'STATE' : CONSTANTS.STATES.CREATING, 'TOSTATE': CONSTANTS.STATES.TABLE, 'CALLBACK': undefined},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.WORD, 'STATE' : CONSTANTS.STATES.TABLE, 'TOSTATE': CONSTANTS.STATES.TABLESTART, 'CALLBACK': this.addToBuffer},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.LB, 'STATE' : CONSTANTS.STATES.TABLESTART, 'TOSTATE': CONSTANTS.STATES.TABLESTARTED, 'CALLBACK': undefined},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.RB, 'STATE' : CONSTANTS.STATES.TABLESTARTED, 'TOSTATE': CONSTANTS.STATES.TABLECREATED, 'CALLBACK': undefined},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.SEMICOLON, 'STATE' : CONSTANTS.STATES.TABLECREATED, 'TOSTATE': CONSTANTS.STATES.INIT, 'CALLBACK': this.commitTable},

                {'SYMBOL': CONSTANTS.SQL_ALPHABET.WORD, 'STATE' : CONSTANTS.STATES.TABLESTARTED, 'TOSTATE': CONSTANTS.STATES.COLUMN_START, 'CALLBACK': this.addToBuffer},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.INT, 'STATE' : CONSTANTS.STATES.COLUMN_START, 'TOSTATE': CONSTANTS.STATES.COLUMN_TYPED_INT, 'CALLBACK': this.addToBuffer},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.COMMA, 'STATE' : CONSTANTS.STATES.COLUMN_TYPED_INT, 'TOSTATE': CONSTANTS.STATES.COLUMN, 'CALLBACK': this.commitColumn},

                {'SYMBOL': CONSTANTS.SQL_ALPHABET.PRIMARY, 'STATE' : CONSTANTS.STATES.COLUMN_TYPED_INT, 'TOSTATE': CONSTANTS.STATES.PRIMARY_KEY_STARTED, 'CALLBACK': undefined},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.KEY, 'STATE' : CONSTANTS.STATES.PRIMARY_KEY_STARTED, 'TOSTATE': CONSTANTS.STATES.PRIMARY_KEY_CREATED, 'CALLBACK': this.setKey},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.PRIMARY, 'STATE' : CONSTANTS.STATES.TYPE_DEFINED, 'TOSTATE': CONSTANTS.STATES.PRIMARY_KEY_STARTED, 'CALLBACK': undefined},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.RB, 'STATE' : CONSTANTS.STATES.PRIMARY_KEY_CREATED, 'TOSTATE': CONSTANTS.STATES.TABLECREATED, 'CALLBACK': this.commitColumn},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.COMMA, 'STATE' : CONSTANTS.STATES.PRIMARY_KEY_CREATED, 'TOSTATE': CONSTANTS.STATES.COLUMN, 'CALLBACK': undefined},


                {'SYMBOL': CONSTANTS.SQL_ALPHABET.WORD, 'STATE' : CONSTANTS.STATES.COLUMN, 'TOSTATE': CONSTANTS.STATES.COLUMN_START, 'CALLBACK': this.addToBuffer},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.VARCHAR, 'STATE' : CONSTANTS.STATES.COLUMN_START, 'TOSTATE': CONSTANTS.STATES.COLUMN_TYPED_VARCHAR, 'CALLBACK': this.addToBuffer},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.LB, 'STATE' : CONSTANTS.STATES.COLUMN_TYPED_VARCHAR, 'TOSTATE': CONSTANTS.STATES.TYPE_DEFINITION_STARTED, 'CALLBACK': undefined},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.WORD, 'STATE' : CONSTANTS.STATES.TYPE_DEFINITION_STARTED, 'TOSTATE': CONSTANTS.STATES.TYPE_DEFINITION_SET, 'CALLBACK': undefined},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.RB, 'STATE' : CONSTANTS.STATES.TYPE_DEFINITION_SET, 'TOSTATE': CONSTANTS.STATES.TYPE_DEFINED, 'CALLBACK': undefined},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.RB, 'STATE' : CONSTANTS.STATES.TYPE_DEFINED, 'TOSTATE': CONSTANTS.STATES.TABLECREATED, 'CALLBACK': this.commitColumn},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.COMMA, 'STATE' : CONSTANTS.STATES.TYPE_DEFINED, 'TOSTATE': CONSTANTS.STATES.COLUMN, 'CALLBACK': this.commitColumn},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.RB, 'STATE' : CONSTANTS.STATES.COLUMN, 'TOSTATE': CONSTANTS.STATES.TABLECREATED, 'CALLBACK': this.commitColumn},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.RB, 'STATE' : CONSTANTS.STATES.COLUMN_TYPED_INT, 'TOSTATE': CONSTANTS.STATES.TABLECREATED, 'CALLBACK': this.commitColumn}

            ];

            this.isKey = false;


            AbstractStateMachine.apply(this, [sequence, states]);



            Object.defineProperties(this, {
                    'tables': {
                        enumerable: false,
                        writable: true,
                        value: []
                    }, 
                    'columns': {
                        enumerable: false,
                        writable: true,
                        value: []
                    }
                });

            this.result = [];
        };


        SQLParser.prototype = {};

        var methods = {
            commitTable: function(thiz) {
                
                var table =  {
                    'name' : thiz.buffer.pop(),
                    'columns' : thiz.columns
                };

                thiz.columns = [];

                thiz.result.push(table);
            }, 
            commitColumn: function(thiz) {
                var column =  {};  

                column.type = thiz.buffer.pop();              
                column.name = thiz.buffer.pop(); 

                if (thiz.isKey) {
                    column.isKey = true;
                    thiz.isKey = false;
                }

                thiz.columns.push(column);

            }, 
            setKey: function(thiz) {
                thiz.isKey = true;
            }
        };
        
        angular.extend(SQLParser.prototype, AbstractStateMachine.prototype, methods);




        return SQLParser;
    }

})();