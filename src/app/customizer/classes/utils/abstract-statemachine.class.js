(function() {
    'use strict';

    /**
     * An abstract state machine. Incapsulates all stuff a state machine needs : 
     * state table, main cycle e.t.c.
     */

    angular.module('customizerApp')
        .factory('AbstractStateMachine', AbstractStateMachine);

    function AbstractStateMachine(CONSTANTS) {



        var AbstractStateMachine = function(sequence, states) {

            if (!sequence || !states) {
                throw 'FSM cannot work without sequence or states table. sequence is ' + sequence + ', states is : ' + states;
            }

            Object.defineProperties(this, {
                'sequence': {
                    enumerable: true,
                    writable: true,
                    value: sequence
                },
                'stateTable': {
                    enumerable: true,
                    writable: true,
                    value: states
                },
                'initialState': {
                    enumerable: true,
                    writable: true,
                    value: CONSTANTS.STATES.INIT
                },
                'currentState': {
                    enumerable: true,
                    writable: true,
                    value: CONSTANTS.STATES.INIT
                },
                'nextWord': {
                    enumerable: true,
                    writable: true,
                    value: false
                },
                'buffer': {
                    enumerable: true,
                    writable: true,
                    value: []
                },
                'result': {
                    enumerable: true,
                    writable: true,
                    value: []
                }
            });

        };

        var loopUntilMeet = undefined;
        var nextState = undefined;

        AbstractStateMachine.prototype = {

            /**
             * Processing a05 code for convert symbol sequence to raw data of entities by state table
             */
            process: function() {
                var self = this;
                var bySymbol = _.groupBy(this.stateTable, 'SYMBOL');
                var relevantToken;
                var line = 0;


                _.forEach(this.sequence, function(token) {

                    if (token === 'NEW_LINE') {
                        ++line;
                        return true;
                    }

                    relevantToken = token;

                    var bySymbolSelect = bySymbol[token];

                    // incoming token could be a word that match a reserved word
                    var isSymbolStateMismatch = bySymbolSelect && !_.find(bySymbolSelect, 'STATE', self.currentState) && !loopUntilMeet;

                    if (!bySymbolSelect || self.nextWord || isSymbolStateMismatch) {
                        //there is no such symbol in table trying * 
                        relevantToken = self.getWordState();
                        //is it a word token, name or something~
                        bySymbolSelect = bySymbol[self.getWordState()];
                    } 

                    // go to next symbol if met
                    if (relevantToken === loopUntilMeet) {
                        loopUntilMeet = undefined;
                        return true;
                    }

                    // go to next if met but relevant token is wrong (if something go wrong)
                    if (loopUntilMeet && relevantToken !== loopUntilMeet) {
                        return true;
                    }

                    var byState = _.groupBy(bySymbolSelect, 'STATE');
                    var match = byState[self.currentState];

                    if (!match) {
                        console.log(byState);
                        throw 'Incomming token "' + token + '" has no match with state ' + self.currentState + '. Line: ' + line;
                    }

                    if (match.length > 1) {
                        throw 'Incomming token ' + token + ' and state ' + self.currentState + ' gives few alternatives! Your decision table is wrong!s' + '. Line: ' + line;
                    }

                    match = match[0];

                    loopUntilMeet = match['SKIP-UNTILL'] ;

                    if ( loopUntilMeet ) {
                        console.log('From token ' + token + ' should skip untill meet : ' + loopUntilMeet);

                        return true;
                    }


                    self.nextWord = match['NEXT-WORD'];
                    self.currentState = match['TOSTATE'];
                    var callback = match['CALLBACK'];

                    if (callback) {
                        callback(self, token);
                    }
                });
                this.sainityCheck();
            },
            getWordState: function() {
                return CONSTANTS.SQL_ALPHABET.WORD;
            },

            /**
             * The machine must be in an init state on chicking by default. 
             * Each sibling can override this method for own chevking. 
             */
            sainityCheck: function() {
                //alert('currentState : ' + );
                if (this.currentState !== this.initialState) {
                    //the machine must endup in INIT sate
                    // TODO : refactor out this part to a separate comfig
                    throw 'The machine is not in INIT sate';
                }
            },

            addToBuffer: function(thiz, value) {
                thiz.buffer.push(value);
            },

            setStateTable: function(table) {
                this.stateTable = table;

            }
        };

        return AbstractStateMachine;
    }

})();