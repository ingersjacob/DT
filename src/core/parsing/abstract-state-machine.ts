import { CONSTANTS } from '../data/constants';
import * as _ from '../lib/collections';

var loopUntilMeet: any = undefined;
var nextState: any = undefined;

/**
     * An abstract state machine. Incapsulates all stuff a state machine needs :
     * state table, main cycle e.t.c.
     */

export class AbstractStateMachine {
    sequence: any;
    stateTable: any;
    initialState: any;
    currentState: any;
    nextWord: any;
    buffer: any;
    result: any;

    constructor(sequence: any, states: any) {
        if (!sequence || !states) {
            throw 'FSM cannot work without sequence or states table. sequence is ' + sequence + ', states is : ' + states;
        }

        this.sequence = sequence;
        this.stateTable = states;
        this.initialState = CONSTANTS.STATES.INIT;
        this.currentState = CONSTANTS.STATES.INIT;
        this.nextWord = false;
        this.buffer = [];
        this.result = [];
    }

    /**
     * Processing a05 code for convert symbol sequence to raw data of entities by state table
     */
    process() {
        var bySymbol = _.groupBy(this.stateTable, 'SYMBOL');
        var relevantToken: any;
        var line = 0;

        _.forEach(this.sequence, (token: any) => {

            if (token === 'NEW_LINE') {
                ++line;
                return true;
            }

            relevantToken = token;

            var bySymbolSelect = bySymbol[token];

            // incoming token could be a word that match a reserved word
            var isSymbolStateMismatch = bySymbolSelect && !_.find(bySymbolSelect, 'STATE', this.currentState) && !loopUntilMeet;

            if (!bySymbolSelect || this.nextWord || isSymbolStateMismatch) {
                //there is no such symbol in table trying *
                relevantToken = this.getWordState();
                //is it a word token, name or something~
                bySymbolSelect = bySymbol[this.getWordState()];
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
            var match: any = byState[this.currentState];

            if (!match) {
                console.log(byState);
                throw 'Incomming token "' + token + '" has no match with state ' + this.currentState + '. Line: ' + line;
            }

            if (match.length > 1) {
                throw 'Incomming token ' + token + ' and state ' + this.currentState + ' gives few alternatives! Your decision table is wrong!s' + '. Line: ' + line;
            }

            match = match[0];

            loopUntilMeet = match['SKIP-UNTILL'] ;

            if ( loopUntilMeet ) {
                console.log('From token ' + token + ' should skip untill meet : ' + loopUntilMeet);

                return true;
            }

            this.nextWord = match['NEXT-WORD'];
            this.currentState = match['TOSTATE'];
            var callback = match['CALLBACK'];

            if (callback) {
                callback(this, token);
            }
        });

        this.sainityCheck();
    }

    getWordState() {
        return CONSTANTS.SQL_ALPHABET.WORD;
    }

    /**
     * The machine must be in an init state on chicking by default.
     * Each sibling can override this method for own chevking.
     */
    sainityCheck() {
        //alert('currentState : ' + );
        if (this.currentState !== this.initialState) {
            //the machine must endup in INIT sate
            // TODO : refactor out this part to a separate comfig
            throw 'The machine is not in INIT sate';
        }
    }

    addToBuffer(thiz: any, value: any) {
        thiz.buffer.push(value);
    }

    setStateTable(table: any) {
        this.stateTable = table;

    }
}
