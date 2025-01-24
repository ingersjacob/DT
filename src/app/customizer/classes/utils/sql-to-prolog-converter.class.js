(function() {
    'use strict';

    /**
     * Class to a05 code from sql
     */

    angular.module('customizerApp')
        .factory('SQLToPrologConverter', SQLToProlog);

    function SQLToProlog(CONSTANTS, AbstractLexer) {

        var thiz = undefined;
        var variablesCounter = undefined;
        var freeColumnVariables = undefined;
        var freeExpressionVariables = undefined;
        var freeVariablesNumber = undefined;
        var columnNumbersOffset = undefined;
        var isNoColumnExpression = undefined;
        var corelationPartsNumber = undefined;
        var globalVariable = undefined;

        var EXPRESSION_REGEX_STRING = '(?:\\(([^)]*)\\)|(\\w*|\\w*\\.\\w*))';
        var EXPRESSION_WITH_CALC_REGEX_STRING = EXPRESSION_REGEX_STRING.substring(0, EXPRESSION_REGEX_STRING.length - 1) + '(\\s*[\\*\\+-:]\\s*\\d+)?)';

        var NOT_BETWEEN_QUOTES_LEFT_PART_STRING = '(?!^(?:"|\')[^\'"]*)\\s*(';
        var NOT_BETWEEN_QUOTES_LEFT_PART_STRING_OBLIGATORY_SPACE = '(?!\\B(?:"|\')[^\'"]*)\\s+(';
        var NOT_BETWEEN_QUOTES_RIGHT_PART_STRING = ')(?![^\'"]*(?:"|\')$)';

        var CORRELATION_REGEX_STRING = '(?!^\'[^\']*)(?:([_a-zA-Z]\\w*)\\.{1}(?:"([^"]*)"|(\\w*))|^\\s*(\\*))(?![^\']*\'$)';

        var ALL_WORD_STRING = '[^\\w]?\\b(ALL)';
        var DISTINCT_WORD_STRING = '[^\\w]?\\b(DISTINCT)';
        var OPERATORS_STRING = '\\s*[+\\-\\*\\/=<>&\\^\\!]\\s*';

        var CHAR_FUNCTION_REGEX = RegExp('char\\(([^,)]*)(?:,\\s?(\\w*))?\\)', 'gi');
        var CORRELATION_REGEX = RegExp(CORRELATION_REGEX_STRING, 'g');
        
        var MATCH_BETWEEN_QUOTES_REGEX = RegExp('(["\'])(\\\\?.)*?\\1', 'g');

        var COLUMN_FUNCTIONS_NOT_INSIDE_QUOTES_STRING = NOT_BETWEEN_QUOTES_LEFT_PART_STRING + '?:(?:\\s|\\b)(' + CONSTANTS.COLUMN_FUNCTIONS.join(')(?:\\s|\\b)|(?:\\s|\\b)(') + ')' + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING;
        var COLUMN_FUNCTIONS_NOT_INSIDE_FUNCTION_STRING = NOT_BETWEEN_QUOTES_LEFT_PART_STRING + '?:[^\\w]*' + CONSTANTS.COLUMN_FUNCTIONS.join('\\(|[^\\w]*') + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING;

        var ALL_WORD_NOT_INSIDE_FUNCTION_STRING = NOT_BETWEEN_QUOTES_LEFT_PART_STRING + '?:' + ALL_WORD_STRING + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING;
        var DISTINCT_WORD_NOT_INSIDE_FUNCTION_STRING = NOT_BETWEEN_QUOTES_LEFT_PART_STRING + '?:' + DISTINCT_WORD_STRING + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING;

        var OPERATORS_NOT_INSIDE_FUNCTION_STRING = NOT_BETWEEN_QUOTES_LEFT_PART_STRING + OPERATORS_STRING + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING;

        var NOT_LIKE_REGEX = new RegExp(EXPRESSION_REGEX_STRING + '\\s*(not)?\\s+like\\s+\'([^\']*)\'', 'gi');
        var NOT_IN_REGEX = new RegExp(EXPRESSION_WITH_CALC_REGEX_STRING + '\\s+(not)?\\s*in\\s+\'([^\'])\'\\s+and\\s+\'([^\'])\'', 'gi');
        var NOT_IN_ARRAY_NUMBER_REGEX = new RegExp(EXPRESSION_WITH_CALC_REGEX_STRING + '\\s*(not)?\\s+in\\s+\\(?(\\d+)\\s*((?:,\\s*\\d+(\\.\\d+)?\\s*)*)\\)?', 'gi');
        var NOT_IN_ARRAY_STRING_REGEX = new RegExp(EXPRESSION_WITH_CALC_REGEX_STRING + '\\s*(not)?\\s+in\\s+\\(?\(\'.*\')\\)?', 'gi');
        var NOT_EXISTS_SUBQUERY_REGEX = new RegExp('\\s*(not)?\\s+exists\\s*\\(\\s*(select.*from.*)\\s*\\)', 'gi');

        var COLUMN_FUNCTIONS_NOT_INSIDE_FUNCTION_REGEX = new RegExp(COLUMN_FUNCTIONS_NOT_INSIDE_FUNCTION_STRING, 'gi');

        var ALL_WORD_NOT_INSIDE_FUNCTION_REGEX = new RegExp(ALL_WORD_NOT_INSIDE_FUNCTION_STRING, 'gi');
        var DISTINCT_WORD_NOT_INSIDE_FUNCTION_REGEX = new RegExp(DISTINCT_WORD_NOT_INSIDE_FUNCTION_STRING, 'gi');



        var SQLToProlog = function(sql) {

            Object.defineProperties(this, {
                'sql': {
                    enumerable: false,
                    writable: true,
                    value: sql
                },
                'finalProlog': {
                    enumerable: true,
                    writable: true,
                    value: ''
                }
            });

            thiz = this;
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

        };

        SQLToProlog.prototype = {};

        /**
         * Get expression part from sql string
         * @param sql
         * @returns {string}
         */
        function fetchExpressionPart(sql) {
            var sqlLowerCase = sql.toLowerCase();
            var selectEndsAt = sqlLowerCase.indexOf('select') + 6;


            if (selectEndsAt < 6) {
                throw 'No select statement presented'
            }

            var fromStartsAt = sqlLowerCase.indexOf('from');

            if (fromStartsAt < 0) {
                throw 'No from statement presented'
            }
    
            var exp = sql.substring(selectEndsAt, fromStartsAt);
    
            if(exp.match(/^\s+\*\s*/g)) {
                throw 'The select statement can return only a single column or single expression';
            }
            
            return exp;
        }

        /**
         * Get correlation part from sql string
         * @param sql
         * @returns {string}
         */
        function fetchCorrelationPart(sql) {
            var sqlLowerCase = sql.toLowerCase();

            var fromStartsAt = sqlLowerCase.indexOf('from') + 4;

            if (fromStartsAt < 4) {
                throw 'No from statement presented'
            }

            var whereStartsAt = sqlLowerCase.indexOf('where');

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
        function fetchSearchConditionPart(sql) {
            var sqlLowerCase = sql.toLowerCase();

            var whereStartsAt = sqlLowerCase.indexOf('where') + 5;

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
        function fetchColumns(expressionPart) {
            
            if (expressionPart.match(/^[^(]*[^'],[^'][^)]*/g)) {
                throw 'The select statement can return only a single column or single expression';
            }
            
            var columns = {};
            var columnsNumber = 0;
            var correlationNameCounter = {};
            var match;
    
    
            while ((match = CORRELATION_REGEX.exec(expressionPart)) != null) {

                var correlation = match[0];

                if (columns[correlation]) {
                    continue;
                }
                var correlationName = match[1];
                var column = match[2] || match[3];

                var correlationNameKey = correlationName ? correlationName.toUpperCase() : '';
                correlationNameCounter[correlationNameKey] = (correlationNameCounter[correlationNameKey] || 0) + 1;

                var variable = nextVariable();

                // case for func 'COUNT(*)'
                if (correlation === '*') {
                    correlationName = column = '*';
                }

                columns[correlation] = {
                    key: correlationNameKey,
                    variable: variable,
                    correlation: correlation,
                    correlationName: correlationName,
                    column: column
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
        function fetchCorrelations(correlationPart) {
            var correlationStructure = {};
            var result = correlationPart.match(/\w*\.{1}\w*\s*\w*/g);

            if (!result) {
                throw 'There must be at least one db-name.table-name correlation name after FROM clause.';
            }

            for (var i = 0; i < result.length; i++) {
                var correlation = result[i];
                var parts = correlation.split(' ');
                var correlationName = parts[1];
                var correlationNameKey = correlationName.toUpperCase();
                
                if (correlationStructure[correlationNameKey]) {
                    throw 'A correlation name can only point to one table.';
                }

                parts = parts[0].split('.');

                var database = parts[0];
                var table = parts[1];
                
                correlationStructure[correlationNameKey] = {
                    key: correlationNameKey,
                    correlationName: correlationName,
                    database: database,
                    table: table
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
        function createPrologCorrelationTable(correlationStructure, expressionPart, columns, correlationNameCounter) {
            var trimmedExpression = expressionPart.trim();
            var correlationsTable = {};
            var correlationIndex = 0;

            _.forEach(correlationStructure, function(correlationEntry) {

                // special case for COUNT(*)
                var isSpecialCaseForCount = correlationIndex === 0 && trimmedExpression === '*';
                // get all correlations from columns by name
                var correlationByCorrelationName = _.filter(columns, function(correlation) {
                    return correlation.key === correlationEntry.key || (correlation.correlationName === '*' && isSpecialCaseForCount);
                });

                var key = correlationEntry.database + ':' + correlationEntry.table;
        
                corelationPartsNumber++;
        
                // if no correlations then set simple prolog
                if (!correlationByCorrelationName.length) {
                    correlationsTable[key] = { prolog: ('relation($' + correlationEntry.database + '$,$' + correlationEntry.table + '$,[') };
                    isNoColumnExpression = true;
                }
                // TODO comment what and why
                else if (correlationByCorrelationName.length === 1 && correlationNameCounter[correlationEntry.key] === 1 && trimmedExpression !== correlationByCorrelationName[0].correlation) {
            
                    var correlationObject = correlationByCorrelationName[0];
                    correlationsTable[key] = { prolog: ('relation($' + correlationEntry.database + '$,$' + correlationEntry.table + '$,[$' + correlationObject.column + '$ = ' + correlationObject.variable) };
            
                }
                // TODO comment what and why
                else if (correlationByCorrelationName.length === 1 && trimmedExpression === correlationByCorrelationName[0].correlation) {
            
                    var correlationObject = correlationByCorrelationName[0];
                    columnNumbersOffset = -1;
                    correlationsTable[key] = {
                        variable: correlationObject.variable,
                        attachVariable: false, // mark it to add variable name later on
                        // prolog: (correlationObject.variable +',relation($' + correlationEntry.database + '$,$' + correlationEntry.table + '$,[$' + correlationObject.column + '$=' + correlationObject.variable)
                        prolog: ('relation($' + correlationEntry.database + '$,$' + correlationEntry.table + '$,[$' + correlationObject.column + '$ = ' + correlationObject.variable)
                    };
            
                } else if (correlationByCorrelationName.length >= 2) {
            
                    var prolog = 'relation($' + correlationEntry.database + '$,$' + correlationEntry.table + '$,[$';
            
                    _.forEach(correlationByCorrelationName, function(correlationObject) {
                        prolog += (correlationObject.column + '$ = ' + correlationObject.variable + ',$')
                    });
            
                    correlationsTable[key] = { prolog: (prolog.substring(0, prolog.length - 2)) };
                }

                correlationIndex++;
            });
    
            isNoColumnExpression = corelationPartsNumber > 1 ? false : isNoColumnExpression;
            
            return correlationsTable;
        }

        function isNoFunctionsNoOperators(expressionPart) {
            var joinedFunctionsKeys = CONSTANTS.FUNCTIONS.concat(CONSTANTS.COLUMN_FUNCTIONS);
            var counter = countFunctionsOccurrence(expressionPart, joinedFunctionsKeys) + countOperatorsOccurrence(expressionPart, ['\\*', '\\+']);
            return !counter;
        }

        function isNoLabeledDurations(expressionPart) {
            var funcs = CONSTANTS.LABELED_DURATIONS.join('|');
            var funcRegex = new RegExp(NOT_BETWEEN_QUOTES_LEFT_PART_STRING_OBLIGATORY_SPACE + funcs + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING, 'gi');
            var match = expressionPart.match(funcRegex);
            return !match;
        }

        function isContainsColumnFunctions(expressionPart) {
            var counter = countFunctionsOccurrence(expressionPart, CONSTANTS.COLUMN_FUNCTIONS);
            return !!counter;
        }

        function countFunctionsOccurrence(expression, functions) {
            var funcs = functions.join('\\(|');
            var funcRegex = new RegExp(NOT_BETWEEN_QUOTES_LEFT_PART_STRING + funcs + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING, 'gi');
            var match = expression.match(funcRegex);
            return match ? match.length : 0;
        }

        function countOperatorsOccurrence(expression, operators) {
            var ops = operators.join('|');
            var funcRegex = new RegExp(NOT_BETWEEN_QUOTES_LEFT_PART_STRING + ops + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING, 'gi');
            var match = expression.match(funcRegex);
            return match ? match.length : 0;
        }

        function functionsToLowerCase(expression) {
            var funcs = CONSTANTS.FUNCTIONS.join('\\(|');
            var funcRegex = new RegExp(NOT_BETWEEN_QUOTES_LEFT_PART_STRING + funcs + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING, 'gi');
            expression = expression.replace(funcRegex, function f(x) { return x.toLowerCase() });
            return expression;
        }

        /**
         * Handle label register as 'YEAR', 'MONTH', etc.
         * @param expression
         * @returns {*}
         */
        function convertLabeledDurations(expression) {
            console.log('convertLabeledDurations');
            console.log(expression);
            var durations = CONSTANTS.LABELED_DURATIONS.join('|');
            
            var regexDurationAsLabel = new RegExp('([^()+\\-\\/\\*\\s]+)\\s+(' + durations + ')', 'gi');
            expression = expression.replace(regexDurationAsLabel, function f(match, group1, group2) { return group2.toLowerCase() + '(' + normalizeOperators(group1) + ')'; });
            
            var regexDurationAsFunc = new RegExp('(\\(([^()]+)\\))?\\s*(' + durations + ')\\s*(\\(([^()]+)\\))?', 'gi');
            expression = expression.replace(regexDurationAsFunc, function f(match, group1, group2, group3, group4, group5) {
                if (group2) {
                    return group3.toLowerCase() + '(' + normalizeOperators(group2) + ')';
                }
                return ' ' + group3.toLowerCase() + '(' + normalizeOperators(group5) + ')';
            });
            console.log(expression);
            return expression;
        }

        /**
         * Handle special registers as 'user', 'current date', etc.
         * @param expression
         * @returns {*}
         */
        function convertSpecialRegisters(expression) {

            var processor = function(match, group) {
                return '\'' + group.toLowerCase() + '\'';
            };

            var userRegex = new RegExp(NOT_BETWEEN_QUOTES_LEFT_PART_STRING + '?:[\\s\\(](user)[\\s\\)]' + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING, 'gi');
            var currentDateRegex = new RegExp(NOT_BETWEEN_QUOTES_LEFT_PART_STRING + 'current date' + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING, 'gi');
            var currentTimeRegex = new RegExp(NOT_BETWEEN_QUOTES_LEFT_PART_STRING + '?:[\\s\\(](current time)[\\s\\)]?' + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING, 'gi');
            var currentTimeStampRegex = new RegExp(NOT_BETWEEN_QUOTES_LEFT_PART_STRING + '?:[\\s\\(](current timestamp)[\\s\\)]?' + NOT_BETWEEN_QUOTES_RIGHT_PART_STRING, 'gi');

            expression = expression.replace(userRegex, function f(match, group) { return group.toLowerCase(); });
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
            var hex = (variablesCounter.toString(16));
            return ('_' + Array(5 - hex.length).join('0') + hex);
        }

        /**
         * Get column variable if exist or create new one
         * @param correlation
         * @param columns
         * @returns {*}
         */
        function getVariable(correlation, columns) {

            if (columns[correlation]) {
                return columns[correlation].variable;
            }

            if (freeColumnVariables[correlation]) {
                return freeColumnVariables[correlation].variable;
            }

            ++variablesCounter;
            var hex = (variablesCounter.toString(16));
            var ret = ('_' + Array(5 - hex.length).join('0') + hex);
            
            // in case when expression definition is not related to columns
            // in(_0010,[3,4,5]) & _0010 = 16*23
            if (!correlation) {
                freeExpressionVariables.push(ret);
                return ret;
            }
            

            var parts = correlation.split('.');
            var correlationNameKey = parts[0].toUpperCase();
            
            freeColumnVariables[correlation] = {
                key: correlationNameKey,
                variable: ret,
                correlation: correlation,
                correlationName: parts[0],
                column: parts[1]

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
        function convertSearchCondition(searchCondition, columns, correlationStructure) {

            if (!searchCondition) {
                return;
            }
    
            // getting keys of columns
            var aliases = _.unique(_.pluck(correlationStructure, 'correlationName'));
            var notDefinedColumnsKeys = searchCondition.match(new RegExp('((?:' + aliases.join('|') + ')\\.\\w*)', 'gi'));
            var definedColumnKeys = _.map(_.keys(columns), function (key) {
                return key === '*' ? '\\*' : key;
            });
            var columnKeys = _.union(definedColumnKeys, notDefinedColumnsKeys);

            var paranthes = 1;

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
            searchCondition = searchCondition.replace(NOT_LIKE_REGEX, function f(match, uncaptured, expression, not, string) {
                not = not ? ' ^ ' : ' ';
                return not + 'like(' + expression + ',ari_string($' + string + '$))';
            });

            // replace "(not) in value1 and value2" to "(^) in('_00000',[ari_string($value1$),ari_string($value2$)]) & _00000"
            searchCondition = searchCondition.replace(NOT_IN_REGEX, function f(match, uncaptured, expression, not, complexExpression, string1, string2) {
                not = not ? ' ^ ' : ' ';
                var identification = complexExpression ? getVariable(null, columns) : expression;
                var definition = complexExpression ? identification + ' = ' + expression + complexExpression : expression;
                return not + 'in(' + identification + ',[ari_string($' + string1 + '$),ari_string($' + string2 + '$)]) & ' + definition;
            });


            // replace "(not) in number1, number2, ..." to "(^)in(_0000, [number1,number2,number3])"
            searchCondition = searchCondition.replace(NOT_IN_ARRAY_NUMBER_REGEX, function f(match, uncaptured, expression, complexExpression, not, firstNumber, otherNumbers) {
                not = not ? ' ^ ' : ' ';
                var identification = complexExpression ? getVariable(null, columns) : expression;
                var definition = complexExpression ? identification + ' = ' + expression + complexExpression : expression;
                otherNumbers = otherNumbers ? (otherNumbers.replace(/\s/g, '')) : '';
                return not + 'in(' + identification + ',[' + firstNumber + '' + otherNumbers + ']) & ' + definition;
            });
    
    
            // replace "(not) in (string1, string1, ...)" to "(^)in(_0000, [ari_string($string1$),ari_string($string2$),ari_string($string3$)])"
            searchCondition = searchCondition.replace(NOT_IN_ARRAY_STRING_REGEX, function f(match, uncaptured, expression, complexExpression, not, strings) {
                not = not ? ' ^ ' : ' ';
                var identification = complexExpression ? getVariable(null, columns) : expression;
                var definition = complexExpression ? identification + ' = ' + expression + complexExpression : expression;
                strings = replaceStrings(strings);
                return not + 'in(' + identification + ',[' + strings + ']) & ' + definition;
            });
            
            var match;
            // processing not in subquery,
            // by using variable NOT_IN_SUBQUERY_REGEX second iteration missed values in start of string 'NOT X1.COLUMN'
            while((match = /(?:\(([^)]*)\)|(\w*|\w*\.\w*)(\s*[\*\+-:]\s*\d+)?)\s*(not)?\s+in\s*\(\s*(select.*from.*)\s*\)/gi.exec(searchCondition)) != null) {
                var substring = searchCondition.substring(match.index);
                var indexes = getExpressionBetweenBracketsIndexes(substring);
                var subquery = substring.substring(indexes.startIndex, indexes.endIndex);
                var prologSubquery = processQuery(subquery, true);
                var not = match[4] ? ' ^ ' : ' ';
                var complexExpression = match[3];
                var expression = match[2];
                var identification = complexExpression ? expression + complexExpression : expression;
                searchCondition = searchCondition.substring(0, match.index) + not + 'in(' + identification + ',set(' + prologSubquery + '))' + searchCondition.substring(match.index + indexes.endIndex + 1);
            }
    
            while((match = NOT_EXISTS_SUBQUERY_REGEX.exec(searchCondition)) != null) {
                var substring = searchCondition.substring(match.index);
                var indexes = getExpressionBetweenBracketsIndexes(substring);
                var subquery = substring.substring(indexes.startIndex, indexes.endIndex);
                var prologSubquery = processQuery(subquery, true);
                var not = match[1] ? ' ^ ' : ' ';
                // var identification = getVariable(null, columns);
                searchCondition = searchCondition.substring(0, match.index) + not + 'exists(' + prologSubquery + ')' + searchCondition.substring(match.index + indexes.endIndex + 1);
            }
            
            var NOT_BETWEEN_REGEX = new RegExp('(?:\\(([^)]*)\\)|(\\w*|\\w*\\.\\w*)(\\s*([\\*\\+-:])\\s*(\\d+))?)' + '\\s+not between\\s+(\\w+\\.\\w+|\\w+)\\s+and\\s+(\\w+\\.\\w+|\\w+)', 'gi');
            searchCondition = searchCondition.replace(NOT_BETWEEN_REGEX, function f() {
                var variable = arguments[3] ? arguments[2] + arguments[4] + arguments[5] : arguments[2];
                paranthes++;
                return (arguments[1] ? '& ' : '') + variable + ' < ' + arguments[6] + ' ! ' + variable + ' > ' + arguments[7] + ') ';
            });

            var BETWEEN_REGEX = new RegExp('(?:\\(([^)]*)\\)|(\\w*|\\w*\\.\\w*)(\\s*([\\*\\+-:])\\s*(\\d+))?)' + '\\s+between\\s+(\\w+)\\s+and\\s+(\\w+)', 'gi');
            searchCondition = searchCondition.replace(BETWEEN_REGEX, function f(match) {
                var variable = arguments[3] ? arguments[2] + arguments[4] + arguments[5] : arguments[2];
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
                searchCondition = searchCondition.replace(new RegExp('(' + columnKeys.join('|') + ')', 'gi'), function f(match, correlation) {
                    return getVariable(correlation, columns);
                });
            }

            searchCondition = Array(paranthes).join("(") + searchCondition.trim();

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
        function handleUntrackedVariables(expression, correlationStructure, correlationsTable) {
            var updated = false;
            var leftExpression = expression.leftExpression;
            
            _.forEach(freeColumnVariables, function(freeVariableObject) {
                freeVariablesNumber++;
                var correlationObject = correlationStructure[freeVariableObject.key];

                var key = correlationObject.database + ':' + correlationObject.table;

                if (correlationsTable[key].attachVariable === false) {
                    /**
                     * Was marked and there are untracked variables, lets add variable later on, save it as global for now
                     **/

                    // todo remove mutate of obj
                    globalVariable = correlationsTable[key].variable;
                    correlationsTable[key].attachVariable = true;
                }


                var value = correlationsTable[key].prolog;
    
                if (value && value.charAt(value.length - 1) !== '[') {
                    value = value + ',';
                }

                correlationsTable[key].prolog = value + '$' + freeVariableObject.column + '$ = ' + freeVariableObject.variable;
                leftExpression += (leftExpression && !updated ? ',' : '') + 'exist(' + freeVariableObject.variable + ',';

                updated = true;

            });
    
            // in case when expression definition is not related to columns
            // in(_0010,[3,4,5]) & _0010 = 16*23
            _.forEach(freeExpressionVariables, function(freeExpressionVariable) {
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
        function closeRelationPrologs(correlationsTable) {
            return _.transform(correlationsTable, function(result, n, key, object) {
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
        function parseExpression(expressionPart, correlationPrologTable, columns, columnsCount) {
            var expression = {};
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
            _.forEach(columns, function(column) {
                if (column.correlation === '*') {
                    return;
                }
                expression.leftExpression += 'exist(' + column.variable + ',';
                // column can't be unattached (bug of construction in prolog as '...exist(_0000,_0000,relation(...')
                if (correlationPrologTable) {
                    var cptItem = _.find(correlationPrologTable, function (item) {
                        return item.variable === column.variable;
                    });
                }
                // if column already used, mark it as attach
                if (cptItem) {
                    cptItem.attachVariable = true;
                }


                if (expression.rightExpression.trim() === '*') {
                    expression.rightExpression = column.variable;
                }
                else {
                    console.log('1',expression.rightExpression, ': ', column.correlation);
                    // replace correlations to generated variables
                    expression.rightExpression = expression.rightExpression.replace(new RegExp(column.correlation, 'gi'), column.variable);
                    console.log('2',expression.rightExpression);
                    // TODO check whta happened
                    expression.rightExpression = normalizeOperators(expression.rightExpression).trim();
                    console.log('3',expression.rightExpression);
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
            expression.rightExpression = expression.rightExpression.replace(CHAR_FUNCTION_REGEX, function f(match, group1, group2) {
                return 'char(' + group1 + (group2 ? (',\'' + group2 + '\')') : ',[])');
            });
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
        function replaceStrings(string) {
            if (!string) {
                return string;
            }

            return string.replace(/'[^']+'/g, function func(x) { return 'ari_string($' + x.substring(1, x.length - 1) + '$)'; }); //strings

        }

        /**
         * Helper function to define index of start and end indexes of brackets
         * @param substring
         * @returns {{startIndex: number, endIndex: number}}
         */
        function getExpressionBetweenBracketsIndexes(substring) {
            var openBracketCounter = -1;
            var startIndex = 0;
            var endIndex = 0;
            _.forEach(substring, function (value, index) {
                if(value === '(') {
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
                endIndex: endIndex
            }
        }
    
        /**
         * Get column functions from sql expression part
         *
         * @param expressionPart string of sql expression part
         * @returns {{functions: Array, expression: *}|null}
         */
        function fetchColumnFunctions(expressionPart) {
            var ret = [];
            var length = 0;
            var match;
    
            var COLUMN_FUNCTIONS_NOT_INSIDE_QUOTES_REGEX = new RegExp(COLUMN_FUNCTIONS_NOT_INSIDE_QUOTES_STRING, 'gi');
            while ((match = COLUMN_FUNCTIONS_NOT_INSIDE_QUOTES_REGEX.exec(expressionPart)) != null) {
                var funcExpSubstringWithoutEnd = expressionPart.substring(match.index);
    
                var indexes = getExpressionBetweenBracketsIndexes(funcExpSubstringWithoutEnd);
                var startIndex = indexes.startIndex;
                var endIndex = indexes.endIndex;
                
                var func = match[0].trim();
                var expression = funcExpSubstringWithoutEnd.substring(startIndex, endIndex);

                if (expression.match(COLUMN_FUNCTIONS_NOT_INSIDE_FUNCTION_REGEX)) {
                    throw 'Using column functions inside other column functions is not allowed';
                }

                expression = expression.replace(ALL_WORD_NOT_INSIDE_FUNCTION_REGEX, '');
                expression = expression.replace(DISTINCT_WORD_NOT_INSIDE_FUNCTION_REGEX, '');

                if (func === 'COUNT' && expression.match(new RegExp('[+\\-\\\\]|\\*\\s*\\w+', 'gi'))) {
                    throw 'The COUNT function cannot contain any expression.';
                }

                var variable = nextVariable();

                ret.push({
                    func: func,
                    variable: variable,
                    expression: expression
                });
                length++;
                expressionPart = expressionPart.substring(0, match.index + 1) + variable + expressionPart.substring(match.index + endIndex + 1);
            }
        
            if (!length) return null;
    
            if (CORRELATION_REGEX.exec(expressionPart) != null) {
                throw 'You may not mix column functions, e.g. AVG/MAX/MIN/SUM/COUNT, and column references, e.g. X1.PRODUCTS, in the same expression';
            }
            
            return {
                functions: ret,
                expression: expressionPart
            };
        }

        /**
         * Wrap correlation prolog into single string
         * @param correlationsTable
         * @returns {*|string|{todo, nowdoes, yesterdaydid, hasdone, isdoing}}
         */
        function wrapCorrelationProlog(correlationsTable) {
    
            correlationsTable = closeRelationPrologs(correlationsTable);

            var values = _.values(correlationsTable);

            var transformed = _.transform(values, function(result, n, key, object) {
                var prolog = object[key].prolog;

                if (object[key].attachVariable === false) {

                    prolog = object[key].variable + ',' + prolog;

                }

                result[key] = prolog;
            });

            var correlationsProlog = transformed.join(' & ');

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
        function normalizeOperators(expression) {
            expression = expression.replace(new RegExp(OPERATORS_NOT_INSIDE_FUNCTION_STRING, 'gi'), function f(match) {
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
        function parseColumnFunctions(sql, functions, expressionPart) {

            expressionPart = normalizeOperators(expressionPart);

            // TODO get substring BETWEEN!!! form and where
            var sqlAfterFrom = sql.substring(sql.toLowerCase().indexOf('from')); //change to regex
    
            var correlationPart = fetchCorrelationPart(sqlAfterFrom);
            var correlationPartAriString = replaceStrings(correlationPart);
            
            var searchConditionPart = fetchSearchConditionPart(sql);

            var sqls = {};
            var counter = 0;
            var prolog = '';

            // create prolog for each function
            _.forIn(functions, function(expressionObject) {

                var func = expressionObject.func;
                var expression = expressionObject.expression;
                var variable = expressionObject.variable;


                prolog = createProlog(expression, correlationPartAriString, searchConditionPart);

                sqls[variable] = variable + ' = ' + CONSTANTS.COLUMN_FUNCTIONS_TO_PROLOG[func] + '(' + prolog + '))';
                
                resetProcessingGlobalState();
                
                counter++;
            });

            var isSingleIteration = (counter === 1);
            // special case for single iteration
            if (isSingleIteration) {
                return _.pairs(sqls)[0].join(',');
            }


            var left = 'exist(' + _.keys(sqls).join(',exist(') + ',' + '(' + _.values(sqls).join(' & ') + ')';
            var variable = nextVariable();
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
        function compileProlog(columnsNumber, expression, searchCondition, correlationsProlog, subquery) {
            
            var newPrologVariable = globalVariable || nextVariable();
            var leftExpression = expression.leftExpression;
            var rightExpression = expression.rightExpression;

            // left expression can be empty if it not defined or is no column expression
            leftExpression = (leftExpression || isNoColumnExpression) ? (newPrologVariable + ',' + leftExpression) :  '';

            // add & if search condition defined
            var searchPart = searchCondition ? ' & ' + searchCondition : '';

            // condition part can be empty
            var conditionPart = ((leftExpression && rightExpression && rightExpression !== '*') || isNoColumnExpression) ? newPrologVariable + ' = ' + rightExpression : '';

            var correlationPlusSearch = correlationsProlog + searchPart;

            if (searchPart && conditionPart) {
                correlationPlusSearch = '(' + correlationsProlog + searchPart + ')';
            }

            // Fix for tests it('sql subquery to prolog')
            var isNotSubqueryOrIsSubqueryButBuiltBySimpleWay = !subquery || subquery && !leftExpression;
            var closeParenthesisCount =  columnsNumber + freeVariablesNumber + freeExpressionVariables.length + (isNotSubqueryOrIsSubqueryButBuiltBySimpleWay ? columnNumbersOffset : 0);
            return leftExpression + (leftExpression && !isNoColumnExpression ? ',' : '') + correlationPlusSearch + (conditionPart ? ' & ' : '') + conditionPart + (Array(1 + closeParenthesisCount).join(')'));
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
        function createProlog(expressionPartSql, correlationPartSqlAriString, searchConditionPartSql, isSubquery) {
            
            // PROCESS CORRELATION
            var columns = fetchColumns(expressionPartSql);
            var correlationStructure = catchErrorMiddleware(fetchCorrelations, correlationPartSqlAriString, 'Correlation part is not valid');
            var correlationPrologTable = createPrologCorrelationTable(correlationStructure, expressionPartSql, columns.map, columns.correlationNameCounter);
    
    
            // PROCESS EXPRESSION
            var expressions = parseExpression(expressionPartSql, correlationPrologTable, columns.map, columns.count);
    
    
            // PROCESS SEARCH CONDITION
            var searchCondition = convertSearchCondition(searchConditionPartSql, columns.map, correlationStructure);
    
    
            // PROCESS PROLOG
            // rich expressions variables
            var leftExpression = handleUntrackedVariables(expressions, correlationStructure, correlationPrologTable);
            var correlationsProlog = wrapCorrelationProlog(correlationPrologTable);
            return compileProlog(columns.count, {leftExpression: leftExpression, rightExpression: expressions.rightExpression}, searchCondition, correlationsProlog, isSubquery);
        }

        /**
         * Reset global state for processing subquery as usual query (sorry)
         * @returns {{}}
         */
        function resetProcessingGlobalState() {
            var copyPreviousState = {};
            copyPreviousState.freeColumnVariables = angular.copy(freeColumnVariables);
            copyPreviousState.freeExpressionVariables = angular.copy(freeExpressionVariables);
            copyPreviousState.freeVariablesNumber = angular.copy(freeVariablesNumber);
            copyPreviousState.corelationPartsNumber = angular.copy(corelationPartsNumber);
            copyPreviousState.globalVariable = angular.copy(globalVariable);
            copyPreviousState.columnNumbersOffset = angular.copy(columnNumbersOffset);
            copyPreviousState.isNoColumnExpression = angular.copy(isNoColumnExpression);
            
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
        function setProcessingGlobalState(state) {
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
        function catchErrorMiddleware(func, sql, commonError) {
            try {
                return func(sql);
            } catch (e) {
                if (e.message) {
                    throw commonError
                }
                throw e
            }
        }

        /**
         * Validating parenthesis
         * @param prolog
         * @returns {boolean}
         */
        function checkParenthesis(prolog) {
            if (!prolog) return true;
            var parenthesisOpenCount = 0;
            var parenthesisCloseCount = 0;
            for (var index = 0; index < prolog.length; index++) {
                if (prolog[index] === '(') {
                    parenthesisOpenCount++;
                    continue;
                }
                if (prolog[index] === ')') {
                    parenthesisCloseCount++;
                    continue;
                }
            }

            // if (parenthesisOpenCount != parenthesisCloseCount) {
            //     throw 'Parenthesis doesn\'t match. Open count ' + parenthesisOpenCount + ', close count ' + parenthesisCloseCount;
            // }

            return parenthesisOpenCount === parenthesisCloseCount;
        }

        /**
         * Processing query to built a prolog (a05) string
         * @param sql
         * @param isSubquery
         * @returns {string}
         */
        function processQuery(sql, isSubquery) {
            sql = sql.replace(/[\r\n]+/g," ")
            // will work only for 2 level subquery
            var copyPreviousState = resetProcessingGlobalState();
            
            var expressionPartSql = catchErrorMiddleware(fetchExpressionPart, sql, 'Expression part is not valid');
            var searchConditionPartSql = catchErrorMiddleware(fetchSearchConditionPart, sql, 'Search condition is not valid');
            var correlationPartSql = catchErrorMiddleware(fetchCorrelationPart, sql, 'Correlation part is not valid');
            var correlationPartSqlAriString = replaceStrings(correlationPartSql);
    
            // get functions of columns in expression part
            var expressionPartFunctions = fetchColumnFunctions(expressionPartSql);
    
            // if functions on columns is missing
            var prolog = '';
            if (!expressionPartFunctions) {
                prolog = createProlog(expressionPartSql, correlationPartSqlAriString, searchConditionPartSql, isSubquery);
            } else {
                prolog = parseColumnFunctions(sql, expressionPartFunctions.functions, expressionPartFunctions.expression);
            }
            setProcessingGlobalState(copyPreviousState);
            return prolog;
        }
        
        var methods = {

            process: function() {
                var sql = this.sql;
                var match;
                var index = 0;
                while((match = MATCH_BETWEEN_QUOTES_REGEX.exec(sql)) != null) {
                    var quotesExp = match[0];
                    sql = sql.substring(0, index) + sql.substring(index, match.index).toUpperCase() + quotesExp + sql.substring(match.index + match[0].length);
                    index = match.index + match[0].length;
                }
                if (!index) {
                    sql = sql.toUpperCase();
                }
                thiz.finalProlog = processQuery(sql);
                checkParenthesis(thiz.finalProlog);
            }
        };
        angular.extend(SQLToProlog.prototype, AbstractLexer.prototype, methods);

        return SQLToProlog;
    }


})();