import { CONSTANTS } from '../data/constants';
import { t } from '../i18n';
import { AbstractStateMachine } from './abstract-state-machine';

/** Data types by name, as they are written in files. */
const DATA_TYPES = (() => {
    const { INTEGER, SMALLINT, VARCHAR, CHAR, TIMESTAMP, TIME, BOOLEAN, DATE, DECIMAL, FLOAT } = CONSTANTS.A05_ALPHABET;
    const types = [INTEGER, SMALLINT, VARCHAR, CHAR, TIMESTAMP, TIME, BOOLEAN, DATE, DECIMAL, FLOAT];
    return new Map([...types.map((type) => [type.trim(), type] as const), ['TIMESTAMP', TIMESTAMP], ['INT', INTEGER]]);
})();

/**
 * Add relationships marks to result
 * @param thiz object
 * @param key
 */
const addRelationship = (thiz: any, key: any) => {
    const attribute: any = {};
    attribute.secondEntityId = thiz.buffer.pop();
    attribute.firstEntityId = thiz.buffer.pop();
    attribute.key = key;
    thiz.result.relationships.push(attribute);
};

/**
 * Add relationships with additional mark `code` to result
 * @param thiz object
 * @param key
 */
const addRelationshipExt = (thiz: any, key: any) => {
    let attribute: any = {},
        code: any;
    attribute.secondEntityId = thiz.buffer.pop();
    attribute.firstEntityId = thiz.buffer.pop();
    code = thiz.buffer.pop();
    attribute.key = key + '(' + code;
    thiz.result.relationships.push(attribute);
};

/**
 * A parser to parse an SQL statement into a tree structure.
 * Is a state machine which takes an SQL sequence as input and
 * creates a Javascript structure as output.
 */

const A = CONSTANTS.A05_ALPHABET;
const S = CONSTANTS.A05_STATES;

export class A05Parser extends AbstractStateMachine {
    syntaxElementsCount: any;
    isJoin: any;

    constructor(sequence: any) {
        super(sequence, []);

        const states: any[] = [
            //workunit
            { SYMBOL: A.WORKUNIT, STATE: S.INIT, TOSTATE: S.WORK_UNIT_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.WORK_UNIT_START, TOSTATE: S.WORK_UNIT_DEFINITION_START, CALLBACK: undefined },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.WORK_UNIT_DEFINITION_START,
                TOSTATE: S.WORK_UNIT_DEFINITION_NAME_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.WORK_UNIT_DEFINITION_NAME_START,
                TOSTATE: S.WORK_UNIT_DEFINITION_NAME_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.WORK_UNIT_DEFINITION_NAME_START,
                TOSTATE: S.WORK_UNIT_DEFINITION_NAME_END,
                CALLBACK: undefined,
            },
            { SYMBOL: A.RB, STATE: S.WORK_UNIT_DEFINITION_NAME_END, TOSTATE: S.WORK_UNIT_DEFINITION_END, CALLBACK: undefined },
            { SYMBOL: A.DOT, STATE: S.WORK_UNIT_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },
            //table
            { SYMBOL: A.TABLE, STATE: S.INIT, TOSTATE: S.TABLE_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.TABLE_START, TOSTATE: S.TABLE_DEFINITION_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.TABLE_DEFINITION_START, TOSTATE: S.TABLE_NAMESPACE_START, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TABLE_NAMESPACE_START, TOSTATE: S.TABLE_NAMESPACE_DEFINED, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.TABLE_NAMESPACE_DEFINED, TOSTATE: S.TABLE_NAMESPACE_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.TABLE_NAMESPACE_END, TOSTATE: S.TABLE_BEFORE_NAME, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.TABLE_BEFORE_NAME, TOSTATE: S.TABLE_NAME_START, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TABLE_NAME_START, TOSTATE: S.TABLE_NAME_DEFINED, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.TABLE_NAME_DEFINED, TOSTATE: S.TABLE_NAME_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.TABLE_NAME_END, TOSTATE: S.TABLE_DEFINITION_END, CALLBACK: this.commitTable },
            { SYMBOL: A.DOT, STATE: S.TABLE_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //column
            { SYMBOL: A.COLUMN, STATE: S.INIT, TOSTATE: S.COLUMN_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.COLUMN_START, TOSTATE: S.COLUMN_DEFENITION_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.COLUMN_DEFENITION_START, TOSTATE: S.COLUMN_NAMESPACE_START, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.COLUMN_NAMESPACE_START, TOSTATE: S.COLUMN_NAMESPACE_DEFINED, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.COLUMN_NAMESPACE_DEFINED, TOSTATE: S.COLUMN_NAMESPACE_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.COLUMN_NAMESPACE_END, TOSTATE: S.COLUMN_BEFORE_TABLE_NAME, CALLBACK: undefined },

            { SYMBOL: A.DOLLAR, STATE: S.COLUMN_BEFORE_TABLE_NAME, TOSTATE: S.COLUMN_TABLE_NAME_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.COLUMN_TABLE_NAME_START,
                TOSTATE: S.COLUMN_TABLE_NAME_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.DOLLAR, STATE: S.COLUMN_TABLE_NAME_DEFINED, TOSTATE: S.COLUMN_TABLE_NAME_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.COLUMN_TABLE_NAME_END, TOSTATE: S.COLUMN_BEFORE_NAME, CALLBACK: undefined },

            {
                SYMBOL: A.DOLLAR,
                STATE: S.COLUMN_BEFORE_NAME,
                TOSTATE: S.COLUMN_NAME_START,
                CALLBACK: undefined,
                'NEXT-WORD': true,
            },
            { SYMBOL: A.WORD, STATE: S.COLUMN_NAME_START, TOSTATE: S.COLUMN_NAME_DEFINED, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.COLUMN_NAME_DEFINED, TOSTATE: S.COLUMN_NAME_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.COLUMN_NAME_END, TOSTATE: S.COLUMN_PRE_INFO, CALLBACK: undefined },

            { SYMBOL: A.COLINFO, STATE: S.COLUMN_PRE_INFO, TOSTATE: S.COLUMN_INFO, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.COLUMN_INFO, TOSTATE: S.COLUMN_INFO_START, CALLBACK: undefined },

            { SYMBOL: A.DOLLAR, STATE: S.COLUMN_INFO_START, TOSTATE: S.COLUMN_INFO_TYPE_START, CALLBACK: undefined },
            {
                SYMBOL: A.INTEGER,
                STATE: S.COLUMN_INFO_TYPE_START,
                TOSTATE: S.COLUMN_INFO_TYPE_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.VARCHAR,
                STATE: S.COLUMN_INFO_TYPE_START,
                TOSTATE: S.COLUMN_INFO_TYPE_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.CHAR, STATE: S.COLUMN_INFO_TYPE_START, TOSTATE: S.COLUMN_INFO_TYPE_DEFINED, CALLBACK: this.addToBuffer },
            {
                SYMBOL: A.TIMESTAMP,
                STATE: S.COLUMN_INFO_TYPE_START,
                TOSTATE: S.COLUMN_INFO_TYPE_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.BOOLEAN,
                STATE: S.COLUMN_INFO_TYPE_START,
                TOSTATE: S.COLUMN_INFO_TYPE_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.SMALLINT,
                STATE: S.COLUMN_INFO_TYPE_START,
                TOSTATE: S.COLUMN_INFO_TYPE_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.DATE, STATE: S.COLUMN_INFO_TYPE_START, TOSTATE: S.COLUMN_INFO_TYPE_DEFINED, CALLBACK: this.addToBuffer },
            { SYMBOL: A.TIME, STATE: S.COLUMN_INFO_TYPE_START, TOSTATE: S.COLUMN_INFO_TYPE_DEFINED, CALLBACK: this.addToBuffer },
            {
                SYMBOL: A.DECIMAL,
                STATE: S.COLUMN_INFO_TYPE_START,
                TOSTATE: S.COLUMN_INFO_TYPE_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.FLOAT, STATE: S.COLUMN_INFO_TYPE_START, TOSTATE: S.COLUMN_INFO_TYPE_DEFINED, CALLBACK: this.addToBuffer },
            // the types above are spelled exactly as this app saves them; this accepts other spellings
            { SYMBOL: A.WORD, STATE: S.COLUMN_INFO_TYPE_START, TOSTATE: S.COLUMN_INFO_TYPE_DEFINED, CALLBACK: this.addType },
            { SYMBOL: A.DOLLAR, STATE: S.COLUMN_INFO_TYPE_DEFINED, TOSTATE: S.COLUMN_INFO_TYPE_END, CALLBACK: undefined },

            { SYMBOL: A.COMMA, STATE: S.COLUMN_INFO_TYPE_END, TOSTATE: S.COLUMN_INFO_PRE_LENGTH, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.COLUMN_INFO_PRE_LENGTH, TOSTATE: S.COLUMN_INFO_LENGTH_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.COLUMN_INFO_LENGTH_START,
                TOSTATE: S.COLUMN_INFO_LENGTH_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.DOLLAR, STATE: S.COLUMN_INFO_LENGTH_DEFINED, TOSTATE: S.COLUMN_INFO_LENGTH_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.COLUMN_INFO_LENGTH_END, TOSTATE: S.COLUMN_INFO_POST_LENGTH, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.COLUMN_INFO_POST_LENGTH, TOSTATE: S.COLUMN_INFO_PRE_INTEGER, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.COLUMN_INFO_PRE_INTEGER, TOSTATE: S.COLUMN_INFO_INTEGER_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.COLUMN_INFO_INTEGER_START,
                TOSTATE: S.COLUMN_INFO_INTEGER_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.DOLLAR, STATE: S.COLUMN_INFO_INTEGER_DEFINED, TOSTATE: S.COLUMN_INFO_INTEGER_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.COLUMN_INFO_INTEGER_END, TOSTATE: S.COLUMN_INFO_PRE_NOUN, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.COLUMN_INFO_PRE_NOUN, TOSTATE: S.COLUMN_INFO_NOUN_START, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.COLUMN_INFO_NOUN_START, TOSTATE: S.COLUMN_INFO_NOUN_DEFINED, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.COLUMN_INFO_NOUN_DEFINED, TOSTATE: S.COLUMN_INFO_NOUN_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.COLUMN_INFO_NOUN_END, TOSTATE: S.COLUMN_END, CALLBACK: this.commitColumn },
            { SYMBOL: A.DOT, STATE: S.COLUMN_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //exclude_column
            { SYMBOL: A.EXCLUDE_COLUMN, STATE: S.INIT, TOSTATE: S.EXCLUDE_COLUMN_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.EXCLUDE_COLUMN_START, TOSTATE: S.EXCLUDE_COLUMN_DEFINITION, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.EXCLUDE_COLUMN_DEFINITION, TOSTATE: S.EXCLUDE_COLUMN_SCHEME_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.EXCLUDE_COLUMN_SCHEME_START,
                TOSTATE: S.EXCLUDE_COLUMN_SCHEME_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.EXCLUDE_COLUMN_SCHEME_DEFINED,
                TOSTATE: S.EXCLUDE_COLUMN_SCHEME_END,
                CALLBACK: undefined,
            },
            { SYMBOL: A.COMMA, STATE: S.EXCLUDE_COLUMN_SCHEME_END, TOSTATE: S.EXCLUDE_COLUMN_PRE_TABLE, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.EXCLUDE_COLUMN_PRE_TABLE, TOSTATE: S.EXCLUDE_COLUMN_TABLE_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.EXCLUDE_COLUMN_TABLE_START,
                TOSTATE: S.EXCLUDE_COLUMN_TABLE_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.DOLLAR, STATE: S.EXCLUDE_COLUMN_TABLE_DEFINED, TOSTATE: S.EXCLUDE_COLUMN_TABLE_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.EXCLUDE_COLUMN_TABLE_END, TOSTATE: S.EXCLUDE_COLUMN_COLUMNS_START, CALLBACK: undefined },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.EXCLUDE_COLUMN_COLUMNS_START,
                TOSTATE: S.EXCLUDE_COLUMN_COLUMN_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.EXCLUDE_COLUMN_COLUMN_START,
                TOSTATE: S.EXCLUDE_COLUMN_COLUMN_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.EXCLUDE_COLUMN_COLUMN_DEFINED,
                TOSTATE: S.EXCLUDE_COLUMN_COLUMN_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RB,
                STATE: S.EXCLUDE_COLUMN_COLUMN_END,
                TOSTATE: S.EXCLUDE_COLUMN_END,
                CALLBACK: this.commitExcludeColumn,
            },
            { SYMBOL: A.DOT, STATE: S.EXCLUDE_COLUMN_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //keys
            { SYMBOL: A.KEY, STATE: S.INIT, TOSTATE: S.KEY_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.KEY_START, TOSTATE: S.KEY_DEFINITION, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.KEY_DEFINITION, TOSTATE: S.KEY_SCHEME_START, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.KEY_SCHEME_START, TOSTATE: S.KEY_SCHEME_DEFINED, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.KEY_SCHEME_DEFINED, TOSTATE: S.KEY_SCHEME_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.KEY_SCHEME_END, TOSTATE: S.KEY_PRE_TABLE, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.KEY_PRE_TABLE, TOSTATE: S.KEY_TABLE_START, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.KEY_TABLE_START, TOSTATE: S.KEY_TABLE_DEFINED, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.KEY_TABLE_DEFINED, TOSTATE: S.KEY_TABLE_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.KEY_TABLE_END, TOSTATE: S.KEY_PRE_COLUMNS, CALLBACK: undefined },
            { SYMBOL: A.LSB, STATE: S.KEY_PRE_COLUMNS, TOSTATE: S.KEY_COLUMNS_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.KEY_COLUMNS_START, TOSTATE: S.KEY_COLUMN_START, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.KEY_COLUMN_START, TOSTATE: S.KEY_COLUMN_DEFINED, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.KEY_COLUMN_DEFINED, TOSTATE: S.KEY_COLUMN_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.KEY_COLUMN_END, TOSTATE: S.KEY_COLUMNS_START, CALLBACK: undefined },
            { SYMBOL: A.RSB, STATE: S.KEY_COLUMN_END, TOSTATE: S.KEY_COLUMNS_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.KEY_COLUMNS_END, TOSTATE: S.KEY_END, CALLBACK: this.commitKey },
            { SYMBOL: A.DOT, STATE: S.KEY_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //joins and inclusions part
            { SYMBOL: A.JOIN, STATE: S.INIT, TOSTATE: S.DEPENDENCY_JOIN_START, CALLBACK: this.setJoin },
            { SYMBOL: A.INCLUDE, STATE: S.INIT, TOSTATE: S.DEPENDENCY_INCLUDE_START, CALLBACK: this.setInclusion },

            { SYMBOL: A.LB, STATE: S.DEPENDENCY_JOIN_START, TOSTATE: S.DEPENDENCY_DEFINITION_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.DEPENDENCY_INCLUDE_START, TOSTATE: S.DEPENDENCY_DEFINITION_START, CALLBACK: undefined },

            {
                SYMBOL: A.DOLLAR,
                STATE: S.DEPENDENCY_DEFINITION_START,
                TOSTATE: S.DEPENDENCY_OUT_SCHEME_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.DEPENDENCY_OUT_SCHEME_START,
                TOSTATE: S.DEPENDENCY_OUT_SCHEME_DEFINED,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DEPENDENCY_OUT_SCHEME_DEFINED,
                TOSTATE: S.DEPENDENCY_OUT_SCHEME_END,
                CALLBACK: undefined,
            },

            { SYMBOL: A.COMMA, STATE: S.DEPENDENCY_OUT_SCHEME_END, TOSTATE: S.DEPENDENCY_PRE_OUT_TABLE, CALLBACK: undefined },

            { SYMBOL: A.DOLLAR, STATE: S.DEPENDENCY_PRE_OUT_TABLE, TOSTATE: S.DEPENDENCY_OUT_TABLE_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.DEPENDENCY_OUT_TABLE_START,
                TOSTATE: S.DEPENDENCY_OUT_TABLE_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.DOLLAR, STATE: S.DEPENDENCY_OUT_TABLE_DEFINED, TOSTATE: S.DEPENDENCY_OUT_TABLE_END, CALLBACK: undefined },

            { SYMBOL: A.COMMA, STATE: S.DEPENDENCY_OUT_TABLE_END, TOSTATE: S.DEPENDENCY_PRE_OUT_COLUMNS, CALLBACK: undefined },

            { SYMBOL: A.LSB, STATE: S.DEPENDENCY_PRE_OUT_COLUMNS, TOSTATE: S.DEPENDENCY_OUT_COLUMNS_START, CALLBACK: undefined },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DEPENDENCY_OUT_COLUMNS_START,
                TOSTATE: S.DEPENDENCY_OUT_COLUMN_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.DEPENDENCY_OUT_COLUMN_START,
                TOSTATE: S.DEPENDENCY_OUT_COLUMN_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DEPENDENCY_OUT_COLUMN_DEFINED,
                TOSTATE: S.DEPENDENCY_OUT_COLUMN_END,
                CALLBACK: undefined,
            },
            { SYMBOL: A.RSB, STATE: S.DEPENDENCY_OUT_COLUMN_END, TOSTATE: S.DEPENDENCY_OUT_COLUMNS_END, CALLBACK: undefined },

            { SYMBOL: A.COMMA, STATE: S.DEPENDENCY_OUT_COLUMNS_END, TOSTATE: S.DEPENDENCY_PRE_IN_SCHEME, CALLBACK: undefined },

            { SYMBOL: A.DOLLAR, STATE: S.DEPENDENCY_PRE_IN_SCHEME, TOSTATE: S.DEPENDENCY_IN_SCHEME_START, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.DEPENDENCY_IN_SCHEME_START, TOSTATE: S.DEPENDENCY_IN_SCHEME_DEFINED, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.DEPENDENCY_IN_SCHEME_DEFINED, TOSTATE: S.DEPENDENCY_IN_SCHEME_END, CALLBACK: undefined },

            { SYMBOL: A.COMMA, STATE: S.DEPENDENCY_IN_SCHEME_END, TOSTATE: S.DEPENDENCY_PRE_IN_TABLE, CALLBACK: undefined },

            { SYMBOL: A.DOLLAR, STATE: S.DEPENDENCY_PRE_IN_TABLE, TOSTATE: S.DEPENDENCY_IN_TABLE_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.DEPENDENCY_IN_TABLE_START,
                TOSTATE: S.DEPENDENCY_IN_TABLE_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.DOLLAR, STATE: S.DEPENDENCY_IN_TABLE_DEFINED, TOSTATE: S.DEPENDENCY_IN_TABLE_END, CALLBACK: undefined },

            { SYMBOL: A.COMMA, STATE: S.DEPENDENCY_IN_TABLE_END, TOSTATE: S.DEPENDENCY_PRE_IN_COLUMNS, CALLBACK: undefined },

            { SYMBOL: A.LSB, STATE: S.DEPENDENCY_PRE_IN_COLUMNS, TOSTATE: S.DEPENDENCY_IN_COLUMNS_START, CALLBACK: undefined },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DEPENDENCY_IN_COLUMNS_START,
                TOSTATE: S.DEPENDENCY_IN_COLUMN_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.DEPENDENCY_IN_COLUMN_START,
                TOSTATE: S.DEPENDENCY_IN_COLUMN_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.DOLLAR, STATE: S.DEPENDENCY_IN_COLUMN_DEFINED, TOSTATE: S.DEPENDENCY_IN_COLUMN_END, CALLBACK: undefined },
            { SYMBOL: A.RSB, STATE: S.DEPENDENCY_IN_COLUMN_END, TOSTATE: S.DEPENDENCY_IN_COLUMNS_END, CALLBACK: undefined },

            {
                SYMBOL: A.RB,
                STATE: S.DEPENDENCY_IN_COLUMNS_END,
                TOSTATE: S.DEPENDENCY_DEFINITION_END,
                CALLBACK: this.commitDependency,
            },
            { SYMBOL: A.DOT, STATE: S.DEPENDENCY_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //description
            { SYMBOL: A.DESCRIPTION, STATE: S.INIT, TOSTATE: S.DESCRIPTION_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.DESCRIPTION_START, TOSTATE: S.DESCRIPTION_DEFINITION_START, CALLBACK: undefined },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DESCRIPTION_DEFINITION_START,
                TOSTATE: S.DESCRIPTION_DEFINITION_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.DESCRIPTION_DEFINITION_ID_START,
                TOSTATE: S.DESCRIPTION_DEFINITION_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DESCRIPTION_DEFINITION_ID_DEFINED,
                TOSTATE: S.DESCRIPTION_DEFINITION_ID_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.DESCRIPTION_DEFINITION_ID_END,
                TOSTATE: S.DESCRIPTION_DEFINITION_PRE_NAME,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DESCRIPTION_DEFINITION_PRE_NAME,
                TOSTATE: S.DESCRIPTION_DEFINITION_NAME_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.DESCRIPTION_DEFINITION_NAME_START,
                TOSTATE: S.DESCRIPTION_DEFINITION_NAME_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DESCRIPTION_DEFINITION_NAME_DEFINED,
                TOSTATE: S.DESCRIPTION_DEFINITION_NAME_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RB,
                STATE: S.DESCRIPTION_DEFINITION_NAME_END,
                TOSTATE: S.DESCRIPTION_DEFINITION_END,
                CALLBACK: this.commitDescription,
            },
            { SYMBOL: A.DOT, STATE: S.DESCRIPTION_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //category
            { SYMBOL: A.CATEGORY, STATE: S.INIT, TOSTATE: S.CATEGORY_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.CATEGORY_START, TOSTATE: S.CATEGORY_DEFINITION_START, CALLBACK: undefined },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.CATEGORY_DEFINITION_START,
                TOSTATE: S.CATEGORY_DEFINITION_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.CATEGORY_DEFINITION_ID_START,
                TOSTATE: S.CATEGORY_DEFINITION_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.CATEGORY_DEFINITION_ID_DEFINED,
                TOSTATE: S.CATEGORY_DEFINITION_ID_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.CATEGORY_DEFINITION_ID_END,
                TOSTATE: S.CATEGORY_DEFINITION_PRE_NAME,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.CATEGORY_DEFINITION_PRE_NAME,
                TOSTATE: S.CATEGORY_DEFINITION_NAME_START,
                CALLBACK: undefined,
            },

            //fixed parse 'adj' and 'name' reserved word
            {
                SYMBOL: A.ADJ,
                STATE: S.CATEGORY_DEFINITION_NAME_START,
                TOSTATE: S.CATEGORY_DEFINITION_NAME_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.NAME,
                STATE: S.CATEGORY_DEFINITION_NAME_START,
                TOSTATE: S.CATEGORY_DEFINITION_NAME_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.CATEGORY_DEFINITION_NAME_START,
                TOSTATE: S.CATEGORY_DEFINITION_NAME_DEFINED,
                CALLBACK: this.addToBuffer,
            },

            {
                SYMBOL: A.DOLLAR,
                STATE: S.CATEGORY_DEFINITION_NAME_DEFINED,
                TOSTATE: S.CATEGORY_DEFINITION_NAME_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RB,
                STATE: S.CATEGORY_DEFINITION_NAME_END,
                TOSTATE: S.CATEGORY_DEFINITION_END,
                CALLBACK: this.commitCategory,
            },
            { SYMBOL: A.DOT, STATE: S.CATEGORY_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //cterm
            { SYMBOL: A.CTERM, STATE: S.INIT, TOSTATE: S.CTERM_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.CTERM_START, TOSTATE: S.CTERM_DEFINITION_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.CTERM_DEFINITION_START, TOSTATE: S.CTERM_DEFINITION_ID_START, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.CTERM_DEFINITION_ID_START, TOSTATE: S.CTERM_DEFINITION_ID_DEF, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.CTERM_DEFINITION_ID_DEF, TOSTATE: S.CTERM_DEFINITION_ID_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.CTERM_DEFINITION_ID_END, TOSTATE: S.CTERM_DEFINITION_PRE_NAME, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.CTERM_DEFINITION_PRE_NAME, TOSTATE: S.CTERM_DEFINITION_NAME_START, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.CTERM_DEFINITION_NAME_START, TOSTATE: S.CTERM_DEFINITION_NAME_DEF, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.CTERM_DEFINITION_NAME_DEF, TOSTATE: S.CTERM_DEFINITION_NAME_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.CTERM_DEFINITION_NAME_END, TOSTATE: S.CTERM_DEFINITION_END, CALLBACK: undefined },
            { SYMBOL: A.DOT, STATE: S.CTERM_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //term
            { SYMBOL: A.TERM, STATE: S.INIT, TOSTATE: S.TERM_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.TERM_START, TOSTATE: S.TERM_DEFINITION_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.TERM_DEFINITION_START, TOSTATE: S.TERM_DEFINITION_ID_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.TERM_DEFINITION_ID_START,
                TOSTATE: S.TERM_DEFINITION_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.DOLLAR, STATE: S.TERM_DEFINITION_ID_DEFINED, TOSTATE: S.TERM_DEFINITION_ID_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.TERM_DEFINITION_ID_END, TOSTATE: S.TERM_DEFINITION_PRE_DEFINE, CALLBACK: undefined },

            {
                SYMBOL: A.APPOS,
                STATE: S.TERM_DEFINITION_PRE_DEFINE,
                TOSTATE: S.TERM_DEFINITION_COMPOUND_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.ADJ,
                STATE: S.TERM_DEFINITION_PRE_DEFINE,
                TOSTATE: S.TERM_DEFINITION_COMPOUND_START,
                CALLBACK: undefined,
            },

            {
                SYMBOL: A.LB,
                STATE: S.TERM_DEFINITION_COMPOUND_START,
                TOSTATE: S.TERM_DEFINITION_COMPOUND_FIRST_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.TERM_DEFINITION_COMPOUND_FIRST_START,
                TOSTATE: S.TERM_DEFINITION_COMPOUND_FIRST_DEF,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.TERM_DEFINITION_COMPOUND_FIRST_DEF,
                TOSTATE: S.TERM_DEFINITION_COMPOUND_FIRST_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.TERM_DEFINITION_COMPOUND_FIRST_END,
                TOSTATE: S.TERM_DEFINITION_COMPOUND_PRE_SECOND,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.TERM_DEFINITION_COMPOUND_PRE_SECOND,
                TOSTATE: S.TERM_DEFINITION_COMPOUND_SECOND_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.TERM_DEFINITION_COMPOUND_SECOND_START,
                TOSTATE: S.TERM_DEFINITION_COMPOUND_SECOND_DEF,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.TERM_DEFINITION_COMPOUND_SECOND_DEF,
                TOSTATE: S.TERM_DEFINITION_COMPOUND_SECOND_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.TERM_DEFINITION_COMPOUND_SECOND_END,
                TOSTATE: S.TERM_DEFINITION_COMPOUND_END,
                CALLBACK: undefined,
            },
            { SYMBOL: A.RB, STATE: S.TERM_DEFINITION_COMPOUND_END, TOSTATE: S.TERM_DEFINITION_END, CALLBACK: undefined },

            { SYMBOL: A.DOLLAR, STATE: S.TERM_DEFINITION_PRE_DEFINE, TOSTATE: S.TERM_DEFINITION_NAME_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.TERM_DEFINITION_NAME_START,
                TOSTATE: S.TERM_DEFINITION_NAME_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.DOLLAR, STATE: S.TERM_DEFINITION_NAME_DEFINED, TOSTATE: S.TERM_DEFINITION_END, CALLBACK: undefined },

            { SYMBOL: A.RB, STATE: S.TERM_DEFINITION_END, TOSTATE: S.TERM_END, CALLBACK: this.commitTerm },
            { SYMBOL: A.DOT, STATE: S.TERM_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //frame
            { SYMBOL: A.FRAME, STATE: S.INIT, TOSTATE: S.FRAME_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.FRAME_START, TOSTATE: S.FRAME_DEFINITION_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.FRAME_DEFINITION_START, TOSTATE: S.FRAME_DEFINITION_ID_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.FRAME_DEFINITION_ID_START,
                TOSTATE: S.FRAME_DEFINITION_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.DOLLAR, STATE: S.FRAME_DEFINITION_ID_DEFINED, TOSTATE: S.FRAME_DEFINITION_ID_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.FRAME_DEFINITION_ID_END, TOSTATE: S.FRAME_DEFINITION_CONTENT_START, CALLBACK: undefined },
            {
                SYMBOL: A.LSB,
                STATE: S.FRAME_DEFINITION_CONTENT_START,
                TOSTATE: S.FRAME_DEFINITION_TYPE_START,
                CALLBACK: undefined,
            },
            { SYMBOL: A.DOLLAR, STATE: S.FRAME_DEFINITION_TYPE_START, TOSTATE: S.FRAME_DEFINITION_TYPE, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.FRAME_DEFINITION_TYPE,
                TOSTATE: S.FRAME_DEFINITION_TYPE_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.FRAME_DEFINITION_TYPE_DEFINED,
                TOSTATE: S.FRAME_DEFINITION_TYPE_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.FRAME_DEFINITION_TYPE_END,
                TOSTATE: S.FRAME_DEFINITION_PREPOSITION_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.FRAME_DEFINITION_PREPOSITION_START,
                TOSTATE: S.FRAME_DEFINITION_PREPOSITION_END,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.FRAME_DEFINITION_PREPOSITION_END,
                TOSTATE: S.FRAME_DEFINITION_PREPOSITION_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RSB,
                STATE: S.FRAME_DEFINITION_PREPOSITION_END,
                TOSTATE: S.FRAME_DEFINITION_CONTENT_END,
                CALLBACK: undefined,
            },
            { SYMBOL: A.RB, STATE: S.FRAME_DEFINITION_CONTENT_END, TOSTATE: S.FRAME_END, CALLBACK: this.commitFrame },
            { SYMBOL: A.DOT, STATE: S.FRAME_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //syntax
            { SYMBOL: A.SYNTAX, STATE: S.INIT, TOSTATE: S.SYNTAX_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.SYNTAX_START, TOSTATE: S.SYNTAX_DEFINITION_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.SYNTAX_DEFINITION_START, TOSTATE: S.SYNTAX_DEFINITION_ID_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.SYNTAX_DEFINITION_ID_START,
                TOSTATE: S.SYNTAX_DEFINITION_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.DOLLAR, STATE: S.SYNTAX_DEFINITION_ID_DEFINED, TOSTATE: S.SYNTAX_DEFINITION_ID_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.SYNTAX_DEFINITION_ID_END, TOSTATE: S.SYNTAX_DEFINITION_PRE_CONTENT, CALLBACK: undefined },
            {
                SYMBOL: A.LSB,
                STATE: S.SYNTAX_DEFINITION_PRE_CONTENT,
                TOSTATE: S.SYNTAX_DEFINITION_CONTENT_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.SYNTAX_DEFINITION_CONTENT_START,
                TOSTATE: S.SYNTAX_DEFINITION_CONTENT_ELEMENT_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.SYNTAX_DEFINITION_CONTENT_ELEMENT_START,
                TOSTATE: S.SYNTAX_DEFINITION_CONTENT_ELEMENT_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.SYNTAX_DEFINITION_CONTENT_ELEMENT_START,
                TOSTATE: S.SYNTAX_DEFINITION_CONTENT_ELEMENT_DEFINED,
                CALLBACK: this.addSyntaxElementToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.SYNTAX_DEFINITION_CONTENT_ELEMENT_DEFINED,
                TOSTATE: S.SYNTAX_DEFINITION_CONTENT_ELEMENT_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.SYNTAX_DEFINITION_CONTENT_ELEMENT_END,
                TOSTATE: S.SYNTAX_DEFINITION_CONTENT_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RSB,
                STATE: S.SYNTAX_DEFINITION_CONTENT_ELEMENT_END,
                TOSTATE: S.SYNTAX_DEFINITION_CONTENT_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RB,
                STATE: S.SYNTAX_DEFINITION_CONTENT_END,
                TOSTATE: S.SYNTAX_DEFINITION_END,
                CALLBACK: this.commitSyntax,
            },
            { SYMBOL: A.DOT, STATE: S.SYNTAX_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //instance
            { SYMBOL: A.INSTANCE, STATE: S.INIT, TOSTATE: S.INSTANCE_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.INSTANCE_START, TOSTATE: S.INSTANCE_DEFINITION_START, CALLBACK: undefined },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.INSTANCE_DEFINITION_START,
                TOSTATE: S.INSTANCE_DEFINITION_NAME_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.INSTANCE_DEFINITION_NAME_START,
                TOSTATE: S.INSTANCE_DEFINITION_NAME_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.INSTANCE_DEFINITION_NAME_DEFINED,
                TOSTATE: S.INSTANCE_DEFINITION_NAME_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.INSTANCE_DEFINITION_NAME_END,
                TOSTATE: S.INSTANCE_DEFINITION_ID_PRE,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.INSTANCE_DEFINITION_ID_PRE,
                TOSTATE: S.INSTANCE_DEFINITION_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.INSTANCE_DEFINITION_ID_START,
                TOSTATE: S.INSTANCE_DEFINITION_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.INSTANCE_DEFINITION_ID_DEFINED,
                TOSTATE: S.INSTANCE_DEFINITION_ID_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RB,
                STATE: S.INSTANCE_DEFINITION_ID_END,
                TOSTATE: S.INSTANCE_DEFINITION_END,
                CALLBACK: this.commitInstance,
            },
            { SYMBOL: A.DOT, STATE: S.INSTANCE_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //subtype
            { SYMBOL: A.SUBTYPE, STATE: S.INIT, TOSTATE: S.SUBTYPE_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.SUBTYPE_START, TOSTATE: S.SUBTYPE_DEFINITION_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.SUBTYPE_DEFINITION_START, TOSTATE: S.SUBTYPE_DEFINITION_ID_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.SUBTYPE_DEFINITION_ID_START,
                TOSTATE: S.SUBTYPE_DEFINITION_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.SUBTYPE_DEFINITION_ID_DEFINED,
                TOSTATE: S.SUBTYPE_DEFINITION_ID_END,
                CALLBACK: undefined,
            },
            { SYMBOL: A.COMMA, STATE: S.SUBTYPE_DEFINITION_ID_END, TOSTATE: S.SUBTYPE_DEFINITION_PRE_NAME, CALLBACK: undefined },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.SUBTYPE_DEFINITION_PRE_NAME,
                TOSTATE: S.SUBTYPE_DEFINITION_NAME_START,
                CALLBACK: undefined,
            },

            //case when subtype is "name" conflict with name symbol (relationship key)
            {
                SYMBOL: A.NAME,
                STATE: S.SUBTYPE_DEFINITION_NAME_START,
                TOSTATE: S.SUBTYPE_DEFINITION_NAME_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.SUBTYPE_DEFINITION_NAME_START,
                TOSTATE: S.SUBTYPE_DEFINITION_NAME_DEFINED,
                CALLBACK: this.addToBuffer,
            },

            {
                SYMBOL: A.DOLLAR,
                STATE: S.SUBTYPE_DEFINITION_NAME_DEFINED,
                TOSTATE: S.SUBTYPE_DEFINITION_NAME_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RB,
                STATE: S.SUBTYPE_DEFINITION_NAME_END,
                TOSTATE: S.SUBTYPE_DEFINITION_END,
                CALLBACK: this.commitSubtype,
            },
            { SYMBOL: A.DOT, STATE: S.SUBTYPE_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //image
            { SYMBOL: A.IMAGE, STATE: S.INIT, TOSTATE: S.IMAGE_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.IMAGE_START, TOSTATE: S.IMAGE_DEFINITION_START, CALLBACK: undefined },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.IMAGE_DEFINITION_START,
                TOSTATE: S.IMAGE_DEFINITION_ENTITY_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.IMAGE_DEFINITION_ENTITY_ID_START,
                TOSTATE: S.IMAGE_DEFINITION_ENTITY_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.IMAGE_DEFINITION_ENTITY_ID_DEFINED,
                TOSTATE: S.IMAGE_DEFINITION_ENTITY_ID_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.IMAGE_DEFINITION_ENTITY_ID_END,
                TOSTATE: S.IMAGE_DEFINITION_PRE_TERM_ID,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.IMAGE_DEFINITION_PRE_TERM_ID,
                TOSTATE: S.IMAGE_DEFINITION_TERM_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.IMAGE_DEFINITION_TERM_ID_START,
                TOSTATE: S.IMAGE_DEFINITION_TERM_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.IMAGE_DEFINITION_TERM_ID_DEFINED,
                TOSTATE: S.IMAGE_DEFINITION_TERM_ID_END,
                CALLBACK: undefined,
            },
            { SYMBOL: A.RB, STATE: S.IMAGE_DEFINITION_TERM_ID_END, TOSTATE: S.IMAGE_DEFINITION_END, CALLBACK: this.commitImage },
            { SYMBOL: A.DOT, STATE: S.IMAGE_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //sql
            { SYMBOL: A.SQL, STATE: S.INIT, TOSTATE: S.SQL_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.SQL_START, TOSTATE: S.SQL_DEFINITION_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.SQL_DEFINITION_START, TOSTATE: S.SQL_DEFINITION_ID_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.SQL_DEFINITION_ID_START,
                TOSTATE: S.SQL_DEFINITION_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            { SYMBOL: A.DOLLAR, STATE: S.SQL_DEFINITION_ID_DEFINED, TOSTATE: S.SQL_DEFINITION_ID_END, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.SQL_DEFINITION_ID_END, TOSTATE: S.SQL_DEFINITION_PRE_SQL, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.SQL_DEFINITION_PRE_SQL, TOSTATE: S.SQL_DEFINITION_SQL_START, CALLBACK: undefined },
            {
                SYMBOL: A.WORD,
                STATE: S.SQL_DEFINITION_SQL_START,
                TOSTATE: S.SQL_DEFINITION_SQL_DEFINED,
                CALLBACK: this.addToBuffer,
                'LOOP-UNTIL': A.DOLLAR,
            },
            { SYMBOL: A.DOLLAR, STATE: S.SQL_DEFINITION_SQL_DEFINED, TOSTATE: S.SQL_DEFINITION_SQL_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.SQL_DEFINITION_SQL_END, TOSTATE: S.SQL_DEFINITION_END, CALLBACK: this.commitSql },
            { SYMBOL: A.DOT, STATE: S.SQL_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //parts
            { SYMBOL: A.HAS_PARTS, STATE: S.INIT, TOSTATE: S.HAS_PARTS_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.HAS_PARTS_START, TOSTATE: S.HAS_PARTS_DEFINITION_START, CALLBACK: undefined },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.HAS_PARTS_DEFINITION_START,
                TOSTATE: S.HAS_PARTS_DEFINITION_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.HAS_PARTS_DEFINITION_ID_START,
                TOSTATE: S.HAS_PARTS_DEFINITION_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.HAS_PARTS_DEFINITION_ID_DEFINED,
                TOSTATE: S.HAS_PARTS_DEFINITION_ID_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.HAS_PARTS_DEFINITION_ID_END,
                TOSTATE: S.HAS_PARTS_DEFINITION_PRE_CONSTITUENTS,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.LSB,
                STATE: S.HAS_PARTS_DEFINITION_PRE_CONSTITUENTS,
                TOSTATE: S.HAS_PARTS_DEFINITION_CONSTITUENTS_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.HAS_PARTS_DEFINITION_CONSTITUENTS_START,
                TOSTATE: S.HAS_PARTS_DEFINITION_CONSTITUENT_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.HAS_PARTS_DEFINITION_CONSTITUENT_START,
                TOSTATE: S.HAS_PARTS_DEFINITION_CONSTITUENT_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.HAS_PARTS_DEFINITION_CONSTITUENT_DEFINED,
                TOSTATE: S.HAS_PARTS_DEFINITION_CONSTITUENT_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.HAS_PARTS_DEFINITION_CONSTITUENT_END,
                TOSTATE: S.HAS_PARTS_DEFINITION_CONSTITUENTS_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RSB,
                STATE: S.HAS_PARTS_DEFINITION_CONSTITUENT_END,
                TOSTATE: S.HAS_PARTS_DEFINITION_CONSTITUENTS_END,
                CALLBACK: this.commitConstituents,
            },
            {
                SYMBOL: A.RB,
                STATE: S.HAS_PARTS_DEFINITION_CONSTITUENTS_END,
                TOSTATE: S.HAS_PARTS_DEFINITION_END,
                CALLBACK: undefined,
            },
            { SYMBOL: A.DOT, STATE: S.HAS_PARTS_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //disjoint
            { SYMBOL: A.DISJOINT, STATE: S.INIT, TOSTATE: S.DISJOINT_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.DISJOINT_START, TOSTATE: S.DISJOINT_DEFINITION_START, CALLBACK: undefined },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DISJOINT_DEFINITION_START,
                TOSTATE: S.DISJOINT_DEFINITION_ENTITY_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.DISJOINT_DEFINITION_ENTITY_ID_START,
                TOSTATE: S.DISJOINT_DEFINITION_ENTITY_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DISJOINT_DEFINITION_ENTITY_ID_DEFINED,
                TOSTATE: S.DISJOINT_DEFINITION_ENTITY_ID_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.DISJOINT_DEFINITION_ENTITY_ID_END,
                TOSTATE: S.DISJOINT_DEFINITION_PRE_TERM_ID,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DISJOINT_DEFINITION_PRE_TERM_ID,
                TOSTATE: S.DISJOINT_DEFINITION_ENTITY2_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.DISJOINT_DEFINITION_ENTITY2_ID_START,
                TOSTATE: S.DISJOINT_DEFINITION_ENTITY2_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DISJOINT_DEFINITION_ENTITY2_ID_DEFINED,
                TOSTATE: S.DISJOINT_DEFINITION_ENTITY2_ID_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RB,
                STATE: S.DISJOINT_DEFINITION_ENTITY2_ID_END,
                TOSTATE: S.DISJOINT_DEFINITION_END,
                CALLBACK: this.commitDisjoint,
            },
            { SYMBOL: A.DOT, STATE: S.DISJOINT_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //subtypes_intersect
            { SYMBOL: A.SUBTYPES_INTERSECT, STATE: S.INIT, TOSTATE: S.SUBTYPES_INTERSECT_START, CALLBACK: undefined },
            {
                SYMBOL: A.LB,
                STATE: S.SUBTYPES_INTERSECT_START,
                TOSTATE: S.SUBTYPES_INTERSECT_DEFINITION_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.SUBTYPES_INTERSECT_DEFINITION_START,
                TOSTATE: S.SUBTYPES_INTERSECT_DEFINITION_ENTITY_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.SUBTYPES_INTERSECT_DEFINITION_ENTITY_ID_START,
                TOSTATE: S.SUBTYPES_INTERSECT_DEFINITION_ENTITY_ID_DEFINED,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.SUBTYPES_INTERSECT_DEFINITION_ENTITY_ID_DEFINED,
                TOSTATE: S.SUBTYPES_INTERSECT_DEFINITION_ENTITY_ID_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RB,
                STATE: S.SUBTYPES_INTERSECT_DEFINITION_ENTITY_ID_END,
                TOSTATE: S.SUBTYPES_INTERSECT_DEFINITION_END,
                CALLBACK: undefined,
            },
            { SYMBOL: A.DOT, STATE: S.SUBTYPES_INTERSECT_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //unit of measure
            { SYMBOL: A.UNIT_OF_MEASURE, STATE: S.INIT, TOSTATE: S.UNIT_OF_MEASURE_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.UNIT_OF_MEASURE_START, TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_START, CALLBACK: undefined },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.UNIT_OF_MEASURE_DEFINITION_START,
                TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.UNIT_OF_MEASURE_DEFINITION_ID_START,
                TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_ID_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.UNIT_OF_MEASURE_DEFINITION_ID_DEFINED,
                TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_ID_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.UNIT_OF_MEASURE_DEFINITION_ID_END,
                TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_PRE_NAME,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.UNIT_OF_MEASURE_DEFINITION_PRE_NAME,
                TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_NAME_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.UNIT_OF_MEASURE_DEFINITION_NAME_START,
                TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_NAME_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.UNIT_OF_MEASURE_DEFINITION_NAME_DEFINED,
                TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_NAME_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.UNIT_OF_MEASURE_DEFINITION_NAME_END,
                TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_SCALE_FACTOR_START,
                CALLBACK: undefined,
            },
            // the scale factor may also be written between dollar signs
            {
                SYMBOL: A.DOLLAR,
                STATE: S.UNIT_OF_MEASURE_DEFINITION_SCALE_FACTOR_START,
                TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_PRE_SCALE_FACTOR,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.UNIT_OF_MEASURE_DEFINITION_PRE_SCALE_FACTOR,
                TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_SCALE_FACTOR_DEFINED,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.UNIT_OF_MEASURE_DEFINITION_SCALE_FACTOR_DEFINED,
                TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_SCALE_FACTOR_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.UNIT_OF_MEASURE_DEFINITION_SCALE_FACTOR_START,
                TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_SCALE_FACTOR_END,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.RB,
                STATE: S.UNIT_OF_MEASURE_DEFINITION_SCALE_FACTOR_END,
                TOSTATE: S.UNIT_OF_MEASURE_DEFINITION_END,
                CALLBACK: this.commitUnitOfMeasure,
            },
            { SYMBOL: A.DOT, STATE: S.UNIT_OF_MEASURE_DEFINITION_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //dictionary_extensions
            { SYMBOL: A.DICTIONARY_EXTENSIONS, STATE: S.INIT, TOSTATE: S.DICTIONARY_EXTENSIONS_START, CALLBACK: undefined },
            {
                SYMBOL: A.LB,
                STATE: S.DICTIONARY_EXTENSIONS_START,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_START,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_DEPENDENT_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_DEPENDENT_ID_START,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_DEPENDENT_ID_DEF,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_DEPENDENT_ID_DEF,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_DEPENDENT_ID_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_DEPENDENT_ID_END,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_PRE_ID,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_PRE_ID,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_ID_START,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_ID_DEF,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_ID_DEF,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_ID_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_ID_END,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_PRE_TERM_ID,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.LSB,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_PRE_TERM_ID,
                TOSTATE: S.DICTIONARY_EXTENSIONS_TERM_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DICTIONARY_EXTENSIONS_TERM_ID_START,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_TERM_ID_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_TERM_ID_START,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_TERM_ID_DEF,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_TERM_ID_DEF,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_TERM_ID_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RSB,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_TERM_ID_END,
                TOSTATE: S.DICTIONARY_EXTENSIONS_TERM_ID_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.COMMA,
                STATE: S.DICTIONARY_EXTENSIONS_TERM_ID_END,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_PRE_TYPE,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.LSB,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_PRE_TYPE,
                TOSTATE: S.DICTIONARY_EXTENSIONS_TYPE_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DICTIONARY_EXTENSIONS_TYPE_START,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_TYPE_START,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.WORD,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_TYPE_START,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_TYPE_DEF,
                CALLBACK: this.addToBuffer,
            },
            {
                SYMBOL: A.DOLLAR,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_TYPE_DEF,
                TOSTATE: S.DICTIONARY_EXTENSIONS_TYPE_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RSB,
                STATE: S.DICTIONARY_EXTENSIONS_TYPE_END,
                TOSTATE: S.DICTIONARY_EXTENSIONS_DEF_END,
                CALLBACK: undefined,
            },
            {
                SYMBOL: A.RB,
                STATE: S.DICTIONARY_EXTENSIONS_DEF_END,
                TOSTATE: S.DICTIONARY_EXTENSIONS_END,
                CALLBACK: this.commitDictionaryExtension,
            },
            { SYMBOL: A.DOT, STATE: S.DICTIONARY_EXTENSIONS_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //attribute
            { SYMBOL: A.ATTRIBUTE, STATE: S.INIT, TOSTATE: S.ATTRIBUTE_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.ATTRIBUTE_START, TOSTATE: S.ATTRIBUTE_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.ATTRIBUTE_DEF, TOSTATE: S.ATTRIBUTE_DEF_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.COMMA, STATE: S.ATTRIBUTE_DEF_END, TOSTATE: S.ATTRIBUTE_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.ATTRIBUTE_REL_F_START, TOSTATE: S.ATTRIBUTE_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.ATTRIBUTE_REL_F_DEF, TOSTATE: S.ATTRIBUTE_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.ATTRIBUTE_REL_F_END, TOSTATE: S.ATTRIBUTE_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.ATTRIBUTE_REL_S_PRE, TOSTATE: S.ATTRIBUTE_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.ATTRIBUTE_REL_S_START, TOSTATE: S.ATTRIBUTE_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.ATTRIBUTE_REL_S_DEF, TOSTATE: S.ATTRIBUTE_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.ATTRIBUTE_REL_S_END, TOSTATE: S.ATTRIBUTE_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.ATTRIBUTE_REL_S_DEF, TOSTATE: S.ATTRIBUTE_END, CALLBACK: this.commitAttribute },
            { SYMBOL: A.DOT, STATE: S.ATTRIBUTE_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //possesses
            { SYMBOL: A.POSSESSES, STATE: S.INIT, TOSTATE: S.POSSESSES_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.POSSESSES_START, TOSTATE: S.POSSESSES_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.POSSESSES_REL_F_START, TOSTATE: S.POSSESSES_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.POSSESSES_REL_F_DEF, TOSTATE: S.POSSESSES_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.POSSESSES_REL_F_END, TOSTATE: S.POSSESSES_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.POSSESSES_REL_S_PRE, TOSTATE: S.POSSESSES_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.POSSESSES_REL_S_START, TOSTATE: S.POSSESSES_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.POSSESSES_REL_S_DEF, TOSTATE: S.POSSESSES_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.POSSESSES_REL_S_END, TOSTATE: S.POSSESSES_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.POSSESSES_END, TOSTATE: S.POSSESSES_REL_S_POST, CALLBACK: this.commitPossesses },
            { SYMBOL: A.DOT, STATE: S.POSSESSES_REL_S_POST, TOSTATE: S.INIT, CALLBACK: undefined },

            //lp
            { SYMBOL: A.LP, STATE: S.INIT, TOSTATE: S.LP_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.LP_START, TOSTATE: S.LP_START_CODE_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.LP_START_CODE_DEF, TOSTATE: S.LP_REL_F_PRE, CALLBACK: this.addToBuffer },
            { SYMBOL: A.COMMA, STATE: S.LP_REL_F_PRE, TOSTATE: S.LP_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.LP_REL_F_START, TOSTATE: S.LP_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.LP_REL_F_DEF, TOSTATE: S.LP_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.LP_REL_F_END, TOSTATE: S.LP_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.LP_REL_S_PRE, TOSTATE: S.LP_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.LP_REL_S_START, TOSTATE: S.LP_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.LP_REL_S_DEF, TOSTATE: S.LP_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.LP_REL_S_END, TOSTATE: S.LP_REL_S_POST, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.LP_REL_S_POST, TOSTATE: S.LP_END, CALLBACK: this.commitLp },
            { SYMBOL: A.DOT, STATE: S.LP_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //ls
            { SYMBOL: A.LS, STATE: S.INIT, TOSTATE: S.LS_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.LS_START, TOSTATE: S.LS_START_CODE_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.LS_START_CODE_DEF, TOSTATE: S.LS_REL_F_PRE, CALLBACK: this.addToBuffer },
            { SYMBOL: A.COMMA, STATE: S.LS_REL_F_PRE, TOSTATE: S.LS_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.LS_REL_F_START, TOSTATE: S.LS_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.LS_REL_F_DEF, TOSTATE: S.LS_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.LS_REL_F_END, TOSTATE: S.LS_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.LS_REL_S_PRE, TOSTATE: S.LS_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.LS_REL_S_START, TOSTATE: S.LS_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.LS_REL_S_DEF, TOSTATE: S.LS_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.LS_REL_S_END, TOSTATE: S.LS_REL_S_POST, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.LS_REL_S_POST, TOSTATE: S.LS_END, CALLBACK: this.commitLs },
            { SYMBOL: A.DOT, STATE: S.LS_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //lg
            { SYMBOL: A.LG, STATE: S.INIT, TOSTATE: S.LG_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.LG_START, TOSTATE: S.LG_START_CODE_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.LG_START_CODE_DEF, TOSTATE: S.LG_REL_F_PRE, CALLBACK: this.addToBuffer },
            { SYMBOL: A.COMMA, STATE: S.LG_REL_F_PRE, TOSTATE: S.LG_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.LG_REL_F_START, TOSTATE: S.LG_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.LG_REL_F_DEF, TOSTATE: S.LG_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.LG_REL_F_END, TOSTATE: S.LG_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.LG_REL_S_PRE, TOSTATE: S.LG_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.LG_REL_S_START, TOSTATE: S.LG_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.LG_REL_S_DEF, TOSTATE: S.LG_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.LG_REL_S_END, TOSTATE: S.LG_REL_S_POST, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.LG_REL_S_POST, TOSTATE: S.LG_END, CALLBACK: this.commitLg },
            { SYMBOL: A.DOT, STATE: S.LG_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //lv
            { SYMBOL: A.LV, STATE: S.INIT, TOSTATE: S.LV_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.LV_START, TOSTATE: S.LV_START_CODE_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.LV_START_CODE_DEF, TOSTATE: S.LV_REL_F_PRE, CALLBACK: this.addToBuffer },
            { SYMBOL: A.COMMA, STATE: S.LV_REL_F_PRE, TOSTATE: S.LV_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.LV_REL_F_START, TOSTATE: S.LV_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.LV_REL_F_DEF, TOSTATE: S.LV_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.LV_REL_F_END, TOSTATE: S.LV_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.LV_REL_S_PRE, TOSTATE: S.LV_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.LV_REL_S_START, TOSTATE: S.LV_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.LV_REL_S_DEF, TOSTATE: S.LV_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.LV_REL_S_END, TOSTATE: S.LV_REL_S_POST, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.LV_REL_S_POST, TOSTATE: S.LV_END, CALLBACK: this.commitLv },
            { SYMBOL: A.DOT, STATE: S.LV_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //measured_by
            { SYMBOL: A.MEASURED_BY, STATE: S.INIT, TOSTATE: S.MEASURED_BY_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.MEASURED_BY_START, TOSTATE: S.MEASURED_BY_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.MEASURED_BY_REL_F_START, TOSTATE: S.MEASURED_BY_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.MEASURED_BY_REL_F_DEF, TOSTATE: S.MEASURED_BY_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.MEASURED_BY_REL_F_END, TOSTATE: S.MEASURED_BY_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.MEASURED_BY_REL_S_PRE, TOSTATE: S.MEASURED_BY_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.MEASURED_BY_REL_S_START, TOSTATE: S.MEASURED_BY_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.MEASURED_BY_REL_S_DEF, TOSTATE: S.MEASURED_BY_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.MEASURED_BY_REL_S_END, TOSTATE: S.MEASURED_BY_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.MEASURED_BY_END, TOSTATE: S.MEASURED_BY_REL_S_POST, CALLBACK: this.commitMeasuredBy },
            { SYMBOL: A.DOT, STATE: S.MEASURED_BY_REL_S_POST, TOSTATE: S.INIT, CALLBACK: undefined },

            //counted_by
            { SYMBOL: A.COUNTED_BY, STATE: S.INIT, TOSTATE: S.COUNTED_BY_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.COUNTED_BY_START, TOSTATE: S.COUNTED_BY_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.COUNTED_BY_REL_F_START, TOSTATE: S.COUNTED_BY_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.COUNTED_BY_REL_F_DEF, TOSTATE: S.COUNTED_BY_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.COUNTED_BY_REL_F_END, TOSTATE: S.COUNTED_BY_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.COUNTED_BY_REL_S_PRE, TOSTATE: S.COUNTED_BY_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.COUNTED_BY_REL_S_START, TOSTATE: S.COUNTED_BY_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.COUNTED_BY_REL_S_DEF, TOSTATE: S.COUNTED_BY_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.COUNTED_BY_REL_S_END, TOSTATE: S.COUNTED_BY_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.COUNTED_BY_END, TOSTATE: S.COUNTED_BY_REL_S_POST, CALLBACK: this.commitCountedBy },
            { SYMBOL: A.DOT, STATE: S.COUNTED_BY_REL_S_POST, TOSTATE: S.INIT, CALLBACK: undefined },

            //tp
            { SYMBOL: A.TP, STATE: S.INIT, TOSTATE: S.TP_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.TP_START, TOSTATE: S.TP_START_CODE_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TP_START_CODE_DEF, TOSTATE: S.TP_REL_F_PRE, CALLBACK: this.addToBuffer },
            { SYMBOL: A.COMMA, STATE: S.TP_REL_F_PRE, TOSTATE: S.TP_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.TP_REL_F_START, TOSTATE: S.TP_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TP_REL_F_DEF, TOSTATE: S.TP_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.TP_REL_F_END, TOSTATE: S.TP_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.TP_REL_S_PRE, TOSTATE: S.TP_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.TP_REL_S_START, TOSTATE: S.TP_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TP_REL_S_DEF, TOSTATE: S.TP_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.TP_REL_S_END, TOSTATE: S.TP_REL_S_POST, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.TP_REL_S_POST, TOSTATE: S.TP_END, CALLBACK: this.commitTp },
            { SYMBOL: A.DOT, STATE: S.TP_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //ts
            { SYMBOL: A.TS, STATE: S.INIT, TOSTATE: S.TS_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.TS_START, TOSTATE: S.TS_START_CODE_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TS_START_CODE_DEF, TOSTATE: S.TS_REL_F_PRE, CALLBACK: this.addToBuffer },
            { SYMBOL: A.COMMA, STATE: S.TS_REL_F_PRE, TOSTATE: S.TS_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.TS_REL_F_START, TOSTATE: S.TS_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TS_REL_F_DEF, TOSTATE: S.TS_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.TS_REL_F_END, TOSTATE: S.TS_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.TS_REL_S_PRE, TOSTATE: S.TS_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.TS_REL_S_START, TOSTATE: S.TS_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TS_REL_S_DEF, TOSTATE: S.TS_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.TS_REL_S_END, TOSTATE: S.TS_REL_S_POST, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.TS_REL_S_POST, TOSTATE: S.TS_END, CALLBACK: this.commitTs },
            { SYMBOL: A.DOT, STATE: S.TS_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //tg
            { SYMBOL: A.TG, STATE: S.INIT, TOSTATE: S.TG_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.TG_START, TOSTATE: S.TG_START_CODE_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TG_START_CODE_DEF, TOSTATE: S.TG_REL_F_PRE, CALLBACK: this.addToBuffer },
            { SYMBOL: A.COMMA, STATE: S.TG_REL_F_PRE, TOSTATE: S.TG_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.TG_REL_F_START, TOSTATE: S.TG_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TG_REL_F_DEF, TOSTATE: S.TG_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.TG_REL_F_END, TOSTATE: S.TG_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.TG_REL_S_PRE, TOSTATE: S.TG_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.TG_REL_S_START, TOSTATE: S.TG_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TG_REL_S_DEF, TOSTATE: S.TG_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.TG_REL_S_END, TOSTATE: S.TG_REL_S_POST, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.TG_REL_S_POST, TOSTATE: S.TG_END, CALLBACK: this.commitTg },
            { SYMBOL: A.DOT, STATE: S.TG_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //td
            { SYMBOL: A.TD, STATE: S.INIT, TOSTATE: S.TD_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.TD_START, TOSTATE: S.TD_START_CODE_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TD_START_CODE_DEF, TOSTATE: S.TD_REL_F_PRE, CALLBACK: this.addToBuffer },
            { SYMBOL: A.COMMA, STATE: S.TD_REL_F_PRE, TOSTATE: S.TD_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.TD_REL_F_START, TOSTATE: S.TD_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TD_REL_F_DEF, TOSTATE: S.TD_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.TD_REL_F_END, TOSTATE: S.TD_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.TD_REL_S_PRE, TOSTATE: S.TD_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.TD_REL_S_START, TOSTATE: S.TD_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.TD_REL_S_DEF, TOSTATE: S.TD_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.TD_REL_S_END, TOSTATE: S.TD_REL_S_POST, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.TD_REL_S_POST, TOSTATE: S.TD_END, CALLBACK: this.commitTd },
            { SYMBOL: A.DOT, STATE: S.TD_END, TOSTATE: S.INIT, CALLBACK: undefined },

            //nom
            { SYMBOL: A.NOM, STATE: S.INIT, TOSTATE: S.NOM_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.NOM_START, TOSTATE: S.NOM_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.NOM_REL_F_START, TOSTATE: S.NOM_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.NOM_REL_F_DEF, TOSTATE: S.NOM_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.NOM_REL_F_END, TOSTATE: S.NOM_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.NOM_REL_S_PRE, TOSTATE: S.NOM_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.NOM_REL_S_START, TOSTATE: S.NOM_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.NOM_REL_S_DEF, TOSTATE: S.NOM_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.NOM_REL_S_END, TOSTATE: S.NOM_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.NOM_END, TOSTATE: S.NOM_REL_S_POST, CALLBACK: this.commitNom },
            { SYMBOL: A.DOT, STATE: S.NOM_REL_S_POST, TOSTATE: S.INIT, CALLBACK: undefined },

            //cause
            { SYMBOL: A.CAUSE, STATE: S.INIT, TOSTATE: S.CAUSE_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.CAUSE_START, TOSTATE: S.CAUSE_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.CAUSE_REL_F_START, TOSTATE: S.CAUSE_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.CAUSE_REL_F_DEF, TOSTATE: S.CAUSE_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.CAUSE_REL_F_END, TOSTATE: S.CAUSE_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.CAUSE_REL_S_PRE, TOSTATE: S.CAUSE_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.CAUSE_REL_S_START, TOSTATE: S.CAUSE_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.CAUSE_REL_S_DEF, TOSTATE: S.CAUSE_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.CAUSE_REL_S_END, TOSTATE: S.CAUSE_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.CAUSE_END, TOSTATE: S.CAUSE_REL_S_POST, CALLBACK: this.commitCause },
            { SYMBOL: A.DOT, STATE: S.CAUSE_REL_S_POST, TOSTATE: S.INIT, CALLBACK: undefined },

            //modal
            { SYMBOL: A.MODAL, STATE: S.INIT, TOSTATE: S.MODAL_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.MODAL_START, TOSTATE: S.MODAL_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.MODAL_REL_F_START, TOSTATE: S.MODAL_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.MODAL_REL_F_DEF, TOSTATE: S.MODAL_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.MODAL_REL_F_END, TOSTATE: S.MODAL_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.MODAL_REL_S_PRE, TOSTATE: S.MODAL_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.MODAL_REL_S_START, TOSTATE: S.MODAL_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.MODAL_REL_S_DEF, TOSTATE: S.MODAL_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.MODAL_REL_S_END, TOSTATE: S.MODAL_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.MODAL_END, TOSTATE: S.MODAL_REL_S_POST, CALLBACK: this.commitModal },
            { SYMBOL: A.DOT, STATE: S.MODAL_REL_S_POST, TOSTATE: S.INIT, CALLBACK: undefined },

            //acc
            { SYMBOL: A.ACC, STATE: S.INIT, TOSTATE: S.ACC_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.ACC_START, TOSTATE: S.ACC_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.ACC_REL_F_START, TOSTATE: S.ACC_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.ACC_REL_F_DEF, TOSTATE: S.ACC_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.ACC_REL_F_END, TOSTATE: S.ACC_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.ACC_REL_S_PRE, TOSTATE: S.ACC_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.ACC_REL_S_START, TOSTATE: S.ACC_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.ACC_REL_S_DEF, TOSTATE: S.ACC_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.ACC_REL_S_END, TOSTATE: S.ACC_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.ACC_END, TOSTATE: S.ACC_REL_S_POST, CALLBACK: this.commitAcc },
            { SYMBOL: A.DOT, STATE: S.ACC_REL_S_POST, TOSTATE: S.INIT, CALLBACK: undefined },

            //dat
            { SYMBOL: A.DAT, STATE: S.INIT, TOSTATE: S.DAT_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.DAT_START, TOSTATE: S.DAT_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.DAT_REL_F_START, TOSTATE: S.DAT_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.DAT_REL_F_DEF, TOSTATE: S.DAT_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.DAT_REL_F_END, TOSTATE: S.DAT_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.DAT_REL_S_PRE, TOSTATE: S.DAT_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.DAT_REL_S_START, TOSTATE: S.DAT_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.DAT_REL_S_DEF, TOSTATE: S.DAT_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.DAT_REL_S_END, TOSTATE: S.DAT_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.DAT_END, TOSTATE: S.DAT_REL_S_POST, CALLBACK: this.commitDat },
            { SYMBOL: A.DOT, STATE: S.DAT_REL_S_POST, TOSTATE: S.INIT, CALLBACK: undefined },

            //comp
            { SYMBOL: A.COMP, STATE: S.INIT, TOSTATE: S.COMP_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.COMP_START, TOSTATE: S.COMP_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.COMP_REL_F_START, TOSTATE: S.COMP_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.COMP_REL_F_DEF, TOSTATE: S.COMP_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.COMP_REL_F_END, TOSTATE: S.COMP_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.COMP_REL_S_PRE, TOSTATE: S.COMP_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.COMP_REL_S_START, TOSTATE: S.COMP_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.COMP_REL_S_DEF, TOSTATE: S.COMP_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.COMP_REL_S_END, TOSTATE: S.COMP_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.COMP_END, TOSTATE: S.COMP_REL_S_POST, CALLBACK: this.commitComp },
            { SYMBOL: A.DOT, STATE: S.COMP_REL_S_POST, TOSTATE: S.INIT, CALLBACK: undefined },

            //associate
            { SYMBOL: A.ASSOCIATE, STATE: S.INIT, TOSTATE: S.ASSOCIATE_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.ASSOCIATE_START, TOSTATE: S.ASSOCIATE_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.ASSOCIATE_REL_F_START, TOSTATE: S.ASSOCIATE_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.ASSOCIATE_REL_F_DEF, TOSTATE: S.ASSOCIATE_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.ASSOCIATE_REL_F_END, TOSTATE: S.ASSOCIATE_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.ASSOCIATE_REL_S_PRE, TOSTATE: S.ASSOCIATE_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.ASSOCIATE_REL_S_START, TOSTATE: S.ASSOCIATE_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.ASSOCIATE_REL_S_DEF, TOSTATE: S.ASSOCIATE_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.ASSOCIATE_REL_S_END, TOSTATE: S.ASSOCIATE_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.ASSOCIATE_END, TOSTATE: S.ASSOCIATE_REL_S_POST, CALLBACK: this.commitAssociate },
            { SYMBOL: A.DOT, STATE: S.ASSOCIATE_REL_S_POST, TOSTATE: S.INIT, CALLBACK: undefined },

            //refer
            { SYMBOL: A.REFER, STATE: S.INIT, TOSTATE: S.REFER_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.REFER_START, TOSTATE: S.REFER_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.REFER_REL_F_START, TOSTATE: S.REFER_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.REFER_REL_F_DEF, TOSTATE: S.REFER_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.REFER_REL_F_END, TOSTATE: S.REFER_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.REFER_REL_S_PRE, TOSTATE: S.REFER_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.REFER_REL_S_START, TOSTATE: S.REFER_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.REFER_REL_S_DEF, TOSTATE: S.REFER_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.REFER_REL_S_END, TOSTATE: S.REFER_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.REFER_END, TOSTATE: S.REFER_REL_S_POST, CALLBACK: this.commitRefer },
            { SYMBOL: A.DOT, STATE: S.REFER_REL_S_POST, TOSTATE: S.INIT, CALLBACK: undefined },

            //identify
            { SYMBOL: A.IDENTIFY, STATE: S.INIT, TOSTATE: S.IDENTIFY_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.IDENTIFY_START, TOSTATE: S.IDENTIFY_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.IDENTIFY_REL_F_START, TOSTATE: S.IDENTIFY_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.IDENTIFY_REL_F_DEF, TOSTATE: S.IDENTIFY_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.IDENTIFY_REL_F_END, TOSTATE: S.IDENTIFY_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.IDENTIFY_REL_S_PRE, TOSTATE: S.IDENTIFY_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.IDENTIFY_REL_S_START, TOSTATE: S.IDENTIFY_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.IDENTIFY_REL_S_DEF, TOSTATE: S.IDENTIFY_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.IDENTIFY_REL_S_END, TOSTATE: S.IDENTIFY_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.IDENTIFY_END, TOSTATE: S.IDENTIFY_REL_S_POST, CALLBACK: this.commitIdentify },
            { SYMBOL: A.DOT, STATE: S.IDENTIFY_REL_S_POST, TOSTATE: S.INIT, CALLBACK: undefined },

            //name
            { SYMBOL: A.NAME, STATE: S.INIT, TOSTATE: S.NAME_START, CALLBACK: undefined },
            { SYMBOL: A.LB, STATE: S.NAME_START, TOSTATE: S.NAME_REL_F_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.NAME_REL_F_START, TOSTATE: S.NAME_REL_F_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.NAME_REL_F_DEF, TOSTATE: S.NAME_REL_F_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.NAME_REL_F_END, TOSTATE: S.NAME_REL_S_PRE, CALLBACK: undefined },
            { SYMBOL: A.COMMA, STATE: S.NAME_REL_S_PRE, TOSTATE: S.NAME_REL_S_START, CALLBACK: undefined },
            { SYMBOL: A.DOLLAR, STATE: S.NAME_REL_S_START, TOSTATE: S.NAME_REL_S_DEF, CALLBACK: undefined },
            { SYMBOL: A.WORD, STATE: S.NAME_REL_S_DEF, TOSTATE: S.NAME_REL_S_END, CALLBACK: this.addToBuffer },
            { SYMBOL: A.DOLLAR, STATE: S.NAME_REL_S_END, TOSTATE: S.NAME_END, CALLBACK: undefined },
            { SYMBOL: A.RB, STATE: S.NAME_END, TOSTATE: S.NAME_REL_S_POST, CALLBACK: this.commitName },
            { SYMBOL: A.DOT, STATE: S.NAME_REL_S_POST, TOSTATE: S.INIT, CALLBACK: undefined },

            //db skip
            { SYMBOL: A.DB, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },

            //version skip
            { SYMBOL: A.VERSION, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },

            //schema skip
            { SYMBOL: A.SCHEMA, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },

            //job_step
            { SYMBOL: A.JOB_STEP, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },

            //create skip
            { SYMBOL: A.CREATE, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },

            //abstract
            { SYMBOL: A.ABSTRACT, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },

            //dev_level skip
            { SYMBOL: A.DEV_LEVEL, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },
            //counted_by skip
            //{ 'SYMBOL': A.COUNTED_BY, 'STATE': S.INIT, 'TOSTATE': S.INIT, 'CALLBACK': undefined, 'SKIP-UNTILL': '.' },

            //database skip
            { SYMBOL: A.DATABASE, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },
            //position skip
            { SYMBOL: A.POSITION, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },
            //entity_coru skip
            { SYMBOL: A.ENTITY_CORU, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },
            //tposition skip
            { SYMBOL: A.TPOSITION, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },
            //connector skip
            { SYMBOL: A.CONNECTOR, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },
            //style skip
            { SYMBOL: A.STYLE, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },
            //style skip
            { SYMBOL: A.CLUSTER, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },
            //ecl skip
            { SYMBOL: A.ECL, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },
            //nextentity skip
            { SYMBOL: A.NEXT_ENTITY, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },
            //next_term skip
            { SYMBOL: A.NEXT_TERM, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },
            //reusetermnumber skip
            { SYMBOL: A.REUSE_TERM_NUMBER, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },

            //reuseentitynumber skip
            { SYMBOL: A.REUSE_ENTITY_NUMBER, STATE: S.INIT, TOSTATE: S.INIT, CALLBACK: undefined, 'SKIP-UNTILL': '.' },
        ];

        this.stateTable = states;
        this.result = {
            tables: [],
            columns: [],
            keys: [],
            excludeColumns: [],
            joins: [],
            inclusions: [],
            entities: [],
            terms: [],
            categories: [],
            subtypes: [],
            instances: [],
            sqls: [],
            constituents: [],
            syntaxes: [],
            images: [],
            disjoints: [],
            unitsOfMeasure: [],
            dictionaryExtensions: [],
            facts: [],
            relationships: [],
        };

        this.initialState = S.INIT;
        this.currentState = S.INIT;
        this.syntaxElementsCount = 0;

        this.isJoin = undefined;
    }

    /**
     * Commit table marks
     * @param thiz
     */
    commitTable(thiz: any) {
        const table: any = {
            name: thiz.buffer.pop(),
            creator: thiz.buffer.pop(),
        };

        thiz.result.tables.push(table);
    }

    getWordState() {
        return A.WORD;
    }

    /**
     * Commit column marks
     * @param thiz
     */
    /** Data types without the spaces that fill them up to eight characters, or in small letters. */
    addType(thiz: any, token: any) {
        const type = DATA_TYPES.get(token.trim().toUpperCase());
        if (!type) {
            throw t('OPEN_UNKNOWN_TYPE', { type: token.trim(), line: thiz.line + 1 });
        }
        thiz.addToBuffer(thiz, type);
    }

    commitColumn(thiz: any) {
        const column: any = {};

        column.national = thiz.buffer.pop();
        column.caseConversion = thiz.buffer.pop();
        column.length = thiz.buffer.pop();

        column.type = thiz.buffer.pop();
        column.name = thiz.buffer.pop();
        column.table = thiz.buffer.pop();
        column.creator = thiz.buffer.pop();

        // if (thiz.isKey) {
        //     column.isKey = true;
        //     thiz.isKey = false;
        // }

        thiz.result.columns.push(column);
    }

    /**
     * Commit exclude columns marks
     * @param thiz
     */
    commitExcludeColumn(thiz: any) {
        const ec: any = {};
        ec.name = thiz.buffer.pop();
        ec.table = thiz.buffer.pop();
        ec.creator = thiz.buffer.pop();
        thiz.result.excludeColumns.push(ec);
    }

    /**
     * Commit key marks
     * @param thiz
     */
    commitKey(thiz: any) {
        const key: any = {
            columns: [],
        };

        while (thiz.buffer.length > 2) {
            key.columns.push(thiz.buffer.pop());
        }
        key.table = thiz.buffer.pop();
        key.creator = thiz.buffer.pop();

        thiz.result.keys.push(key);
    }

    commitTerm(thiz: any) {
        const term: any = {};

        term.name = thiz.buffer.pop();
        term.id = thiz.buffer.pop();

        thiz.result.terms.push(term);
    }

    commitSubtype(thiz: any) {
        const subtype: any = {};

        subtype.type = thiz.buffer.pop();
        subtype.entityId = thiz.buffer.pop();

        thiz.result.subtypes.push(subtype);
    }

    commitInstance(thiz: any) {
        const instance: any = {};

        instance.entityId = thiz.buffer.pop();
        instance.type = thiz.buffer.pop();

        thiz.result.instances.push(instance);
    }

    commitSql(thiz: any) {
        const sql: any = {};
        sql.sql = thiz.buffer.pop();
        sql.entityId = thiz.buffer.pop();

        thiz.result.sqls.push(sql);
    }

    commitConstituents(thiz: any) {
        const constituent: any = {};
        constituent.entityId = thiz.buffer.shift();
        constituent.constituents = thiz.buffer;

        thiz.buffer = [];

        thiz.result.constituents.push(constituent);
    }

    commitImage(thiz: any) {
        const image: any = {};

        image.termId = thiz.buffer.pop();
        image.entityId = thiz.buffer.pop();

        thiz.result.images.push(image);
    }

    commitDisjoint(thiz: any) {
        const disjpint: any = {};

        disjpint.secondEntityId = thiz.buffer.pop();
        disjpint.firstEntityId = thiz.buffer.pop();

        thiz.result.disjoints.push(disjpint);
    }

    commitCategory(thiz: any) {
        const category: any = {};

        category.type = thiz.buffer.pop();
        category.termId = thiz.buffer.pop();

        thiz.result.categories.push(category);
    }

    commitFrame(thiz: any) {
        const frame: any = {};

        frame.prepositions = [thiz.buffer.pop(), thiz.buffer.pop(), thiz.buffer.pop(), thiz.buffer.pop()].reverse();
        frame.prepositionType = thiz.buffer.pop();
        frame.entityId = thiz.buffer.pop();

        thiz.result.facts.push(frame);
    }

    commitSyntax(thiz: any) {
        const syntax: any = {};
        const elements: any[] = [];

        for (; thiz.syntaxElementsCount > 0; thiz.syntaxElementsCount--) {
            elements[thiz.syntaxElementsCount - 1] = thiz.buffer.pop();
        }

        syntax.termId = thiz.buffer.pop();
        syntax.content = elements;

        thiz.result.syntaxes.push(syntax);
    }

    commitDescription(thiz: any) {
        const entity: any = {};

        entity.name = thiz.buffer.pop();
        entity.id = thiz.buffer.pop();

        thiz.result.entities.push(entity);
    }

    commitDependency(thiz: any) {
        const dependency: any = {};

        dependency.fromColumn = thiz.buffer.pop();
        dependency.fromTable = thiz.buffer.pop();

        dependency.toColumn = thiz.buffer.pop();
        dependency.toTable = thiz.buffer.pop();

        if (thiz.isJoin) {
            thiz.result.joins.push(dependency);
        } else {
            thiz.result.inclusions.push(dependency);
        }
    }

    commitUnitOfMeasure(thiz: any) {
        const uom: any = {};
        uom.uom = {};

        uom.uom.scaleFactor = thiz.buffer.pop();
        uom.uom.name = thiz.buffer.pop();
        uom.entityId = thiz.buffer.pop();

        thiz.result.unitsOfMeasure.push(uom);
    }

    commitDictionaryExtension(thiz: any) {
        const de: any = {};
        de.type = thiz.buffer.pop();
        de.firstTermId = thiz.buffer.pop();
        de.termId = thiz.buffer.pop();
        de.dependentTermId = thiz.buffer.pop();
        thiz.result.dictionaryExtensions.push(de);
    }

    commitAttribute(thiz: any) {
        addRelationship(thiz, 'attribute');
        // the preposition was read before the two entities
        thiz.result.relationships.at(-1).prepositionCode = thiz.buffer.pop();
    }

    commitPossesses(thiz: any) {
        addRelationship(thiz, 'possesses');
    }

    commitLp(thiz: any) {
        addRelationshipExt(thiz, 'lp');
    }

    commitLs(thiz: any) {
        addRelationshipExt(thiz, 'ls');
    }

    commitLg(thiz: any) {
        addRelationshipExt(thiz, 'lg');
    }

    commitLv(thiz: any) {
        addRelationshipExt(thiz, 'lv');
    }

    commitMeasuredBy(thiz: any) {
        addRelationship(thiz, 'measured_by');
    }

    commitCountedBy(thiz: any) {
        addRelationship(thiz, 'counted_by');
    }

    commitTp(thiz: any) {
        addRelationshipExt(thiz, 'tp');
    }

    commitTs(thiz: any) {
        addRelationshipExt(thiz, 'ts');
    }

    commitTg(thiz: any) {
        addRelationshipExt(thiz, 'tg');
    }

    commitTd(thiz: any) {
        addRelationshipExt(thiz, 'td');
    }

    commitNom(thiz: any) {
        addRelationship(thiz, 'nom');
    }

    commitCause(thiz: any) {
        addRelationship(thiz, 'cause');
    }

    commitModal(thiz: any) {
        addRelationship(thiz, 'modal');
    }

    commitAcc(thiz: any) {
        addRelationship(thiz, 'acc');
    }

    commitDat(thiz: any) {
        addRelationship(thiz, 'dat');
    }

    commitComp(thiz: any) {
        addRelationship(thiz, 'comp');
    }

    commitAssociate(thiz: any) {
        addRelationship(thiz, 'associate');
    }

    commitRefer(thiz: any) {
        addRelationship(thiz, 'refer');
    }

    commitIdentify(thiz: any) {
        addRelationship(thiz, 'identify');
    }

    commitName(thiz: any) {
        addRelationship(thiz, 'name');
    }

    setJoin(thiz: any) {
        thiz.isJoin = true;
    }

    setInclusion(thiz: any) {
        thiz.isJoin = false;
    }

    addSyntaxElementToBuffer(thiz: any, value: any) {
        thiz.syntaxElementsCount++;
        thiz.addToBuffer(thiz, value);
    }
}
