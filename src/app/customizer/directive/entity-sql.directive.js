(function() {
    'use strict';

    /**
     *
     */

    function recolorize(prolog) {
        var prologSymbolIndexByParanthesisGrouping = [];
        var prologColorizedArray = [];
        var groupIndex = 1;
        var uniqueGroupIndex = 0;
        var hue = ['red', 'green', 'blue', 'yellow', 'purple', 'orange',  'pink']
        var color = randomColor({luminosity: 'bright', hue: hue[1]});
        var colorsStack = [ color ];

        for (var index = 0; index < prolog.length; index++) {
            if (prolog[index] === '(') {
                groupIndex++;

                uniqueGroupIndex++;
                color = randomColor({luminosity: 'bright', hue: hue[uniqueGroupIndex % hue.length]});
                colorsStack.push(color);
            }

            prologSymbolIndexByParanthesisGrouping.push({ groupIndex: groupIndex, color: color });


            if (prolog[index] === ')') {
                groupIndex--;
                colorsStack.pop();
                color = colorsStack[colorsStack.length - 1]
            }
        }


        groupIndex = 1;

        var colorizedText = '';
        var color = prologSymbolIndexByParanthesisGrouping[0].color;

        for (var index = 0; index < prologSymbolIndexByParanthesisGrouping.length; index++) {

            if (prologSymbolIndexByParanthesisGrouping[index].groupIndex != groupIndex) {
                prologColorizedArray.push({ text: colorizedText, color: color });
                color = prologSymbolIndexByParanthesisGrouping[index].color;
                groupIndex = prologSymbolIndexByParanthesisGrouping[index].groupIndex;
                colorizedText = '';
            }

            colorizedText += prolog[index];
        }

        prologColorizedArray.push({ text: colorizedText, color: color });

        return prologColorizedArray;
    }


    angular.module('customizerApp')
        .directive('entitySql', function resizer($window, $log, SQLToPrologConverter, toastr, $translate) {

            function link(scope, element, attrs) {
    
    
                // var SQL_COMPLEX_SUBQUERIES = 'SELECT \'h\' + X1.PRODPRICE - USER + X1.PRODCOST + X2.QUANTITY - X3.VOLUME - 15 + CURRENT DATE - DAY(X1.PRODPRICE) - CHAR(X1.PRODCOST) + X1.PRODPRICE YEARS * (X1.PRODPRICE /65.8) SECONDS + X1.PRODPRICE ' +
                //     'FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3 ' +
                //     'WHERE NOT X1.PRODPRICE = 200 AND X1.PRODCOST BETWEEN 12 AND 45 ' +
                //     'AND NOT EXISTS ' +
                //     '(' +
                //     'SELECT X1.PRODPRICE+X1.PRODCOST+X2.QUANTITY/3 / DAYS(X2.QUANTITY) FROM EPE.PRODUCTS X1, EPE.SALES X2 WHERE X1.PRODUCTS = 5' +
                //     ') ' +
                //     'OR 16*23 IN (3,4,5) ' +
                //     'OR NOT X1.DISCOUNT LIKE \'Cheap\' AND X1.DISCOUNT IS NOT NULL ' +
                //     'OR X1.PRODPRICE/2 NOT BETWEEN X2.QUANTITY AND X1.DISCOUNT ' +
                //     'OR X1.PRODPRICE*4 NOT IN ' +
                //     '(' +
                //     'SELECT X1.DISCOUNT FROM EPE.PRODUCTS X1' +
                //     ') ' +
                //     'OR X1.PRODPRICE*5 NOT IN ' +
                //     '(' +
                //     'SELECT X1.DISCOUNT FROM EPE.PRODUCTS X1' +
                //     ') ';
                //
                // scope.entity.sql = SQL_COMPLEX_SUBQUERIES;

                // var SQL_COMPLEX_SUBQUERIES = "SELECT 'h'+X1.PRODPRICE - USER + X1.PRODCOST+X2.QUANTITY-X3.VOLUME-15+CURRENT DATE -DAY(X1.PRODPRICE) -CHAR(X1.PRODCOST) + X1.PRODPRICE YEARS * (X1.PRODPRICE / 65.8) SECONDS + X1.PRODPRICE " +
                //     "FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3 WHERE NOT X1.PRODPRICE = 200 AND X1.PRODCOST BETWEEN 12 AND 45 " +
                //     "AND NOT EXISTS (SELECT X1.PRODPRICE+X1.PRODCOST+X2.QUANTITY/3 / DAYS(X2.QUANTITY) FROM EPE.PRODUCTS X1, EPE.SALES X2 WHERE X1.PRODUCTS = 5) " +
                //     "OR 16*23 IN (3,4,5) OR NOT X1.DISCOUNT LIKE 'Cheap' AND X1.DISCOUNT IS NOT NULL " +
                //     "OR X1.PRODPRICE/2 NOT BETWEEN X2.QUANTITY AND X1.DISCOUNT OR X1.PRODPRICE*4 NOT IN (SELECT X1.DISCOUNT FROM EPE.PRODUCTS X1) " +
                //     "OR X1.PRODPRICE*5 NOT IN (SELECT X1.DISCOUNT FROM EPE.PRODUCTS X1)";
                //
                // scope.entity.sql = SQL_COMPLEX_SUBQUERIES;

                // var SQL_COUNT_COMPLEX = "SELECT MAX('h'+X1.PRODPRICE - USER + X1.PRODCOST+X2.QUANTITY-X3.VOLUME15+CURRENT DATE -DAY(X1.PRODPRICE) -CHAR(X1.PRODCOST) + X1.PRODPRICE YEARS *(X1.PRODPRICE / 65.8) SECONDS) + AVG(X1.PRODPRICE) + COUNT(*) - COUNT(DISTINCTX1.PRODPRICE) " +
                //     "FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3 " +
                //     "WHERE X1.PRODPRICE = 200 AND X1.PRODCOST BETWEEN 12 AND 45 AND NOT EXISTS(SELECT X1.PROPRICE FROM EPE.PRODUCTS X1)"
                //
                // scope.entity.sql = SQL_COUNT_COMPLEX;

                $translate(['DIRECTIVE_ENTITY_SQL_SUCCESSFULLY_SAVED', 'DIRECTIVE_ENTITY_SQL_SUCCESSFULLY_SAVED_TITLE']).then(function (translations) {
                    scope.translations = translations;
                });

                scope.onBlur = function() {

                };
                
                scope.onSaveSql = function () {
                    var converter = new SQLToPrologConverter(scope.entity.sql);
    
                    try {
                        converter.process();
                        scope.prolog = converter.finalProlog;



                        scope.prologColorizedArray = recolorize(converter.finalProlog);
                        scope.entity.dbcommand = converter.finalProlog;
                        toastr.success(scope.translations['DIRECTIVE_ENTITY_SQL_SUCCESSFULLY_SAVED'], scope.translations['DIRECTIVE_ENTITY_SQL_SUCCESSFULLY_SAVED_TITLE']);
                    } catch (e) {
                        console.error(e);
                        toastr.error(e, 'Saved');
                    }
                }

                scope.recolorize = function() {
                    scope.prologColorizedArray = recolorize(scope.entity.dbcommand);
                }

            }

            return {
                scope : {
                    entity : '='
                },
                restrict: 'E',
                link : link,
                templateUrl : 'app/customizer/directive/entity-sql.template.html'
            };
        });
})();