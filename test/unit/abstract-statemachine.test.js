(function () {
    'use strict';

    describe('FSM parser test', function () {


        var sut;
        var WRONG_SQL_SEQUENCE = ['SOME', 'WRONG', 'SQL'];
        var WRONG_SQL_SEMILICON_MISSING = ['CREATE', 'TABLE', 'awesometable', '(', ')'];
        var RIGHT_SQL_SEQUENCE_SHORT = ['CREATE', 'TABLE', 'awesometable', '(', ')', ';'];
//use sql parser's alphabet for testing 

 
        // Load your module.
        beforeEach(function () {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function (AbstractStateMachine, CONSTANTS) {
                            var states = [
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.CREATE, 'STATE' : CONSTANTS.STATES.INIT, 'TOSTATE': CONSTANTS.STATES.CREATING, 'CALLBACK' : undefined},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.TABLE, 'STATE' : CONSTANTS.STATES.CREATING, 'TOSTATE': CONSTANTS.STATES.TABLE, 'CALLBACK': undefined},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.WORD, 'STATE' : CONSTANTS.STATES.TABLE, 'TOSTATE': CONSTANTS.STATES.TABLESTART, 'CALLBACK': this.addToBuffer},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.LB, 'STATE' : CONSTANTS.STATES.TABLESTART, 'TOSTATE': CONSTANTS.STATES.TABLESTARTED, 'CALLBACK': undefined},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.RB, 'STATE' : CONSTANTS.STATES.TABLESTARTED, 'TOSTATE': CONSTANTS.STATES.TABLECREATED, 'CALLBACK': this.commitTable},
                {'SYMBOL': CONSTANTS.SQL_ALPHABET.SEMICOLON, 'STATE' : CONSTANTS.STATES.TABLECREATED, 'TOSTATE': CONSTANTS.STATES.INIT, 'CALLBACK': undefined}

            ];
               sut = new AbstractStateMachine(RIGHT_SQL_SEQUENCE_SHORT, states);
            });
        });

        it('FSM gives a error on wrong token sequens', function () {
            sut.sequence = WRONG_SQL_SEQUENCE;
            expect(function() {
                sut.process();    
            }).toThrow();
        });         
        it('FSM could not be instantiaeted without states or sequence', function () {

            expect(function() {
                new AbstractStateMachine()    
            }).toThrow();            
            expect(function() {
                new AbstractStateMachine({})    
            }).toThrow();            
            expect(function() {
                new AbstractStateMachine(undefined, {})    
            }).toThrow();
        });         
        it('FSM gives a error on forgotten semilicon', function () {
            sut.sequence = WRONG_SQL_SEMILICON_MISSING;
            expect(function() {
                sut.process();    
            }).toThrow();
        });         

        it('FSM gives a error is decision table is ambiguous', function () {
            var ambiguousTable = [
                {'SYMBOL': 'CREATE', 'STATE' : 'INIT', 'TOSTATE': 'CREATING', 'CALLBACK' : undefined},
                {'SYMBOL': 'CREATE', 'STATE' : 'INIT', 'TOSTATE': 'SOME', 'CALLBACK' : undefined}

            ];
            sut.stateTable = ambiguousTable;
            sut.sql= (RIGHT_SQL_SEQUENCE_SHORT);
            
            expect(function() {
                sut.process();    
            }).toThrow();
        });

     

    });
})();
