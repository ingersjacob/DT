import { CONSTANTS } from '../data/constants';
import * as _ from '../lib/collections';
import { copy } from '../lib/objects';

let variablesCounter: any = undefined;
let freeColumnVariables: any = undefined;
let freeExpressionVariables: any = undefined;
let freeVariablesNumber: any = undefined;
let columnNumbersOffset: any = undefined;
let isNoColumnExpression: any = undefined;
let corelationPartsNumber: any = undefined;
let globalVariable: any = undefined;
const EXPRESSION_REGEX_STRING = '(?:\\(([^)]*)\\)|(\\w*|\\w*\\.\\w*))';
const EXPRESSION_WITH_CALC_REGEX_STRING =
    EXPRESSION_REGEX_STRING.substring(0, EXPRESSION_REGEX_STRING.length - 1) + '(\\s*[\\*\\+-:]\\s*\\d+)?)';
const NOT_BETWEEN_QUOTES_LEFT_PART_STRING = '(?!^(?:"|\')[^\'"]*)\\s*(';
const NOT_BETWEEN_QUOTES_LEFT_PART_STRING_OBLIGATORY_SPACE = '(?!\\B(?:"|\')[^\'"]*)\\s+(';
const NOT_BETWEEN_QUOTES_RIGHT_PART_STRING = ')(?![^\'"]*(?:"|\')$)';
const CORRELATION_REGEX_STRING = "(?!^'[^']*)(?:([_a-zA-Z]\\w*)\\.{1}(?:\"([^\"]*)\"|(\\w*))|^\\s*(\\*))(?![^']*'$)";
const ALL_WORD_STRING = '[^\\w]?\\b(ALL)';
const DISTINCT_WORD_STRING = '[^\\w]?\\b(DISTINCT)';
const OPERATORS_STRING = '\\s*[+\\-\\*\\/=<>&\\^\\!]\\s*';
const CHAR_FUNCTION_REGEX = RegExp('char\\(([^,)]*)(?:,\\s?(\\w*))?\\)', 'gi');
const CORRELATION_REGEX = RegExp(CORRELATION_REGEX_STRING, 'g');
const MATCH_BETWEEN_QUOTES_REGEX = RegExp('(["\'])(\\\\?.)*?\\1', 'g');
const COLUMN_FUNCTIONS_NOT_INSIDE_QUOTES_STRING =
    NOT_BETWEEN_QUOTES_LEFT_PART_STRING +
    '?:(?:\\s|\\b)(' +
    CONSTANTS.COLUMN_FUNCTIONS.join(')(?:\\s|\\b)|(?:\\s|\\b)(') +
    ')' +
    NOT_BETWEEN_QUOTES_RIGHT_PART_STRING;
const COLUMN_FUNCTIONS_NOT_INSIDE_FUNCTION_STRING =
    NOT_BETWEEN_QUOTES_LEFT_PART_STRING +
    '?:[^\\w]*' +
    CONSTANTS.COLUMN_FUNCTIONS.join('\\(|[^\\w]*') +
    NOT_BETWEEN_QUOTES_RIGHT_PART_STRING;
const ALL_WORD_NOT_INSIDE_FUNCTION_STRING =
    NOT_BETWEEN_QUOTES_LEFT_PART_STRING + '?:' + ALL_WORD_STRING + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING;
const DISTINCT_WORD_NOT_INSIDE_FUNCTION_STRING =
    NOT_BETWEEN_QUOTES_LEFT_PART_STRING + '?:' + DISTINCT_WORD_STRING + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING;
const OPERATORS_NOT_INSIDE_FUNCTION_STRING =
    NOT_BETWEEN_QUOTES_LEFT_PART_STRING + OPERATORS_STRING + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING;
const NOT_LIKE_REGEX = new RegExp(EXPRESSION_REGEX_STRING + "\\s*(not)?\\s+like\\s+'([^']*)'", 'gi');
const NOT_IN_REGEX = new RegExp(EXPRESSION_WITH_CALC_REGEX_STRING + "\\s+(not)?\\s*in\\s+'([^'])'\\s+and\\s+'([^'])'", 'gi');
const NOT_IN_ARRAY_NUMBER_REGEX = new RegExp(
    EXPRESSION_WITH_CALC_REGEX_STRING + '\\s*(not)?\\s+in\\s+\\(?(\\d+)\\s*((?:,\\s*\\d+(\\.\\d+)?\\s*)*)\\)?',
    'gi',
);
const NOT_IN_ARRAY_STRING_REGEX = new RegExp(EXPRESSION_WITH_CALC_REGEX_STRING + "\\s*(not)?\\s+in\\s+\\(?\('.*')\\)?", 'gi');
const NOT_EXISTS_SUBQUERY_REGEX = new RegExp('\\s*(not)?\\s+exists\\s*\\(\\s*(select.*from.*)\\s*\\)', 'gi');
const COLUMN_FUNCTIONS_NOT_INSIDE_FUNCTION_REGEX = new RegExp(COLUMN_FUNCTIONS_NOT_INSIDE_FUNCTION_STRING, 'gi');
const ALL_WORD_NOT_INSIDE_FUNCTION_REGEX = new RegExp(ALL_WORD_NOT_INSIDE_FUNCTION_STRING, 'gi');
const DISTINCT_WORD_NOT_INSIDE_FUNCTION_REGEX = new RegExp(DISTINCT_WORD_NOT_INSIDE_FUNCTION_STRING, 'gi');

/**
 * Get expression part from sql string
 * @param sql
 * @returns {string}
 */
function fetchExpressionPart(sql: any) {
    const sqlLowerCase = sql.toLowerCase();
    const selectEndsAt = sqlLowerCase.indexOf('select') + 6;

    if (selectEndsAt < 6) {
        throw 'No select statement presented';
    }

    const fromStartsAt = sqlLowerCase.indexOf('from');

    if (fromStartsAt < 0) {
        throw 'No from statement presented';
    }

    const exp = sql.substring(selectEndsAt, fromStartsAt);

    if (exp.match(/^\s+\*\s*/g)) {
        throw 'The select statement can return only a single column or single expression';
    }

    return exp;
}

/**
 * Get correlation part from sql string
 * @param sql
 * @returns {string}
 */
function fetchCorrelationPart(sql: any) {
    const sqlLowerCase = sql.toLowerCase();

    const fromStartsAt = sqlLowerCase.indexOf('from') + 4;

    if (fromStartsAt < 4) {
        throw 'No from statement presented';
    }

    let whereStartsAt = sqlLowerCase.indexOf('where');

    if (whereStartsAt < 0) {
        whereStartsAt = sqlLowerCase.length;
    }

    return sql.substring(fromStartsAt, whereStartsAt);
}

/**
 * Get search part from sql string
 * @param sql
 * @returns {*}
 */
function fetchSearchConditionPart(sql: any) {
    const sqlLowerCase = sql.toLowerCase();

    const whereStartsAt = sqlLowerCase.indexOf('where') + 5;

    if (whereStartsAt < 5) {
        return null;
    }

    return sql.substring(whereStartsAt);
}

/**
 * Processing columns from expression part string
 * @param expressionPart
 * @returns {{map: {}, count: number, correlationNameCounter: {}}}
 */
function fetchColumns(expressionPart: any) {
    if (expressionPart.match(/^[^(]*[^'],[^'][^)]*/g)) {
        throw 'The select statement can return only a single column or single expression';
    }

    const columns: any = {};
    let columnsNumber = 0;
    const correlationNameCounter: any = {};
    let match: any;

    while ((match = CORRELATION_REGEX.exec(expressionPart)) != null) {
        const correlation = match[0];

        if (columns[correlation]) {
            continue;
        }
        let correlationName = match[1];
        let column = match[2] || match[3];

        const correlationNameKey = correlationName ? correlationName.toUpperCase() : '';
        correlationNameCounter[correlationNameKey] = (correlationNameCounter[correlationNameKey] || 0) + 1;

        const variable = nextVariable();

        // case for func 'COUNT(*)'
        if (correlation === '*') {
            correlationName = column = '*';
        }

        columns[correlation] = {
            key: correlationNameKey,
            variable: variable,
            correlation: correlation,
            correlationName: correlationName,
            column: column,
        };

        columnsNumber++;
    }
    return { map: columns, count: columnsNumber, correlationNameCounter: correlationNameCounter };
}

/**
 * Processing correlations from correlation part string
 * @param correlationPart
 * @returns {{}}
 */
function fetchCorrelations(correlationPart: any) {
    const correlationStructure: any = {};
    const result = correlationPart.match(/\w*\.{1}\w*\s*\w*/g);

    if (!result) {
        throw 'There must be at least one db-name.table-name correlation name after FROM clause.';
    }

    for (let i = 0; i < result.length; i++) {
        const correlation = result[i];
        let parts = correlation.split(' ');
        const correlationName = parts[1];
        const correlationNameKey = correlationName.toUpperCase();

        if (correlationStructure[correlationNameKey]) {
            throw 'A correlation name can only point to one table.';
        }

        parts = parts[0].split('.');

        const database = parts[0];
        const table = parts[1];

        correlationStructure[correlationNameKey] = {
            key: correlationNameKey,
            correlationName: correlationName,
            database: database,
            table: table,
        };
    }
    return correlationStructure;
}

/**
 * Creating correlation table
 * @param correlationStructure
 * @param expressionPart
 * @param columns
 * @param correlationNameCounter
 * @returns {{}}
 */
function createPrologCorrelationTable(correlationStructure: any, expressionPart: any, columns: any, correlationNameCounter: any) {
    const trimmedExpression = expressionPart.trim();
    const correlationsTable: any = {};
    let correlationIndex = 0;

    _.forEach(correlationStructure, (correlationEntry: any) => {
        // special case for COUNT(*)
        const isSpecialCaseForCount = correlationIndex === 0 && trimmedExpression === '*';
        // get all correlations from columns by name
        const correlationByCorrelationName = _.filter(columns, (correlation: any) => {
            return correlation.key === correlationEntry.key || (correlation.correlationName === '*' && isSpecialCaseForCount);
        });

        const key = correlationEntry.database + ':' + correlationEntry.table;

        corelationPartsNumber++;

        // if no correlations then set simple prolog
        if (!correlationByCorrelationName.length) {
            correlationsTable[key] = {
                prolog: 'relation($' + correlationEntry.database + '$,$' + correlationEntry.table + '$,[',
            };
            isNoColumnExpression = true;
        }
        // TODO comment what and why
        else if (
            correlationByCorrelationName.length === 1 &&
            correlationNameCounter[correlationEntry.key] === 1 &&
            trimmedExpression !== correlationByCorrelationName[0].correlation
        ) {
            var correlationObject = correlationByCorrelationName[0];
            correlationsTable[key] = {
                prolog:
                    'relation($' +
                    correlationEntry.database +
                    '$,$' +
                    correlationEntry.table +
                    '$,[$' +
                    correlationObject.column +
                    '$ = ' +
                    correlationObject.variable,
            };
        }
        // TODO comment what and why
        else if (correlationByCorrelationName.length === 1 && trimmedExpression === correlationByCorrelationName[0].correlation) {
            var correlationObject = correlationByCorrelationName[0];
            columnNumbersOffset = -1;
            correlationsTable[key] = {
                variable: correlationObject.variable,
                attachVariable: false, // mark it to add variable name later on
                // prolog: (correlationObject.variable +',relation($' + correlationEntry.database + '$,$' + correlationEntry.table + '$,[$' + correlationObject.column + '$=' + correlationObject.variable)
                prolog:
                    'relation($' +
                    correlationEntry.database +
                    '$,$' +
                    correlationEntry.table +
                    '$,[$' +
                    correlationObject.column +
                    '$ = ' +
                    correlationObject.variable,
            };
        } else if (correlationByCorrelationName.length >= 2) {
            let prolog = 'relation($' + correlationEntry.database + '$,$' + correlationEntry.table + '$,[$';

            _.forEach(correlationByCorrelationName, (correlationObject: any) => {
                prolog += correlationObject.column + '$ = ' + correlationObject.variable + ',$';
            });

            correlationsTable[key] = { prolog: prolog.substring(0, prolog.length - 2) };
        }

        correlationIndex++;
    });

    isNoColumnExpression = corelationPartsNumber > 1 ? false : isNoColumnExpression;

    return correlationsTable;
}

function isNoFunctionsNoOperators(expressionPart: any) {
    const joinedFunctionsKeys = CONSTANTS.FUNCTIONS.concat(CONSTANTS.COLUMN_FUNCTIONS);
    const counter =
        countFunctionsOccurrence(expressionPart, joinedFunctionsKeys) + countOperatorsOccurrence(expressionPart, ['\\*', '\\+']);
    return !counter;
}

function isNoLabeledDurations(expressionPart: any) {
    const funcs = CONSTANTS.LABELED_DURATIONS.join('|');
    const funcRegex = new RegExp(
        NOT_BETWEEN_QUOTES_LEFT_PART_STRING_OBLIGATORY_SPACE + funcs + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING,
        'gi',
    );
    const match = expressionPart.match(funcRegex);
    return !match;
}

function countFunctionsOccurrence(expression: any, functions: any) {
    const funcs = functions.join('\\(|');
    const funcRegex = new RegExp(NOT_BETWEEN_QUOTES_LEFT_PART_STRING + funcs + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING, 'gi');
    const match = expression.match(funcRegex);
    return match ? match.length : 0;
}

function countOperatorsOccurrence(expression: any, operators: any) {
    const ops = operators.join('|');
    const funcRegex = new RegExp(NOT_BETWEEN_QUOTES_LEFT_PART_STRING + ops + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING, 'gi');
    const match = expression.match(funcRegex);
    return match ? match.length : 0;
}

function functionsToLowerCase(expression: any) {
    const funcs = CONSTANTS.FUNCTIONS.join('\\(|');
    const funcRegex = new RegExp(NOT_BETWEEN_QUOTES_LEFT_PART_STRING + funcs + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING, 'gi');
    expression = expression.replace(funcRegex, function f(x: any) {
        return x.toLowerCase();
    });
    return expression;
}

/**
 * Handle label register as 'YEAR', 'MONTH', etc.
 * @param expression
 * @returns {*}
 */
function convertLabeledDurations(expression: any) {
    console.log('convertLabeledDurations');
    console.log(expression);
    const durations = CONSTANTS.LABELED_DURATIONS.join('|');

    const regexDurationAsLabel = new RegExp('([^()+\\-\\/\\*\\s]+)\\s+(' + durations + ')', 'gi');
    expression = expression.replace(regexDurationAsLabel, function f(match: any, group1: any, group2: any) {
        return group2.toLowerCase() + '(' + normalizeOperators(group1) + ')';
    });

    const regexDurationAsFunc = new RegExp('(\\(([^()]+)\\))?\\s*(' + durations + ')\\s*(\\(([^()]+)\\))?', 'gi');
    expression = expression.replace(
        regexDurationAsFunc,
        function f(match: any, group1: any, group2: any, group3: any, group4: any, group5: any) {
            if (group2) {
                return group3.toLowerCase() + '(' + normalizeOperators(group2) + ')';
            }
            return ' ' + group3.toLowerCase() + '(' + normalizeOperators(group5) + ')';
        },
    );
    console.log(expression);
    return expression;
}

/**
 * Handle special registers as 'user', 'current date', etc.
 * @param expression
 * @returns {*}
 */
function convertSpecialRegisters(expression: any) {
    const processor = (match: any, group: any) => {
        return "'" + group.toLowerCase() + "'";
    };

    const userRegex = new RegExp(
        NOT_BETWEEN_QUOTES_LEFT_PART_STRING + '?:[\\s\\(](user)[\\s\\)]' + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING,
        'gi',
    );
    const currentDateRegex = new RegExp(
        NOT_BETWEEN_QUOTES_LEFT_PART_STRING + 'current date' + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING,
        'gi',
    );
    const currentTimeRegex = new RegExp(
        NOT_BETWEEN_QUOTES_LEFT_PART_STRING + '?:[\\s\\(](current time)[\\s\\)]?' + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING,
        'gi',
    );
    const currentTimeStampRegex = new RegExp(
        NOT_BETWEEN_QUOTES_LEFT_PART_STRING + '?:[\\s\\(](current timestamp)[\\s\\)]?' + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING,
        'gi',
    );

    expression = expression.replace(userRegex, function f(match: any, group: any) {
        return group.toLowerCase();
    });
    expression = expression.replace(currentDateRegex, processor);
    expression = expression.replace(currentTimeStampRegex, processor);
    expression = expression.replace(currentTimeRegex, processor);
    expression = normalizeOperators(expression);
    return expression;
}

/**
 * Generated name variables in a05 style
 * @returns {string}
 */
function nextVariable() {
    ++variablesCounter;
    const hex = variablesCounter.toString(16);
    return '_' + Array(5 - hex.length).join('0') + hex;
}

/**
 * Get column variable if exist or create new one
 * @param correlation
 * @param columns
 * @returns {*}
 */
function getVariable(correlation: any, columns: any) {
    if (columns[correlation]) {
        return columns[correlation].variable;
    }

    if (freeColumnVariables[correlation]) {
        return freeColumnVariables[correlation].variable;
    }

    ++variablesCounter;
    const hex = variablesCounter.toString(16);
    const ret = '_' + Array(5 - hex.length).join('0') + hex;

    // in case when expression definition is not related to columns
    // in(_0010,[3,4,5]) & _0010 = 16*23
    if (!correlation) {
        freeExpressionVariables.push(ret);
        return ret;
    }

    const parts = correlation.split('.');
    const correlationNameKey = parts[0].toUpperCase();

    freeColumnVariables[correlation] = {
        key: correlationNameKey,
        variable: ret,
        correlation: correlation,
        correlationName: parts[0],
        column: parts[1],
    };

    return ret;
}

/**
 * Convert search condition to a05 code
 * @param searchCondition
 * @param columns
 * @param correlationStructure
 * @returns {string|undefined}
 */
function convertSearchCondition(searchCondition: any, columns: any, correlationStructure: any) {
    if (!searchCondition) {
        return;
    }

    // getting keys of columns
    const aliases = _.uniq(_.pluck(correlationStructure, 'correlationName'));
    const notDefinedColumnsKeys = searchCondition.match(new RegExp('((?:' + aliases.join('|') + ')\\.\\w*)', 'gi'));
    const definedColumnKeys = _.map(_.keys(columns), (key: any) => {
        return key === '*' ? '\\*' : key;
    });
    const columnKeys = _.union(definedColumnKeys, notDefinedColumnsKeys);

    let paranthes = 1;

    // searchCondition start with "not"
    searchCondition = searchCondition.replace(/^\s*(not)\s*/gi, '^ ');

    // not x1.column = 200 replace with ^
    searchCondition = searchCondition.replace(/\s*(not)\s*(\w*|\w*\.\w*)(\s*[=]\s*((\d+)|(\'\w*\')))/gi, function f() {
        return '(^ ' + arguments[2] + arguments[3];
    });

    // replace "is null" to " = null"
    searchCondition = searchCondition.replace(/\s+is\s+null\s*/gi, ' = null ');
    // replace "is not null" to " ^= null"
    searchCondition = searchCondition.replace(/\s+is\s+not\s+null\s*/gi, ' ^= null ');
    // replace "table.column (not) like 'some value' " to "(^)like('somevalue',ari_string($string$))"
    searchCondition = searchCondition.replace(
        NOT_LIKE_REGEX,
        function f(match: any, uncaptured: any, expression: any, not: any, string: any) {
            not = not ? ' ^ ' : ' ';
            return not + 'like(' + expression + ',ari_string($' + string + '$))';
        },
    );

    // replace "(not) in value1 and value2" to "(^) in('_00000',[ari_string($value1$),ari_string($value2$)]) & _00000"
    searchCondition = searchCondition.replace(
        NOT_IN_REGEX,
        function f(match: any, uncaptured: any, expression: any, not: any, complexExpression: any, string1: any, string2: any) {
            not = not ? ' ^ ' : ' ';
            const identification = complexExpression ? getVariable(null, columns) : expression;
            const definition = complexExpression ? identification + ' = ' + expression + complexExpression : expression;
            return (
                not + 'in(' + identification + ',[ari_string($' + string1 + '$),ari_string($' + string2 + '$)]) & ' + definition
            );
        },
    );

    // replace "(not) in number1, number2, ..." to "(^)in(_0000, [number1,number2,number3])"
    searchCondition = searchCondition.replace(
        NOT_IN_ARRAY_NUMBER_REGEX,
        function f(
            match: any,
            uncaptured: any,
            expression: any,
            complexExpression: any,
            not: any,
            firstNumber: any,
            otherNumbers: any,
        ) {
            not = not ? ' ^ ' : ' ';
            const identification = complexExpression ? getVariable(null, columns) : expression;
            const definition = complexExpression ? identification + ' = ' + expression + complexExpression : expression;
            otherNumbers = otherNumbers ? otherNumbers.replace(/\s/g, '') : '';
            return not + 'in(' + identification + ',[' + firstNumber + '' + otherNumbers + ']) & ' + definition;
        },
    );

    // replace "(not) in (string1, string1, ...)" to "(^)in(_0000, [ari_string($string1$),ari_string($string2$),ari_string($string3$)])"
    searchCondition = searchCondition.replace(
        NOT_IN_ARRAY_STRING_REGEX,
        function f(match: any, uncaptured: any, expression: any, complexExpression: any, not: any, strings: any) {
            not = not ? ' ^ ' : ' ';
            const identification = complexExpression ? getVariable(null, columns) : expression;
            const definition = complexExpression ? identification + ' = ' + expression + complexExpression : expression;
            strings = replaceStrings(strings);
            return not + 'in(' + identification + ',[' + strings + ']) & ' + definition;
        },
    );

    let match: any;
    // processing not in subquery,
    // by using variable NOT_IN_SUBQUERY_REGEX second iteration missed values in start of string 'NOT X1.COLUMN'
    while (
        (match = /(?:\(([^)]*)\)|(\w*|\w*\.\w*)(\s*[\*\+-:]\s*\d+)?)\s*(not)?\s+in\s*\(\s*(select.*from.*)\s*\)/gi.exec(
            searchCondition,
        )) != null
    ) {
        var substring = searchCondition.substring(match.index);
        var indexes = getExpressionBetweenBracketsIndexes(substring);
        var subquery = substring.substring(indexes.startIndex, indexes.endIndex);
        var prologSubquery = processQuery(subquery, true);
        var not = match[4] ? ' ^ ' : ' ';
        const complexExpression = match[3];
        const expression = match[2];
        const identification = complexExpression ? expression + complexExpression : expression;
        searchCondition =
            searchCondition.substring(0, match.index) +
            not +
            'in(' +
            identification +
            ',set(' +
            prologSubquery +
            '))' +
            searchCondition.substring(match.index + indexes.endIndex + 1);
    }

    while ((match = NOT_EXISTS_SUBQUERY_REGEX.exec(searchCondition)) != null) {
        var substring = searchCondition.substring(match.index);
        var indexes = getExpressionBetweenBracketsIndexes(substring);
        var subquery = substring.substring(indexes.startIndex, indexes.endIndex);
        var prologSubquery = processQuery(subquery, true);
        var not = match[1] ? ' ^ ' : ' ';
        // var identification = getVariable(null, columns);
        searchCondition =
            searchCondition.substring(0, match.index) +
            not +
            'exists(' +
            prologSubquery +
            ')' +
            searchCondition.substring(match.index + indexes.endIndex + 1);
    }

    const NOT_BETWEEN_REGEX = new RegExp(
        '(?:\\(([^)]*)\\)|(\\w*|\\w*\\.\\w*)(\\s*([\\*\\+-:])\\s*(\\d+))?)' +
            '\\s+not between\\s+(\\w+\\.\\w+|\\w+)\\s+and\\s+(\\w+\\.\\w+|\\w+)',
        'gi',
    );
    searchCondition = searchCondition.replace(NOT_BETWEEN_REGEX, function f() {
        const variable = arguments[3] ? arguments[2] + arguments[4] + arguments[5] : arguments[2];
        paranthes++;
        return (arguments[1] ? '& ' : '') + variable + ' < ' + arguments[6] + ' ! ' + variable + ' > ' + arguments[7] + ') ';
    });

    const BETWEEN_REGEX = new RegExp(
        '(?:\\(([^)]*)\\)|(\\w*|\\w*\\.\\w*)(\\s*([\\*\\+-:])\\s*(\\d+))?)' + '\\s+between\\s+(\\w+)\\s+and\\s+(\\w+)',
        'gi',
    );
    searchCondition = searchCondition.replace(BETWEEN_REGEX, function f(match: any) {
        const variable = arguments[3] ? arguments[2] + arguments[4] + arguments[5] : arguments[2];
        paranthes++;
        return (arguments[1] ? '& ' : '') + variable + ' >= ' + arguments[6] + ' & ' + variable + ' <= ' + arguments[7] + ') ';
    });

    searchCondition = searchCondition.replace(/\s+and\s+not\s+/gi, function f() {
        paranthes++;
        return ') & ^ ';
    });

    searchCondition = searchCondition.replace(/\s+or\s+not\s+/gi, function f() {
        paranthes++;
        return ') ! ^ ';
    });
    searchCondition = searchCondition.replace(/\s+not\s+/gi, function f() {
        paranthes++;
        return ') ^ ';
    });
    searchCondition = searchCondition.replace(/\s+or\s+/gi, function f() {
        paranthes++;
        return ') ! ';
    });

    searchCondition = searchCondition.replace(/\s+and\s+/gi, function f() {
        paranthes++;
        return ') & ';
    });

    searchCondition = searchCondition.replace('<>', '^=');

    if (columnKeys.length) {
        searchCondition = searchCondition.replace(
            new RegExp('(' + columnKeys.join('|') + ')', 'gi'),
            function f(match: any, correlation: any) {
                return getVariable(correlation, columns);
            },
        );
    }

    searchCondition = Array(paranthes).join('(') + searchCondition.trim();

    return replaceStrings(searchCondition);
}

/**
 * Handle untracked(free) variables
 *
 * Handle means reach constructing object of variables
 *
 * @param expression
 * @param correlationStructure
 * @param correlationsTable
 * @returns {string|*|string}
 */
function handleUntrackedVariables(expression: any, correlationStructure: any, correlationsTable: any) {
    let updated = false;
    let leftExpression = expression.leftExpression;

    _.forEach(freeColumnVariables, (freeVariableObject: any) => {
        freeVariablesNumber++;
        const correlationObject = correlationStructure[freeVariableObject.key];

        const key = correlationObject.database + ':' + correlationObject.table;

        if (correlationsTable[key].attachVariable === false) {
            /**
             * Was marked and there are untracked variables, lets add variable later on, save it as global for now
             **/

            // todo remove mutate of obj
            globalVariable = correlationsTable[key].variable;
            correlationsTable[key].attachVariable = true;
        }

        let value = correlationsTable[key].prolog;

        if (value && value.charAt(value.length - 1) !== '[') {
            value = value + ',';
        }

        correlationsTable[key].prolog = value + '$' + freeVariableObject.column + '$ = ' + freeVariableObject.variable;
        leftExpression += (leftExpression && !updated ? ',' : '') + 'exist(' + freeVariableObject.variable + ',';

        updated = true;
    });

    // in case when expression definition is not related to columns
    // in(_0010,[3,4,5]) & _0010 = 16*23
    _.forEach(freeExpressionVariables, (freeExpressionVariable: any) => {
        leftExpression += (leftExpression && !updated ? ',' : '') + 'exist(' + freeExpressionVariable + ',';
        updated = true;
    });

    if (updated) {
        leftExpression = leftExpression.substring(0, leftExpression.length - 1);
    }
    return leftExpression;
}

/**
 * Add closing brackets to a05 codes
 * @param correlationsTable
 * @returns {*}
 */
function closeRelationPrologs(correlationsTable: any) {
    return _.transform(correlationsTable, (result: any, n: any, key: any, object: any) => {
        object[key].prolog = object[key].prolog + '])';
        result[key] = object[key];
    });
}

/**
 * Processing expression part
 *
 * Expression part consist of left and right parts
 *
 * @param expressionPart
 * @param correlationPrologTable
 * @param columns
 * @param columnsCount
 * @returns {{}}
 */
function parseExpression(expressionPart: any, correlationPrologTable: any, columns: any, columnsCount: any) {
    const expression: any = {};
    expressionPart = expressionPart.trim();

    if (!expressionPart) {
        throw 'You need to define what to select between the SELECT and FROM clauses';
    }

    // if expression start with brackets then remove it from expression string
    if (expressionPart.charAt(0) === '(' && expressionPart.charAt(expressionPart.length - 1) === ')') {
        expressionPart = expressionPart.substring(1, expressionPart.length - 1);
    }

    expressionPart = ' ' + expressionPart + ' ';

    // quick return if expression is simple
    if (columnsCount === 1 && isNoFunctionsNoOperators(expressionPart) && isNoLabeledDurations(expressionPart)) {
        expression.leftExpression = '';
        expression.rightExpression = '';
        return expression;
    }

    expression.leftExpression = '';
    expression.rightExpression = expressionPart;

    console.log(expression.rightExpression);

    // each column have special prolog
    _.forEach(columns, (column: any) => {
        if (column.correlation === '*') {
            return;
        }
        expression.leftExpression += 'exist(' + column.variable + ',';
        // column can't be unattached (bug of construction in prolog as '...exist(_0000,_0000,relation(...')
        if (correlationPrologTable) {
            var cptItem = _.find(correlationPrologTable, (item: any) => {
                return item.variable === column.variable;
            });
        }
        // if column already used, mark it as attach
        if (cptItem) {
            cptItem.attachVariable = true;
        }

        if (expression.rightExpression.trim() === '*') {
            expression.rightExpression = column.variable;
        } else {
            console.log('1', expression.rightExpression, ': ', column.correlation);
            // replace correlations to generated variables
            expression.rightExpression = expression.rightExpression.replace(
                new RegExp(column.correlation, 'gi'),
                column.variable,
            );
            console.log('2', expression.rightExpression);
            // TODO check whta happened
            expression.rightExpression = normalizeOperators(expression.rightExpression).trim();
            console.log('3', expression.rightExpression);
        }
    });

    //remove comma leftExpression
    expression.leftExpression = expression.leftExpression.substring(0, expression.leftExpression.length - 1);
    console.log('leftExpression ' + expression.leftExpression);

    // TODO check whta happened
    expression.leftExpression = normalizeOperators(expression.leftExpression);
    console.log('leftExpression ' + expression.leftExpression);

    // replace strings
    expression.rightExpression = replaceStrings(expression.rightExpression);
    console.log(expression.rightExpression);

    // trim
    expression.rightExpression = normalizeOperators(expression.rightExpression);
    console.log(expression.rightExpression);

    // to lower case
    expression.rightExpression = functionsToLowerCase(expression.rightExpression);
    console.log(expression.rightExpression);

    // 'CHAR' label handle
    expression.rightExpression = expression.rightExpression.replace(
        CHAR_FUNCTION_REGEX,
        function f(match: any, group1: any, group2: any) {
            return 'char(' + group1 + (group2 ? ",'" + group2 + "')" : ',[])');
        },
    );
    console.log(expression.rightExpression);

    // handle label register as 'YEAR', 'MONTH', etc.
    expression.rightExpression = convertLabeledDurations(expression.rightExpression);

    //handle special registers as 'user', 'current date', etc.
    expression.rightExpression = convertSpecialRegisters(expression.rightExpression).trim();

    console.log(expression.rightExpression);

    return expression;
}

/**
 * Replace all string to a05 code as `ari_string($$)`
 * @param string
 * @returns {*}
 */
function replaceStrings(string: any) {
    if (!string) {
        return string;
    }

    return string.replace(/'[^']+'/g, function func(x: any) {
        return 'ari_string($' + x.substring(1, x.length - 1) + '$)';
    }); //strings
}

/**
 * Helper function to define index of start and end indexes of brackets
 * @param substring
 * @returns {{startIndex: number, endIndex: number}}
 */
function getExpressionBetweenBracketsIndexes(substring: any) {
    let openBracketCounter = -1;
    let startIndex = 0;
    let endIndex = 0;
    _.forEach(substring, (value: any, index: any) => {
        if (value === '(') {
            if (openBracketCounter === -1) {
                startIndex = index + 1;
            }
            openBracketCounter++;
            return true;
        }

        if (value === ')') {
            if (!openBracketCounter) {
                endIndex = index;
                return false;
            } else {
                openBracketCounter--;
            }
        }
    });
    return {
        startIndex: startIndex,
        endIndex: endIndex,
    };
}

/**
 * Get column functions from sql expression part
 *
 * @param expressionPart string of sql expression part
 * @returns {{functions: Array, expression: *}|null}
 */
function fetchColumnFunctions(expressionPart: any) {
    const ret: any[] = [];
    let length = 0;
    let match: any;

    const COLUMN_FUNCTIONS_NOT_INSIDE_QUOTES_REGEX = new RegExp(COLUMN_FUNCTIONS_NOT_INSIDE_QUOTES_STRING, 'gi');
    while ((match = COLUMN_FUNCTIONS_NOT_INSIDE_QUOTES_REGEX.exec(expressionPart)) != null) {
        const funcExpSubstringWithoutEnd = expressionPart.substring(match.index);

        const indexes = getExpressionBetweenBracketsIndexes(funcExpSubstringWithoutEnd);
        const startIndex = indexes.startIndex;
        const endIndex = indexes.endIndex;

        const func = match[0].trim();
        let expression = funcExpSubstringWithoutEnd.substring(startIndex, endIndex);

        if (expression.match(COLUMN_FUNCTIONS_NOT_INSIDE_FUNCTION_REGEX)) {
            throw 'Using column functions inside other column functions is not allowed';
        }

        expression = expression.replace(ALL_WORD_NOT_INSIDE_FUNCTION_REGEX, '');
        expression = expression.replace(DISTINCT_WORD_NOT_INSIDE_FUNCTION_REGEX, '');

        if (func === 'COUNT' && expression.match(new RegExp('[+\\-\\\\]|\\*\\s*\\w+', 'gi'))) {
            throw 'The COUNT function cannot contain any expression.';
        }

        const variable = nextVariable();

        ret.push({
            func: func,
            variable: variable,
            expression: expression,
        });
        length++;
        expressionPart =
            expressionPart.substring(0, match.index + 1) + variable + expressionPart.substring(match.index + endIndex + 1);
    }

    if (!length) return null;

    if (CORRELATION_REGEX.exec(expressionPart) != null) {
        throw 'You may not mix column functions, e.g. AVG/MAX/MIN/SUM/COUNT, and column references, e.g. X1.PRODUCTS, in the same expression';
    }

    return {
        functions: ret,
        expression: expressionPart,
    };
}

/**
 * Wrap correlation prolog into single string
 * @param correlationsTable
 * @returns {*|string|{todo, nowdoes, yesterdaydid, hasdone, isdoing}}
 */
function wrapCorrelationProlog(correlationsTable: any) {
    correlationsTable = closeRelationPrologs(correlationsTable);

    const values = _.values(correlationsTable);

    const transformed = _.transform(values, (result: any, n: any, key: any, object: any) => {
        let prolog = object[key].prolog;

        if (object[key].attachVariable === false) {
            prolog = object[key].variable + ',' + prolog;
        }

        result[key] = prolog;
    });

    let correlationsProlog = transformed.join(' & ');

    if (corelationPartsNumber > 1) {
        correlationsProlog = '(' + correlationsProlog + ')';
    }

    return correlationsProlog;
}

/**
 * Trim contains
 * @param expression
 * @returns {string|*|{positive, comparative, superlative}}
 */
function normalizeOperators(expression: any) {
    expression = expression.replace(new RegExp(OPERATORS_NOT_INSIDE_FUNCTION_STRING, 'gi'), function f(match: any) {
        return ' ' + match.trim() + ' ';
    });

    return expression.replace(new RegExp('\\s+', 'gi'), ' ').trim();
}

/**
 * Processing functions in expression part into prolog
 * @param sql
 * @param functions
 * @param expressionPart
 * @returns {*}
 */
function parseColumnFunctions(sql: any, functions: any, expressionPart: any) {
    expressionPart = normalizeOperators(expressionPart);

    // TODO get substring BETWEEN!!! form and where
    const sqlAfterFrom = sql.substring(sql.toLowerCase().indexOf('from')); //change to regex

    const correlationPart = fetchCorrelationPart(sqlAfterFrom);
    const correlationPartAriString = replaceStrings(correlationPart);

    const searchConditionPart = fetchSearchConditionPart(sql);

    const sqls: any = {};
    let counter = 0;
    let prolog = '';

    // create prolog for each function
    _.forIn(functions, (expressionObject: any) => {
        const func = expressionObject.func;
        const expression = expressionObject.expression;
        const variable = expressionObject.variable;

        prolog = createProlog(expression, correlationPartAriString, searchConditionPart);

        sqls[variable] = variable + ' = ' + CONSTANTS.COLUMN_FUNCTIONS_TO_PROLOG[func] + '(' + prolog + '))';

        resetProcessingGlobalState();

        counter++;
    });

    const isSingleIteration = counter === 1;
    // special case for single iteration
    if (isSingleIteration) {
        return _.pairs(sqls)[0].join(',');
    }

    const left = 'exist(' + _.keys(sqls).join(',exist(') + ',' + '(' + _.values(sqls).join(' & ') + ')';
    const variable = nextVariable();
    return variable + ',' + left + ' & ' + variable + ' = ' + expressionPart + Array(counter + 1).join(')');
}

/**
 * Compiling prolog (a05) from prepared data
 * @param columnsNumber
 * @param expression
 * @param searchCondition
 * @param correlationsProlog
 * @param subquery
 * @returns {string}
 */
function compileProlog(columnsNumber: any, expression: any, searchCondition: any, correlationsProlog: any, subquery: any) {
    const newPrologVariable = globalVariable || nextVariable();
    let leftExpression = expression.leftExpression;
    const rightExpression = expression.rightExpression;

    // left expression can be empty if it not defined or is no column expression
    leftExpression = leftExpression || isNoColumnExpression ? newPrologVariable + ',' + leftExpression : '';

    // add & if search condition defined
    const searchPart = searchCondition ? ' & ' + searchCondition : '';

    // condition part can be empty
    const conditionPart =
        (leftExpression && rightExpression && rightExpression !== '*') || isNoColumnExpression
            ? newPrologVariable + ' = ' + rightExpression
            : '';

    let correlationPlusSearch = correlationsProlog + searchPart;

    if (searchPart && conditionPart) {
        correlationPlusSearch = '(' + correlationsProlog + searchPart + ')';
    }

    // Fix for tests it('sql subquery to prolog')
    const isNotSubqueryOrIsSubqueryButBuiltBySimpleWay = !subquery || (subquery && !leftExpression);
    const closeParenthesisCount =
        columnsNumber +
        freeVariablesNumber +
        freeExpressionVariables.length +
        (isNotSubqueryOrIsSubqueryButBuiltBySimpleWay ? columnNumbersOffset : 0);
    return (
        leftExpression +
        (leftExpression && !isNoColumnExpression ? ',' : '') +
        correlationPlusSearch +
        (conditionPart ? ' & ' : '') +
        conditionPart +
        Array(1 + closeParenthesisCount).join(')')
    );
}

/**
 * Create prolog by strings of expression, correlation and search
 *
 * If built as subquery, compiling processed in special case
 *
 * @param expressionPartSql expression string
 * @param correlationPartSqlAriString correlation string
 * @param searchConditionPartSql search string
 * @param isSubquery
 * @returns {string}
 */
function createProlog(expressionPartSql: any, correlationPartSqlAriString: any, searchConditionPartSql: any, isSubquery?: any) {
    // PROCESS CORRELATION
    const columns = fetchColumns(expressionPartSql);
    const correlationStructure = catchErrorMiddleware(
        fetchCorrelations,
        correlationPartSqlAriString,
        'Correlation part is not valid',
    );
    const correlationPrologTable = createPrologCorrelationTable(
        correlationStructure,
        expressionPartSql,
        columns.map,
        columns.correlationNameCounter,
    );

    // PROCESS EXPRESSION
    const expressions = parseExpression(expressionPartSql, correlationPrologTable, columns.map, columns.count);

    // PROCESS SEARCH CONDITION
    const searchCondition = convertSearchCondition(searchConditionPartSql, columns.map, correlationStructure);

    // PROCESS PROLOG
    // rich expressions variables
    const leftExpression = handleUntrackedVariables(expressions, correlationStructure, correlationPrologTable);
    const correlationsProlog = wrapCorrelationProlog(correlationPrologTable);
    return compileProlog(
        columns.count,
        { leftExpression: leftExpression, rightExpression: expressions.rightExpression },
        searchCondition,
        correlationsProlog,
        isSubquery,
    );
}

/**
 * Reset global state for processing subquery as usual query (sorry)
 * @returns {{}}
 */
function resetProcessingGlobalState() {
    const copyPreviousState: any = {};
    copyPreviousState.freeColumnVariables = copy(freeColumnVariables);
    copyPreviousState.freeExpressionVariables = copy(freeExpressionVariables);
    copyPreviousState.freeVariablesNumber = copy(freeVariablesNumber);
    copyPreviousState.corelationPartsNumber = copy(corelationPartsNumber);
    copyPreviousState.globalVariable = copy(globalVariable);
    copyPreviousState.columnNumbersOffset = copy(columnNumbersOffset);
    copyPreviousState.isNoColumnExpression = copy(isNoColumnExpression);

    freeColumnVariables = {};
    freeExpressionVariables = [];
    freeVariablesNumber = 0;
    corelationPartsNumber = 0;
    globalVariable = undefined;
    columnNumbersOffset = 0;
    isNoColumnExpression = false;
    return copyPreviousState;
}

/**
 * Set up global state for processing subquery as usual query
 * @param state
 */
function setProcessingGlobalState(state: any) {
    freeColumnVariables = state.freeColumnVariables;
    freeExpressionVariables = state.freeExpressionVariables;
    freeVariablesNumber = state.freeVariablesNumber;
    corelationPartsNumber = state.corelationPartsNumber;
    globalVariable = state.globalVariable;
    columnNumbersOffset = state.columnNumbersOffset;
    isNoColumnExpression = state.isNoColumnExpression;
}

/**
 * Custom error catching middleware
 * @param func
 * @param sql
 * @param commonError
 * @returns {*}
 */
function catchErrorMiddleware(func: any, sql: any, commonError: any) {
    try {
        return func(sql);
    } catch (e: any) {
        if (e.message) {
            throw commonError;
        }
        throw e;
    }
}

/**
 * Processing query to built a prolog (a05) string
 * @param sql
 * @param isSubquery
 * @returns {string}
 */
function processQuery(sql: any, isSubquery?: any) {
    sql = sql.replace(/[\r\n]+/g, ' ');
    // will work only for 2 level subquery
    const copyPreviousState = resetProcessingGlobalState();

    const expressionPartSql = catchErrorMiddleware(fetchExpressionPart, sql, 'Expression part is not valid');
    const searchConditionPartSql = catchErrorMiddleware(fetchSearchConditionPart, sql, 'Search condition is not valid');
    const correlationPartSql = catchErrorMiddleware(fetchCorrelationPart, sql, 'Correlation part is not valid');
    const correlationPartSqlAriString = replaceStrings(correlationPartSql);

    // get functions of columns in expression part
    const expressionPartFunctions = fetchColumnFunctions(expressionPartSql);

    // if functions on columns is missing
    let prolog = '';
    if (!expressionPartFunctions) {
        prolog = createProlog(expressionPartSql, correlationPartSqlAriString, searchConditionPartSql, isSubquery);
    } else {
        prolog = parseColumnFunctions(sql, expressionPartFunctions.functions, expressionPartFunctions.expression);
    }
    setProcessingGlobalState(copyPreviousState);
    return prolog;
}

/**
 * Class to a05 code from sql
 */

export class SQLToPrologConverter {
    sql: any;
    finalProlog: any;

    constructor(sql: any) {
        this.sql = sql;
        this.finalProlog = '';

        /**
         * Generated variables counter
         * @type {number}
         */
        variablesCounter = -1;

        /**
         * Free (not linked to something) columns variables object
         * @type {{}}
         */
        freeColumnVariables = {};

        /**
         * Free (not linked to something) expression variables
         * @type {Array}
         */
        freeExpressionVariables = [];

        /**
         * Free variables counter
         * @type {number}
         */
        freeVariablesNumber = 0;

        /**
         * Correlation counter
         * @type {number}
         */
        corelationPartsNumber = 0;

        /**
         * Offset such used for counting close brackets
         * @type {number}
         */
        columnNumbersOffset = 0;

        /**
         * If no column expression, a05 code have special case to processing
         * @type {boolean}
         */
        isNoColumnExpression = false;

        /**
         * Used between subqueries
         * @type {undefined}
         */
        globalVariable = undefined;
    }

    process() {
        let sql = this.sql;
        let match: any;
        let index = 0;
        while ((match = MATCH_BETWEEN_QUOTES_REGEX.exec(sql)) != null) {
            const quotesExp = match[0];
            sql =
                sql.substring(0, index) +
                sql.substring(index, match.index).toUpperCase() +
                quotesExp +
                sql.substring(match.index + match[0].length);
            index = match.index + match[0].length;
        }
        if (!index) {
            sql = sql.toUpperCase();
        }
        this.finalProlog = processQuery(sql);
    }
}
