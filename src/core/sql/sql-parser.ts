import { CONSTANTS } from '../data/constants';
import { AbstractStateMachine } from '../parsing/abstract-state-machine';

/**
     * A parser to parse an SQL statement into a tree structure.
     * Is a state machine which takes an SQL sequence as input and
     * creates a Javascript structure as output.
     */

const A = CONSTANTS.SQL_ALPHABET;
const S = CONSTANTS.STATES;

export class SQLParser extends AbstractStateMachine {
    isKey: any;
    tables: any;
    columns: any;

    constructor(sequence: any) {
        super(sequence, []);

        var states: any[] = [
            {'SYMBOL': A.CREATE, 'STATE' : S.INIT, 'TOSTATE': S.CREATING, 'CALLBACK' : undefined},
            {'SYMBOL': A.TABLE, 'STATE' : S.CREATING, 'TOSTATE': S.TABLE, 'CALLBACK': undefined},
            {'SYMBOL': A.WORD, 'STATE' : S.TABLE, 'TOSTATE': S.TABLESTART, 'CALLBACK': this.addToBuffer},
            {'SYMBOL': A.LB, 'STATE' : S.TABLESTART, 'TOSTATE': S.TABLESTARTED, 'CALLBACK': undefined},
            {'SYMBOL': A.RB, 'STATE' : S.TABLESTARTED, 'TOSTATE': S.TABLECREATED, 'CALLBACK': undefined},
            {'SYMBOL': A.SEMICOLON, 'STATE' : S.TABLECREATED, 'TOSTATE': S.INIT, 'CALLBACK': this.commitTable},

            {'SYMBOL': A.WORD, 'STATE' : S.TABLESTARTED, 'TOSTATE': S.COLUMN_START, 'CALLBACK': this.addToBuffer},
            {'SYMBOL': A.INT, 'STATE' : S.COLUMN_START, 'TOSTATE': S.COLUMN_TYPED_INT, 'CALLBACK': this.addToBuffer},
            {'SYMBOL': A.COMMA, 'STATE' : S.COLUMN_TYPED_INT, 'TOSTATE': S.COLUMN, 'CALLBACK': this.commitColumn},

            {'SYMBOL': A.PRIMARY, 'STATE' : S.COLUMN_TYPED_INT, 'TOSTATE': S.PRIMARY_KEY_STARTED, 'CALLBACK': undefined},
            {'SYMBOL': A.KEY, 'STATE' : S.PRIMARY_KEY_STARTED, 'TOSTATE': S.PRIMARY_KEY_CREATED, 'CALLBACK': this.setKey},
            {'SYMBOL': A.PRIMARY, 'STATE' : S.TYPE_DEFINED, 'TOSTATE': S.PRIMARY_KEY_STARTED, 'CALLBACK': undefined},
            {'SYMBOL': A.RB, 'STATE' : S.PRIMARY_KEY_CREATED, 'TOSTATE': S.TABLECREATED, 'CALLBACK': this.commitColumn},
            {'SYMBOL': A.COMMA, 'STATE' : S.PRIMARY_KEY_CREATED, 'TOSTATE': S.COLUMN, 'CALLBACK': undefined},

            {'SYMBOL': A.WORD, 'STATE' : S.COLUMN, 'TOSTATE': S.COLUMN_START, 'CALLBACK': this.addToBuffer},
            {'SYMBOL': A.VARCHAR, 'STATE' : S.COLUMN_START, 'TOSTATE': S.COLUMN_TYPED_VARCHAR, 'CALLBACK': this.addToBuffer},
            {'SYMBOL': A.LB, 'STATE' : S.COLUMN_TYPED_VARCHAR, 'TOSTATE': S.TYPE_DEFINITION_STARTED, 'CALLBACK': undefined},
            {'SYMBOL': A.WORD, 'STATE' : S.TYPE_DEFINITION_STARTED, 'TOSTATE': S.TYPE_DEFINITION_SET, 'CALLBACK': undefined},
            {'SYMBOL': A.RB, 'STATE' : S.TYPE_DEFINITION_SET, 'TOSTATE': S.TYPE_DEFINED, 'CALLBACK': undefined},
            {'SYMBOL': A.RB, 'STATE' : S.TYPE_DEFINED, 'TOSTATE': S.TABLECREATED, 'CALLBACK': this.commitColumn},
            {'SYMBOL': A.COMMA, 'STATE' : S.TYPE_DEFINED, 'TOSTATE': S.COLUMN, 'CALLBACK': this.commitColumn},
            {'SYMBOL': A.RB, 'STATE' : S.COLUMN, 'TOSTATE': S.TABLECREATED, 'CALLBACK': this.commitColumn},
            {'SYMBOL': A.RB, 'STATE' : S.COLUMN_TYPED_INT, 'TOSTATE': S.TABLECREATED, 'CALLBACK': this.commitColumn}

        ];

        this.isKey = false;
        this.stateTable = states;
        this.tables = [];
        this.columns = [];
        this.result = [];
    }

    commitTable(thiz: any) {

        var table: any =  {
            'name' : thiz.buffer.pop(),
            'columns' : thiz.columns
        };

        thiz.columns = [];

        thiz.result.push(table);
    }

    commitColumn(thiz: any) {
        var column: any =  {};

        column.type = thiz.buffer.pop();
        column.name = thiz.buffer.pop();

        if (thiz.isKey) {
            column.isKey = true;
            thiz.isKey = false;
        }

        thiz.columns.push(column);

    }

    setKey(thiz: any) {
        thiz.isKey = true;
    }
}
