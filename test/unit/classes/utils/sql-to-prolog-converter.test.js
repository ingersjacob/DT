(function() {
    'use strict';

    var CONSTANTS;
    var LANGUAGE;
    var SQLToPrologConverter;


    describe('SQLToPrologConverter test', function() {

        var WRONG_SQL_SAME_CORRELATION_VARIABLE = 'SELECT X1.PRODPRICE FROM EPE.PRODUCTS X1, EPE.PEOPLE X1';
        var WRONG_SQL_EXP = 'SELECT  MAX(X1.PRODPRICE)  +X1.QUANTITY * 3  FROM EPE.SOME_STUFF X1';
        var WRONG_SQL_EXP_1 = 'SELECT MAX(X1.PRODPRICE +X1.QUANTITY * 3) and MAX(X1.PRODPRICE +X1.QUANTITY * 3) + AVG(X1.PRODPRICE) + MAX(X1.PRODPRICE +X1.QUANTITY * 3) + \'A\' + X1.QUANTITY * 3  FROM EPE.SOME_STUFF X1';
        var WRONG_SQL_MISSED_CORRELATION_VARIABLE = 'SELECT X1.PRODPRICE FROM SOME_STUFF';
        var WRONG_SQL_MISSED_EXPRESSION = 'SELECT  FROM SEPE.PRODUCTS X1';
        var WRONG_SAL_EXPRESSION_ASTRIX = 'SELECT * FROM EPE.PRODUCTS X1';

        var SQL_SIMPLE = 'SELECT X1.PRODPRICE FROM EPE.PRODUCTS X1';
        var SQL_EXP_SIMPLE = 'SELECT X1.PRODPRICE + X1.OFFPRICE FROM EPE.PRODUCTS X1';
        var SQL_EXP_SIMPLE_DOUBLE_CORR = 'SELECT X1.PRODPRICE + X2.OFFPRICE FROM EPE.PRODUCTS X1, EPE.PEOPLE X2';
        var SAL_EXP_INSENSITIVE_VARIABLES = 'SELECT x1.aa + X2.bb - x3.cc FROM EPE.DATA X1, EDE.ABS x2, ESE.SS X3';
        var SQL_EXPRESSION_AVG = 'SELECT AVG(X1.PRODPRICE) FROM EPE.PRODUCTS X1';
        var SQL_EXPRESSION_SUM = 'SELECT SUM(X1.PRODPRICE) FROM EPE.PRODUCTS X1';
        var SQL_EXPRESSION_MIN = 'SELECT MIN(X1.PRODPRICE) FROM EPE.PRODUCTS X1';
        var SQL_EXPRESSION_MAX = 'SELECT MAX(X1.PRODPRICE) FROM EPE.PRODUCTS X1';
        var SQL_EXPRESSION_MAX_ALL = 'SELECT MAX(ALL X1.PRODPRICE) FROM EPE.PRODUCTS X1';
    
    
        var SQL_EXPRESSION_COUNT = 'SELECT COUNT(*) FROM EPE.PRODUCTS X1';
        var SQL_EXPRESSION_COUNT_DOUBLE = 'SELECT COUNT(*) + COUNT(*)/2 FROM EPE.PRODUCTS X1';
        var SQL_EXPRESSION_COUNT_WITH_DISTINCT = 'SELECT COUNT(DISTINCT X1.PRODPRICE) FROM EPE.PRODUCTS X1';
        var SQL_EXPRESSION_COUNT_CONTAIN_EXPRESSION = 'SELECT COUNT(DISTINCT X1.PRODPRICE * 2) FROM EPE.PRODUCTS X1';
        
        var SQL_EXP_STRING = 'SELECT X1.PRODPRICE + X1.OFFPRICE - \'home SWEET home 5 # /*\' FROM EPE.PRODUCTS X1';
        var SQL_EXP_FUNC_COMPLEX = 'SELECT X1.PRODPRICE + X1.OFFPRICE - DAYS(X1.DAYS) / (X1.OFFPRICE + X1.OFFPRICE*3/ 100) MONTHS - X1.OFFPRICE DAYS FROM EPE.PRODUCTS X1';
        var SQL_EXP_FUNC_CHAR = 'SELECT X1.PRODPRICE + X1.OFFPRICE - CHAR(X1.PRODPRICE, ISO) / CHAR(X1.OFFPRICE) FROM EPE.PRODUCTS X1';
        var SQL_EXP_USER_CURRENT_DATE = 'SELECT USER + CURRENT DATE - CURRENT TIME / CURRENT TIMESTAMP FROM EPE.PRODUCTS X1';
        var SQL_ARITHMETIC_1 = 'SELECT (X1.PRODPRICE*4 +X1.QUANTITY*2)/2 FROM EPE.PRODUCTS X1';
        var SQL_ARITHMETIC_2 = 'SELECT X1.PRODPRICE+10 FROM EPE.PRODUCTS X1';
        var SQL_LABELED_DURATION_1 = 'SELECT X1.ENDD-X1.STARTD DAYS FROM EPE.PROJECT X1';
        var SQL_LABELED_DURATION_2 = 'SELECT X1.ENDD YEARS -X1.STARTD FROM EPE.PROJECT X1';
        var SQL_LABELED_DURATION_3 = 'SELECT (X1.ENDD-X1.STARTD) MONTHS FROM EPE.PROJECT X1';

        var SQL_10 = 'SELECT * FROM EPE.PRODUCTS X1 WHERE NOT predicate_1 AND predicate_2 AND  NOT   predicate_3 OR predicate_or_4 OR NOT predicate_5 AND predicate_6 or predicate_7 Or predicate_8 OR predicate_9';
        var SQL_13 = 'SELECT * FROM EPE.PRODUCTS X1 WHERE predicate_1 between predicate_2 AND  predicate_3 and predicate_4 between predicate_5 AND  predicate_6';
        var SQL_14 = 'SELECT * FROM EPE.PRODUCTS X1 WHERE predicate_1 and predicate_2 AND not predicate_3    oR  predicate_4 or not  predicate_5 AND  predicate_6  or predicate_7 or predicate_8   or predicate_9';
    
        var SQL_WHERE_BETWEEN = 'SELECT X1.predicate_1 FROM EPE.PRODUCTS X1 WHERE X1.predicate_1 between predicate_2 AND  predicate_3';
        var SQL_WHERE_BETWEEN_1 = 'SELECT X1.predicate_1 FROM EPE.PRODUCTS X1 WHERE X1.predicate_1 between 1 AND  2';
        var SQL_WHERE_NOT_BETWEEN = 'SELECT X1.predicate_1 FROM EPE.PRODUCTS X1 WHERE X1.predicate_1 not between predicate_2 AND  predicate_3';
        

        var SQL_EXISTS_SIMPLE = 'SELECT X1.predicate FROM EPE.PRODUCTS X1 WHERE X1.predicate_1 and X1.predicate_2 EXISTS (SELECT * FROM EPE.BLABA B1 WHERE X1 > 1)  ';
        
        var SQL_16 = 'SELECT * FROM EPE.PRODUCTS X1 WHERE predicate_1  in  \'A\' and   \'B\'   predicate_1  in  1 and   10';
        var SQL_17 = 'SELECT * FROM EPE.PRODUCTS X1 WHERE predicate_1  not in  1 and   10';

        var SQL_WHERE_IS_NULL = 'SELECT X1.COLUMN FROM EPE.PRODUCTS X1 WHERE X1.COLUMN    is   NuLL';
        var SQL_WHERE_IS_NOT_NULL = 'SELECT X1.COLUMN FROM EPE.PRODUCTS X1 WHERE X1.COLUMN    is Not NULL';
    
        var SQL_WHERE_LIKE_OR_NOT_LIKE = 'SELECT X1.COLUMN FROM EPE.PRODUCTS X1 WHERE X1.COLUMN1 like \'A\' and X1.COLUMN1 is NULL or X1.COLUMN1 not like \'B\'';
        
        var SQL_WHERE_IN_AND_NOT_IN = 'SELECT X1.COLUMN FROM EPE.PRODUCTS X1 WHERE X1.COLUMN iN  \'A\' and  \'B\' and X1.COLUMN Not  IN    1,2   ,3';
        var SQL_WHERE_IN_WITH_BRACKET = 'SELECT X1.COLUMN FROM EPE.PRODUCTS X1 WHERE X1.COLUMN IN    (1,2   ,3)';
        var SQL_WHERE_NOT_EQUAL = 'SELECT X1.ONE - X1.TWO FROM EPE.PRODUCTS X1 WHERE X1.ONE <> X1.TWO';
        
        var SQL_EXP_WHERE_NOT_EQUAL_AND_NOT_NULL = 'SELECT X1.ONE - X1.TWO FROM EPE.PRODUCTS X1, EPE.USERS X2 WHERE X1.ONE <> X1.TWO and X2.NAME not NULL';

        var SQL_24 = 'SELECT X1.PRODPRICE+100 FROM EPE.PRODUCTS X1';
        var SQL_25 = 'SELECT X1.PRODPRICE+X1.QUANTITY FROM EPE.PRODUCTS X1';
        var SQL_26 = 'SELECT X1.PRODNUM FROM EPE.PRODUCTS X1 WHERE X1.PRODNUM = 150';

        var SQL_27 = 'SELECT DAYS(X1.PRODPRICE) FROM EPE.PRODUCTS X1';
        var SQL_28 = 'SELECT X1.QUANTITY+X1.QUANTITY FROM EPE.PRODUCTS X1';
        var SQL_29 = 'SELECT X1.PRODPRICE + X1.QUANTITY - DAYS(X1.DISCOUNT) FROM EPE.PRODUCTS X1';

        var SQL_30 = 'SELECT (25 + 10)/3 FROM EPE.PRODUCTS X1';
        var SQL_31 = 'SELECT X1."CURRENT DATE" FROM EPE.PROJECT X1';

        var SQL_32 = 'SELECT (DAYS(X1.ENDD)-DAYS(X1.STARTD)) FROM EPE.PROJECT X1';
        var SQL_33 = 'SELECT CHAR(X1.PRODPRICE) FROM EPE.PROJECT X1';
        var SQL_34 = 'SELECT CHAR(X1.PRODPRICE,ISO) FROM EPE.PROJECT X1';

        var SQL_35 = 'SELECT MONTH(X1.PRODPRICE + 2 – 2 * X1.PRODPRICE) FROM EPE.PROJECT X1';
        var SQL_36 = 'SELECT (X1.PRODPRICE*4 +X1.QUANTITY*2)/2 FROM EPE.PRODUCTS X1';

        var SQL_37 = 'SELECT (YEAR(CURRENT DATE) - YEAR(X1.STARTD)) FROM EPE.PROJECT X1';
        var SQL_38 = 'SELECT X1.ENDD-X1.STARTD DAYS FROM EPE.PRODUCTS X1';
        var SQL_39 = 'SELECT X1.ENDD YEARS -X1.STARTD FROM EPE.PRODUCTS X1';

        var SQL_40 = 'SELECT (X1.ENDD-X1.STARTD) MONTHS FROM EPE.PRODUCTS X1';


        var SQL_41 = 'SELECT AVG(X1.PRODPRICE) FROM EPE.PRODUCTS X1';
        var SQL_42 = 'SELECT MAX(X1.PRODPRICE +X1.QUANTITY * 3) FROM EPE.PRODUCTS X1';
        var SQL_43 = 'SELECT MAX(X1.PRODPRICE +X1.QUANTITY * 3) + AVG( 1 + 1) FROM EPE.PRODUCTS X1';

        var SQL_44 = 'SELECT MAX(AVG(X1.PRODPRICE +X1.QUANTITY * 3)) FROM EPE.PRODUCTS X1';
        var SQL_45 = 'SELECT MAX(ALL X1.PRODPRICE +X1.QUANTITY * 3) FROM EPE.PRODUCTS X1';
        var SQL_46 = 'SELECT COUNT(*) FROM EPE.PRODUCTS X1';
        var SQL_47 = 'SELECT COUNT(*) + COUNT(*)/2 FROM EPE.PRODUCTS X1';

        var SQL_48 = 'SELECT COUNT(DISTINCT X1.PRODPRICE) FROM EPE.PRODUCTS X1';
        var SQL_CORRELATION = 'SELECT X1.PRODPRICE + X1.QUANTITY – X3.VOLUME FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3';
        var SQL_CORRELATION_2 = 'SELECT X1.PRODPRICE + X2.QUANTITY – X3.VOLUME FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3';
        var SQL_50 = 'SELECT X1.PRODPRICE+100 FROM EPE.PRODUCTS X1 WHERE X1.PRODPRICE = 1';

        var SQL_51 = 'SELECT X1.QUANTITY FROM EPE.SALES X1, EPE.PRODUCTS X2 WHERE X2.PRODGRP = \'MECHANICAL\' AND X1.PRODNO = X2.PRODNUM';
        var SQL_52 = 'SELECT X1.NAME FROM EPE.STAFF X1, EPE.SALES X2 WHERE X1.ID = X2.SALESREPNO';

        var SQL_53 = 'SELECT MAX(\'h\'+X1.PRODPRICE - USER + X1.PRODCOST+X2.QUANTITY-X3.VOLUME-15+CURRENT DATE - DAY(X1.PRODPRICE) -CHAR(X1.PRODCOST) + X1.PRODPRICE YEARS *(X1.PRODPRICE / 65.8) SECONDS) +AVG(X1.PRODPRICE) + COUNT(*) - COUNT(DISTINCT X1.PRODPRICE) FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3 WHERE X1.PRODPRICE = 200';
        var SQL_54 = 'SELECT MAX(X1.PRODPRICE) +X1.QUANTITY * 3 FROM ROM EPE.PRODUCTS X1';


        var SQL_55 = 'SELECT X1.PRICE MINUTES FROM EPE.PRODUCTS X1';
        var SQL_56 = 'SELECT (X1.PRICE +  4) MINUTES FROM EPE.PRODUCTS X1';
        var SQL_57 = 'SELECT X1.PRICE+4 days FROM EPE.PRODUCTS X1';

        //error 20
        var SQL_58 = 'SELECT \'h\'+X1.PRODPRICE - X1.USER + X1.PRODCOST+X2.QUANTITY-X3.VOLUME-15+CURRENT DATE - DAY(X1.PRODPRICE) -CHAR(X1.PRODCOST) + X1.PRODPRICE YEARS * (X1.PRODPRICE / 65.8) SECONDS + X1.PRODPRICE FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3';
        //error 19
        var SQL_59 = 'SELECT \'h\'+X1.PRODPRICE - USER + X1.PRODCOST+X2.QUANTITY-X3.VOLUME-15+CURRENT DATE - DAY(X1.PRODPRICE) -CHAR(X1.PRODCOST) + X1.PRODPRICE YEARS * (X1.PRODPRICE / 65.8) SECONDS +X1.PRODPRICE FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3 WHERE NOT X1.PRODPRICE = 200 AND X1.PRODCOST BETWEEN 12 AND 45 OR 16*23 IN (3,4,5) OR NOT X1.DISCOUNT LIKE \'Cheap\' AND X1.DISCOUNT IS NOT NULL OR X1.PRODPRICE/2 NOT BETWEEN X2.QUANTITY AND X1.DISCOUNT';
        //error 18
        var SQL_60 = 'SELECT \'h\'+X1.PRODPRICE - USER + X1.PRODCOST+X2.QUANTITY-X3.VOLUME-15+CURRENT DATE - DAY(X1.PRODPRICE) -CHAR(X1.PRODCOST) + X1.PRODPRICE YEARS * (X1.PRODPRICE / 65.8) SECONDS + X1.PRODPRICE FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3 WHERE NOT X1.PRODPRICE = 200 AND X1.PRODCOST BETWEEN 12 AND 45 OR 16*23 IN (3,4,5) OR NOT X1.DISCOUNT LIKE \'Cheap\'';
        //error 17
        var SQL_61 = 'SELECT (X1.PRODCOST) + X1.PRODPRICE YEARS * (X1.PRODPRICE / 65.8) SECONDS + X1.PRODPRICE FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3 WHERE NOT X1.PRODPRICE = 200 AND X1.PRODCOST BETWEEN 12 AND 45 OR 16*23 IN (3,4,5)';
        //error 16
        var SQL_62 = 'SELECT \'h\'+X1.PRODPRICE - USER + X1.PRODCOST+X2.QUANTITY-X3.VOLUME-15+CURRENT DATE - DAY(X1.PRODPRICE) -CHAR(X1.PRODCOST) + X1.PRODPRICE YEARS * (X1.PRODPRICE / 65.8) SECONDS + X1.PRODPRICE FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3 WHERE NOT X1.PRODPRICE = 200 AND X1.PRODCOST BETWEEN 12 AND 45 AND NOT EXISTS (SELECT X1.PRODPRICE+X1.PRODCOST+X2.QUANTITY/3 / DAYS(X2.QUANTITY) FROM EPE.PRODUCTS X1, EPE.SALES X2 WHERE X1.PRODUCTS = 5)';
       //error 15
        var SQL_63 = 'SELECT  \'h\'+X1.PRODPRICE - USER + X1.PRODCOST+X2.QUANTITY-X3.VOLUME-15+CURRENT DATE - DAY(X1.PRODPRICE) -CHAR(X1.PRODCOST) + X1.PRODPRICE YEARS * (X1.PRODPRICE / 65.8) SECONDS + X1.PRODPRICE FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3 WHERE NOT X1.PRODPRICE = 200 AND X1.PRODCOST BETWEEN 12 AND 45';
       //error 14
        var SQL_64 = 'SELECT \'h\'+X1.PRODPRICE - USER + X1.PRODCOST+X2.QUANTITY-X3.VOLUME-15+CURRENT DATE - DAY(X1.PRODPRICE) -CHAR(X1.PRODCOST) + X1.PRODPRICE YEARS * (X1.PRODPRICE / 65.8) SECONDS + X1.PRODPRICE FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3 ';
        
        var SQL_COMPLEX = 'SELECT \'h\'+X1.PRODPRICE - USER + X1.PRODCOST+X2.QUANTITY-X3.VOLUME-15+CURRENT DATE -DAY(X1.PRODPRICE) -CHAR(X1.PRODCOST) + X1.PRODPRICE YEARS * (X1.PRODPRICE / 65.8) SECONDS + X1.PRODPRICE FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3 WHERE NOT X1.PRODPRICE = 200 AND X1.PRODCOST BETWEEN 12 AND 45 OR 16*23 IN (3,4,5) OR NOT X1.DISCOUNT LIKE \'Cheap\' AND X1.DISCOUNT IS NOT NULL OR X1.PRODPRICE/2 NOT BETWEEN X2.QUANTITY AND X1.DISCOUNT OR X1.PRODPRICE*4 NOT IN (1,2,3.5) OR X1.PRODPRICE*5 NOT IN (\'A\',\'b\')'
        var SQL_COMPLEX_EXPRESSION = 'SELECT MAX(\'h\'+X1.PRODPRICE - USER + X1.PRODCOST+X2.QUANTITY-X3.VOLUME15+CURRENT DATE -DAY(X1.PRODPRICE) -CHAR(X1.PRODCOST) + X1.PRODPRICE YEARS *(X1.PRODPRICE / 65.8) SECONDS) + AVG(X1.PRODPRICE) + COUNT(*) - COUNT(DISTINCT X1.PRODPRICE) FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3 WHERE X1.PRODPRICE = 200 '
        var SQL_COMPLEX_SUBQUERIES = 'SELECT \'h\' + X1.PRODPRICE - USER + X1.PRODCOST + X2.QUANTITY - X3.VOLUME - 15 + CURRENT DATE - DAY(X1.PRODPRICE) - CHAR(X1.PRODCOST) + X1.PRODPRICE YEARS * (X1.PRODPRICE /65.8) SECONDS + X1.PRODPRICE ' +
            'FROM EPE.PRODUCTS X1, EPE.SALES X2, PRODUCTION.DATA X3 ' +
            'WHERE NOT X1.PRODPRICE = 200 AND X1.PRODCOST BETWEEN 12 AND 45 ' +
            'AND NOT EXISTS ' +
            '(' +
            'SELECT X1.PRODPRICE+X1.PRODCOST+X2.QUANTITY/3 / DAYS(X2.QUANTITY) FROM EPE.PRODUCTS X1, EPE.SALES X2 WHERE X1.PRODUCTS = 5' +
            ') ' +
            'OR 16*23 IN (3,4,5) ' +
            'OR NOT X1.DISCOUNT LIKE \'Cheap\' AND X1.DISCOUNT IS NOT NULL ' +
            'OR X1.PRODPRICE/2 NOT BETWEEN X2.QUANTITY AND X1.DISCOUNT ' +
            'OR X1.PRODPRICE*4 NOT IN ' +
            '(' +
            'SELECT X1.DISCOUNT FROM EPE.PRODUCTS X1' +
            ') ' +
            'OR X1.PRODPRICE*5 NOT IN ' +
            '(' +
            'SELECT X1.DISCOUNT FROM EPE.PRODUCTS X1' +
            ') ';

        var SQL_EXPRESSION_COMMA_AS_STRING = 'SELECT X1.PRODPRICE + \',\' FROM EPE.PRODUCTS X1';
        var SQL_EXPRESSION_COMMA_AS_SEPARATOR = 'SELECT X1.PRODPRICE , X1.DATA FROM EPE.PRODUCTS X1';
        
        var SQL_SUBQUERY_IN = 'SELECT x1.data FROM epe.products x1 WHERE x1.data + 2 IN (SELECT X2.RECORD FROM EPE.show x2 where x2.record = 2)';
        var SQL_SUBQUERY_IN_AND = 'SELECT x1.data FROM epe.products x1 WHERE x1.data + 2 > 10 AND IN (SELECT X2.RECORD FROM EPE.show x2 where x2.record = 2)';
        var SQL_SUBQUERY_IN_DOUBLE = 'SELECT x1.data FROM epe.products x1 WHERE x1.data + 2 NOT IN (SELECT X2.RECORD FROM EPE.show x2 where x2.record = 2) AND x1.data - 2 IN (SELECT X2.RECORD FROM EPE.show x2 where x2.record = 2)';
        var SQL_SUBQUERY_EXISTS = 'SELECT X1.PRODPRICE FROM EPE.PRODUCTS X1 WHERE NOT X1.PRODPRICE = 200 AND X1.PRODCOST BETWEEN 12 AND 45 AND NOT EXISTS (SELECT X1.PRODPRICE+X1.PRODCOST+X2.QUANTITY/3 / DAYS(X2.QUANTITY) FROM EPE.PRODUCTS X1, EPE.SALES X2 WHERE X1.PRODUCTS = 5) OR 16*23 IN (3,4,5) OR NOT X1.DISCOUNT LIKE \'Cheap\' AND X1.DISCOUNT IS NOT NULL OR X1.PRODPRICE/2 NOT BETWEEN X2.QUANTITY AND X1.DISCOUNT OR X1.PRODPRICE*4 NOT IN (SELECT X1.DISCOUNT FROM EPE.PRODUCTS X1) OR X1.PRODPRICE*5 NOT IN (SELECT X1.DISCOUNT FROM EPE.PRODUCTS X1)';
        
        var SQL_SIMPLE_SENSITIVE = 'SELECT X2.RECORD FROM EPE.show x2 where x2.RECORD = 2';
        var SQL_SIMPLE_ARI = "SELECT X1.QUANTITY FROM EPE.SALES X1, EPE.PRODUCTS X2 WHERE X2.PRODGRP = 'MECHANICAL' AND X1.PRODNO = X2.PRODNUM";
        var SQL_SIMPLE_ARI2 = "SELECT X1.URL FROM VOLVO.VTB X1 WHERE X1.QWORD='_how' AND X1.FOCUS='_call' AND X1.OPERATION='_make'";

        var PROLOG_2 = 'relation($EPE$,$PRODUCTS$,[])';
        var PROLOG_3 = 'relation($EPE$,$PRODUCTS$,[$PRODPRICE$=_0000,$OFFPRICE$=_0001])';
        var PROLOG_4 = 'relation($EPE$,$PEOPLE$,[$OFFPRICE$=_0001])';

        // Load your module.
        beforeEach(function() {
            module('customizerApp', function($translateProvider) {
                $translateProvider.translations('en', {});
            });

            inject(function(_SQLToPrologConverter_) {

                SQLToPrologConverter = _SQLToPrologConverter_;


            });
        });

        afterEach(function() {});

        
        it('ari_string should work properly in search condition', function () {
           var sut = new SQLToPrologConverter(SQL_SIMPLE_ARI);
           sut.process();
           expect(sut.finalProlog).toEqual('_0000,exist(_0001,exist(_0002,exist(_0003,(relation($EPE$,$SALES$,[$QUANTITY$ = _0000,$PRODNO$ = _0002]) & relation($EPE$,$PRODUCTS$,[$PRODGRP$ = _0001,$PRODNUM$ = _0003])) & (_0001 = ari_string($MECHANICAL$)) & _0002 = _0003)))');
           
           sut = new SQLToPrologConverter(SQL_SIMPLE_ARI2);
           sut.process();
           expect(sut.finalProlog).toEqual('_0000,exist(_0001,exist(_0002,exist(_0003,relation($VOLVO$,$VTB$,[$URL$ = _0000,$QWORD$ = _0001,$FOCUS$ = _0002,$OPERATION$ = _0003]) & ((_0001=ari_string($_how$)) & _0002=ari_string($_call$)) & _0003=ari_string($_make$))))');
        });
        
        it ('complex sql should process correctly', function () {
            var sut = new SQLToPrologConverter(SQL_COMPLEX_SUBQUERIES);
            sut.process();
            expect(sut.finalProlog).toEqual
            ('_000f,' +
            'exist(_0000,' +
                'exist(_0001,' +
                    'exist(_0002,' +
                        'exist(_0003,' +
                            'exist(_000e,' +
                                'exist(_0004,' +
                                    '(' +
                                        '(' +
                                            'relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000,$PRODCOST$ = _0001,$DISCOUNT$ = _000e]) ' +
                                            '& relation($EPE$,$SALES$,[$QUANTITY$ = _0002]) ' +
                                            '& relation($PRODUCTION$,$DATA$,[$VOLUME$ = _0003])' +
                                        ')' +
                                        ' & ' +
                                        '(' +
                                            '(' +
                                                '(' +
                                                    '(' +
                                                        '(' +
                                                            '(' +
                                                                '(' +
                                                                    '(' +
                                                                        '(' +
                                                                            '(^ _0000 = 200) & _0001 >= 12 & _0001 <= 45' +
                                                                        ')' +
                                                                    ') ' +
                                                                    '& ^ ' +
                                                                    'exists(_000d,' +
                                                                        'exist(_0009,' +
                                                                            'exist(_000a,' +
                                                                                'exist(_000b,' +
                                                                                    'exist(_000c,' +
                                                                                        '(' +
                                                                                            '(' +
                                                                                                'relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0009,$PRODCOST$ = _000a,$PRODUCTS$ = _000c])' +
                                                                                                ' & ' +
                                                                                                'relation($EPE$,$SALES$,[$QUANTITY$ = _000b])' +
                                                                                            ')' +
                                                                                            ' & ' +
                                                                                            '_000c = 5' +
                                                                                        ')' +
                                                                                        ' & ' +
                                                                                        '_000d = _0009 + _000a + _000b / 3 / days(_000b)' +
                                                                                    ')' +
                                                                                ')' +
                                                                            ')' +
                                                                        ')' +
                                                                    ')' +
                                                                ') ' +
                                                                '! in(_0004,[3,4,5])' +
                                                                ' & ' +
                                                                '_0004 = 16*23' +
                                                            ') ' +
                                                            '! ^ like(_000e,ari_string($Cheap$))' +
                                                        ')' +
                                                        ' & _000e ^= null' +
                                                        ')' +
                                                        ' ! _0000/2 < _0002 ! _0000/2 > _000e' +
                                                    ')' +
                                                ') ' +
                                                '! ^ in(_0000*4,set(_0006,exist(_0005,relation($EPE$,$PRODUCTS$,[$DISCOUNT$ = _0005]) & _0006 = _0005)))' +
                                            ') ' +
                                            '! ^ in(_0000*5,set(_0008,exist(_0007,relation($EPE$,$PRODUCTS$,[$DISCOUNT$ = _0007]) & _0008 = _0007)))' +
                                        ')' +
                                        ' & ' +
                                        '_000f = ari_string($h$) + _0000 - user + _0001 + _0002 - _0003 - 15 + \'current date\' - day(_0000) - char(_0001,[]) + years(_0000) * seconds(_0000 / 65.8) + _0000' +
                                    ')' +
                                ')' +
                            ')' +
                        ')' +
                    ')' +
                ')'
            );
        });
        
        it('expression comma test', function () {
            var sut = new SQLToPrologConverter(SQL_EXPRESSION_COMMA_AS_SEPARATOR);
            var error;
            try {
                sut.process();
            } catch (e) {
                error = e;
            }
            expect(error).toEqual('The select statement can return only a single column or single expression');
            
            
            sut = new SQLToPrologConverter(SQL_EXPRESSION_COMMA_AS_STRING);
            sut.process();
            expect(sut.finalProlog).toEqual('_0001,exist(_0000,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000]) & _0001 = _0000 + ari_string($,$))');
            
        });

        it('SQLToPrologConverter must convert simple sql', function() {

            var sut = new SQLToPrologConverter(SQL_SIMPLE);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000])');
        });

        it('sql processing expect throw exception ', function() {

            var sut = new SQLToPrologConverter(WRONG_SQL_SAME_CORRELATION_VARIABLE);
            var thrown;


            try {
                sut.process();
            } catch (e) {
                thrown = e;
            }
            expect(thrown).toEqual('A correlation name can only point to one table.');

            thrown = '';
            sut = new SQLToPrologConverter(WRONG_SQL_MISSED_CORRELATION_VARIABLE);
            try {
                sut.process();
            } catch (e) {
                thrown = e;
            }
            expect(thrown).toEqual('There must be at least one db-name.table-name correlation name after FROM clause.');
    
    
            sut = new SQLToPrologConverter(WRONG_SQL_MISSED_EXPRESSION);
            thrown = '';
            try {
                sut.process();
            } catch (e) {
                thrown = e;
            }
            expect(thrown).toEqual('You need to define what to select between the SELECT and FROM clauses');
    
    
            sut = new SQLToPrologConverter(WRONG_SAL_EXPRESSION_ASTRIX);
            thrown = '';
            try {
                sut.process();
            } catch (e) {
                thrown = e;
            }
            expect(thrown).toEqual('The select statement can return only a single column or single expression');
    
            sut = new SQLToPrologConverter(WRONG_SQL_EXP);
            thrown = '';
            try {
                sut.process();
            } catch (e) {
                thrown = e;
            }
            expect(thrown).toEqual('You may not mix column functions, e.g. AVG/MAX/MIN/SUM/COUNT, and column references, e.g. X1.PRODUCTS, in the same expression');
            expect(sut.finalProlog).toEqual('');
    
    
            sut = new SQLToPrologConverter(WRONG_SQL_EXP_1);
            thrown = '';
            try {
                sut.process();
            } catch (e) {
                thrown = e;
            }
            expect(thrown).toEqual('You may not mix column functions, e.g. AVG/MAX/MIN/SUM/COUNT, and column references, e.g. X1.PRODUCTS, in the same expression');
            expect(sut.finalProlog).toEqual('');
    
            // TODO handle error sql syntax IN without variable
            // sut = new SQLToPrologConverter(SQL_SUBQUERY_IN_AND);
            // sut.process();
            // expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$DATA$ = _0000]) & (^ in(_0000 + 2,set(_0001,relation($EPE$,$SHOW$,[$RECORD$ = _0001]) & _0001 = 2))) & in(_0000 - 2,set(_0003,relation($EPE$,$SHOW$,[$RECORD$ = _0003]) & _0003 = 2))');
    
        });

        it('must parse expression right', function() {

            var sut = new SQLToPrologConverter(SQL_SIMPLE);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000])');

            sut = new SQLToPrologConverter(SQL_EXPRESSION_AVG);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,_0000 = avg(bag(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0001])))');

            sut = new SQLToPrologConverter(SQL_EXPRESSION_SUM);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,_0000 = sum(bag(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0001])))');

            sut = new SQLToPrologConverter(SQL_EXPRESSION_MIN);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,_0000 = min(bag(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0001])))');

            sut = new SQLToPrologConverter(SQL_EXPRESSION_MAX);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,_0000 = max(bag(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0001])))');

            sut = new SQLToPrologConverter(SQL_EXPRESSION_MAX_ALL);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,_0000 = max(bag(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0001])))');
    
            
            sut = new SQLToPrologConverter(SQL_EXPRESSION_COUNT);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,_0000 = count(set(_0001,relation($EPE$,$PRODUCTS$,[$*$ = _0001])))');

            sut = new SQLToPrologConverter(SQL_EXPRESSION_COUNT_DOUBLE);
            sut.process();
            expect(sut.finalProlog).toEqual('_0006,exist(_0000,exist(_0001,(_0000 = count(set(_0002,relation($EPE$,$PRODUCTS$,[$*$ = _0002]))) & _0001 = count(set(_0004,relation($EPE$,$PRODUCTS$,[$*$ = _0004])))) & _0006 = _0000 + _0001 / 2))');

            sut = new SQLToPrologConverter(SQL_EXPRESSION_COUNT_WITH_DISTINCT);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,_0000 = count(set(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0001])))');


            sut = new SQLToPrologConverter(SQL_EXPRESSION_COUNT_CONTAIN_EXPRESSION);
            try {
                sut.process();
            } catch (e) {
                expect(e).toEqual('The COUNT function cannot contain any expression.');
            }
    
    
    
            sut = new SQLToPrologConverter(SQL_EXP_SIMPLE);
            sut.process();
            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000,$OFFPRICE$ = _0001]) & _0002 = _0000 + _0001))');

            sut = new SQLToPrologConverter(SQL_EXP_STRING);
            sut.process();
            //TODO check ari_string whitespaces
            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000,$OFFPRICE$ = _0001]) & _0002 = _0000 + _0001 - ari_string($home SWEET home 5 # / * $)))');
            
            
            sut = new SQLToPrologConverter(SQL_EXP_FUNC_COMPLEX);
            sut.process();
            expect(sut.finalProlog).toEqual('_0003,exist(_0000,exist(_0001,exist(_0002,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000,$OFFPRICE$ = _0001,$DAYS$ = _0002]) & _0003 = _0000 + _0001 - days(_0002) / months(_0001 + _0001 * 3 / 100) - days(_0001))))');
            
            sut = new SQLToPrologConverter(SQL_EXP_FUNC_CHAR);
            sut.process();
            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000,$OFFPRICE$ = _0001]) & _0002 = _0000 + _0001 - char(_0000,\'ISO\') / char(_0001,[])))');

            sut = new SQLToPrologConverter(SQL_EXP_USER_CURRENT_DATE);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[]) & _0000 = USER + \'current date\' - \'current time\' / \'current timestamp\'');
            
            sut = new SQLToPrologConverter(SQL_ARITHMETIC_1);
            sut.process();
            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000,$QUANTITY$ = _0001]) & _0002 = (_0000 * 4 + _0001 * 2) / 2))');
            
            sut = new SQLToPrologConverter(SQL_ARITHMETIC_2);
            sut.process();
            expect(sut.finalProlog).toEqual('_0001,exist(_0000,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000]) & _0001 = _0000 + 10)');
            
            sut = new SQLToPrologConverter(SQL_LABELED_DURATION_1);
            sut.process();
            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,relation($EPE$,$PROJECT$,[$ENDD$ = _0000,$STARTD$ = _0001]) & _0002 = _0000 - days(_0001)))');
            
            sut = new SQLToPrologConverter(SQL_LABELED_DURATION_2);
            sut.process();
            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,relation($EPE$,$PROJECT$,[$ENDD$ = _0000,$STARTD$ = _0001]) & _0002 = years(_0000) - _0001))');
            
            sut = new SQLToPrologConverter(SQL_LABELED_DURATION_3);
            sut.process();
            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,relation($EPE$,$PROJECT$,[$ENDD$ = _0000,$STARTD$ = _0001]) & _0002 = months(_0000 - _0001)))');
            
            
            
        });

        it('must parse search condition right', function() {

            //var sut = new SQLToPrologConverter(SQL_10);
            //sut.process();
            //expect(sut.searchCondition).toEqual('^ (((((((((predicate_1) & predicate_2) & ^ predicate_3) ! predicate_or_4) ! ^ predicate_5) & predicate_6) ! predicate_7) ! predicate_8) ! predicate_9)');

            var sut = new SQLToPrologConverter(SQL_WHERE_BETWEEN);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$PREDICATE_1$ = _0000]) & (_0000 >= PREDICATE_2 & _0000 <= PREDICATE_3)');
    
            sut = new SQLToPrologConverter(SQL_WHERE_BETWEEN_1);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$PREDICATE_1$ = _0000]) & (_0000 >= 1 & _0000 <= 2)');
    
    
            sut = new SQLToPrologConverter(SQL_WHERE_NOT_BETWEEN);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$PREDICATE_1$ = _0000]) & (_0000 < PREDICATE_2 ! _0000 > PREDICATE_3)');
    
    
            // sut = new SQLToPrologConverter(SQL_13);
            // sut.process();
            //
            // expect(sut.searchCondition).toEqual('((predicate_1 >= predicate_2 & predicate_1 <= predicate_3) & predicate_4 >= predicate_5 & predicate_4 <= predicate_6)');
            //
            // sut = new SQLToPrologConverter(SQL_14);
            // sut.process();
            //
            //
            // expect(sut.searchCondition).toEqual('(((((((((predicate_1) & predicate_2) & ^ predicate_3) ! predicate_4) ! ^ predicate_5) & predicate_6) ! predicate_7) ! predicate_8) ! predicate_9)');

        });

        xit('must parse inner SQL right', function() {

            var sut = new SQLToPrologConverter(SQL_EXISTS_SIMPLE);
            sut.process();
            expect(sut.finalProlog).toEqual('');

        });

        it('must parse in not in, null and not null', function() {

            var sut = new SQLToPrologConverter(SQL_WHERE_IS_NULL);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$COLUMN$ = _0000]) & _0000 = null');

            sut = new SQLToPrologConverter(SQL_WHERE_IS_NOT_NULL);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$COLUMN$ = _0000]) & _0000 ^= null');

            sut = new SQLToPrologConverter(SQL_WHERE_IN_AND_NOT_IN);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$COLUMN$ = _0000]) & (in(_0000,[ari_string($A$),ari_string($B$)]) & _0000) & ^ in(_0000,[1,2,3]) & _0000');

            sut = new SQLToPrologConverter(SQL_WHERE_IN_WITH_BRACKET);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$COLUMN$ = _0000]) & in(_0000,[1,2,3]) & _0000');


            sut = new SQLToPrologConverter(SQL_WHERE_NOT_EQUAL);
            sut.process();
            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,(relation($EPE$,$PRODUCTS$,[$ONE$ = _0000,$TWO$ = _0001]) & _0000 ^= _0001) & _0002 = _0000 - _0001))');



        });
    
        it('must parse sql LIKE right', function() {
        
            var sut = new SQLToPrologConverter(SQL_WHERE_LIKE_OR_NOT_LIKE);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$COLUMN$ = _0000]) & ((like(_00001,ari_string($A$))) & _00001 = null) ! ^ like(_00001,ari_string($B$))');
            
        
        });

        it('must fetch correlations right', function() {
            
            var sut = new SQLToPrologConverter(SQL_EXP_SIMPLE_DOUBLE_CORR);
            sut.process();
            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,(relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000]) & relation($EPE$,$PEOPLE$,[$OFFPRICE$ = _0001])) & _0002 = _0000 + _0001))');

            sut = new SQLToPrologConverter(SAL_EXP_INSENSITIVE_VARIABLES);
            sut.process();
            expect(sut.finalProlog).toEqual('_0003,exist(_0000,exist(_0001,exist(_0002,(relation($EPE$,$DATA$,[$AA$ = _0000]) & relation($EDE$,$ABS$,[$BB$ = _0001]) & relation($ESE$,$SS$,[$CC$ = _0002])) & _0003 = _0000 + _0001 - _0002)))');


        });
        
        it('must read correlation right', function () {
            var sut = new SQLToPrologConverter(SQL_CORRELATION);
            sut.process();
            expect(sut.finalProlog).toEqual('_0003,exist(_0000,exist(_0001,exist(_0002,(relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000,$QUANTITY$ = _0001]) & relation($EPE$,$SALES$,[]) & relation($PRODUCTION$,$DATA$,[$VOLUME$ = _0002])) & _0003 = _0000 + _0001 – _0002)))');
            
            sut = new SQLToPrologConverter(SQL_CORRELATION_2);
            sut.process();
            expect(sut.finalProlog).toEqual('_0003,exist(_0000,exist(_0001,exist(_0002,(relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000]) & relation($EPE$,$SALES$,[$QUANTITY$ = _0001]) & relation($PRODUCTION$,$DATA$,[$VOLUME$ = _0002])) & _0003 = _0000 + _0001 – _0002)))');
        });


        it('must read right final prolog', function() {


            var sut = new SQLToPrologConverter(SQL_SIMPLE);

            sut.process();

            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000])');

            sut = new SQLToPrologConverter(SQL_24);
            sut.process();
            expect(sut.finalProlog).toEqual('_0001,exist(_0000,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000]) & _0001 = _0000 + 100)');

            sut = new SQLToPrologConverter(SQL_25);
            sut.process();


            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000,$QUANTITY$ = _0001]) & _0002 = _0000 + _0001))');



            sut = new SQLToPrologConverter(SQL_26);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$PRODNUM$ = _0000]) & _0000 = 150');

            sut = new SQLToPrologConverter(SQL_27);

            sut.process();
            expect(sut.finalProlog).toEqual('_0001,exist(_0000,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000]) & _0001 = days(_0000))');

            sut = new SQLToPrologConverter(SQL_28);
            sut.process();
            expect(sut.finalProlog).toEqual('_0001,exist(_0000,relation($EPE$,$PRODUCTS$,[$QUANTITY$ = _0000]) & _0001 = _0000 + _0000)');

            sut = new SQLToPrologConverter(SQL_29);
            sut.process();
            expect(sut.finalProlog).toEqual('_0003,exist(_0000,exist(_0001,exist(_0002,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000,$QUANTITY$ = _0001,$DISCOUNT$ = _0002]) & _0003 = _0000 + _0001 - days(_0002))))');


            sut = new SQLToPrologConverter(SQL_30);
            sut.process();

            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[]) & _0000 = (25 + 10) / 3');

            sut = new SQLToPrologConverter(SQL_31);

            sut.process();

            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PROJECT$,[$CURRENT DATE$ = _0000])');

            sut = new SQLToPrologConverter(SQL_32);
            sut.process();

            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,relation($EPE$,$PROJECT$,[$ENDD$ = _0000,$STARTD$ = _0001]) & _0002 = days(_0000) - days(_0001)))');


            sut = new SQLToPrologConverter(SQL_33);
            sut.process();


            expect(sut.finalProlog).toEqual('_0001,exist(_0000,relation($EPE$,$PROJECT$,[$PRODPRICE$ = _0000]) & _0001 = char(_0000,[]))');


            sut = new SQLToPrologConverter(SQL_34);
            sut.process();

            expect(sut.finalProlog).toEqual('_0001,exist(_0000,relation($EPE$,$PROJECT$,[$PRODPRICE$ = _0000]) & _0001 = char(_0000,\'ISO\'))');

            sut = new SQLToPrologConverter(SQL_35);
            sut.process();

            expect(sut.finalProlog).toEqual('_0001,exist(_0000,relation($EPE$,$PROJECT$,[$PRODPRICE$ = _0000]) & _0001 = month(_0000 + 2 – 2 * _0000))');

            sut = new SQLToPrologConverter(SQL_36);
            sut.process();
            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000,$QUANTITY$ = _0001]) & _0002 = (_0000 * 4 + _0001 * 2) / 2))');


            sut = new SQLToPrologConverter(SQL_37);

            sut.process();
            expect(sut.finalProlog).toEqual('_0001,exist(_0000,relation($EPE$,$PROJECT$,[$STARTD$ = _0000]) & _0001 = year(\'current date\') - year(_0000))');

            sut = new SQLToPrologConverter(SQL_38);
            sut.process();
            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,relation($EPE$,$PRODUCTS$,[$ENDD$ = _0000,$STARTD$ = _0001]) & _0002 = _0000 - days(_0001)))');


            sut = new SQLToPrologConverter(SQL_39);
            sut.process();
            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,relation($EPE$,$PRODUCTS$,[$ENDD$ = _0000,$STARTD$ = _0001]) & _0002 = years(_0000) - _0001))');


            sut = new SQLToPrologConverter(SQL_40);
            sut.process();
            expect(sut.finalProlog).toEqual('_0002,exist(_0000,exist(_0001,relation($EPE$,$PRODUCTS$,[$ENDD$ = _0000,$STARTD$ = _0001]) & _0002 = months(_0000 - _0001)))');


            sut = new SQLToPrologConverter(SQL_41);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,_0000 = avg(bag(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0001])))');

            sut = new SQLToPrologConverter(SQL_42);
            sut.process();

            expect(sut.finalProlog).toEqual('_0000,_0000 = max(bag(_0003,exist(_0001,exist(_0002,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0001,$QUANTITY$ = _0002]) & _0003 = _0001 + _0002 * 3))))');

            sut = new SQLToPrologConverter(SQL_44);

            var thrown = false;

            try {

                sut.process();
            } catch (e) {

                thrown = true;
            }
            expect(thrown).toEqual(true);

            sut = new SQLToPrologConverter(SQL_43);
            sut.process();


            expect(sut.finalProlog).toEqual('_0006,exist(_0000,exist(_0001,(_0000 = max(bag(_0004,exist(_0002,exist(_0003,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0002,$QUANTITY$ = _0003]) & _0004 = _0002 + _0003 * 3)))) & _0001 = avg(bag(_0005,relation($EPE$,$PRODUCTS$,[]) & _0005 = 1 + 1))) & _0006 = _0000 + _0001))');


            sut = new SQLToPrologConverter(SQL_45);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,_0000 = max(bag(_0003,exist(_0001,exist(_0002,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0001,$QUANTITY$ = _0002]) & _0003 = _0001 + _0002 * 3))))');
            
           
            sut = new SQLToPrologConverter(SQL_50);
            sut.process();
            expect(sut.finalProlog).toEqual('_0001,exist(_0000,(relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000]) & _0000 = 1) & _0001 = _0000 + 100)');


            sut = new SQLToPrologConverter(SQL_51);
            sut.process();


            

            /*

            not working for moment, case number 26 from the spec, 25 has the same problem

                        sut = new SQLToPrologConverter(SQL_53);
                        sut.process();
                        expect(sut.finalProlog).toEqual('test');

            not working for moment, case number 24, should draw a warning

                        sut = new SQLToPrologConverter(SQL_54);
                        sut.process();
                        expect(sut.finalProlog).toEqual('test');

                        */



            sut = new SQLToPrologConverter(SQL_55);
            sut.process();
            expect(sut.finalProlog).toEqual('_0001,exist(_0000,relation($EPE$,$PRODUCTS$,[$PRICE$ = _0000]) & _0001 = minutes(_0000))');


            sut = new SQLToPrologConverter(SQL_56);
            sut.process();
            expect(sut.finalProlog).toEqual('_0001,exist(_0000,relation($EPE$,$PRODUCTS$,[$PRICE$ = _0000]) & _0001 = minutes(_0000 + 4))');

            sut = new SQLToPrologConverter(SQL_57);
            sut.process();
            expect(sut.finalProlog).toEqual('_0001,exist(_0000,relation($EPE$,$PRODUCTS$,[$PRICE$ = _0000]) & _0001 = _0000 + days(4))');

            /*

            not working for moment, case number 20 


            sut = new SQLToPrologConverter(SQL_58);
            sut.process();
            expect(sut.finalProlog).toEqual('test'); 

            not working for moment, case number 19

            sut = new SQLToPrologConverter(SQL_59);
            sut.process();
            expect(sut.finalProlog).toEqual('test');

            not working for moment, case number 18

            sut = new SQLToPrologConverter(SQL_60);
            sut.process();
            expect(sut.finalProlog).toEqual('test');

            not working for moment, case number 17

            sut = new SQLToPrologConverter(SQL_61);
            sut.process();
            expect(sut.finalProlog).toEqual('test');

            not working for moment, case number 16


            sut = new SQLToPrologConverter(SQL_62);
            sut.process();
            expect(sut.finalProlog).toEqual('test');

            not working for moment, case number 15
           

            sut = new SQLToPrologConverter(SQL_63);
            sut.process();
            expect(sut.finalProlog).toEqual('test');

            not working for moment, case number 14, where is ('current date') while it should be 'current date'

            sut = new SQLToPrologConverter(SQL_64);

            sut.process();


            expect(sut.finalProlog).toEqual('_0005,exist(_0000,exist(_0001,exist(_0002,exist(_0003,exist(_0004,(relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000,$PRODCOST$ = _0001]) & relation($EPE$,$SALES$,[$QUANTITY$ = _0002]) & relation($PRODUCTION$,$DATA$,[$VOLUME$ = _0003])) & _0005 = ari_string($h$) + _0000 - user + _0001 + _0002 - _0003 - 15 + ’current date’ - day(_0000) - char(_0001,[]) + years(_0000) * seconds(_0000 / 65.8) + _0000)))))');
             */





        });
        
        it('sql to prolog questions', function () {
            
            var sut = new SQLToPrologConverter(SQL_52);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,exist(_0001,exist(_0002,(relation($EPE$,$STAFF$,[$NAME$ = _0000,$ID$ = _0001]) & relation($EPE$,$SALES$,[$SALESREPNO$ = _0002])) & _0001 = _0002))');
    
            sut = new SQLToPrologConverter(SQL_EXP_WHERE_NOT_EQUAL_AND_NOT_NULL);
            sut.process();
            // expect(sut.tableNameCorrleationNameProlog).toEqual('(relation($EPE$,$PRODUCTS$,[$ONE$=_0000,$TWO$=_0001]) & relation($EPE$,$USERS$,[$NAME$=_0002]))');
            // expect(sut.leftExpression).toEqual('_0003,exist(_0000,exist(_0001,exist(_0002');
            expect(sut.finalProlog).toEqual('_0003,exist(_0000,exist(_0001,exist(_0002,((relation($EPE$,$PRODUCTS$,[$ONE$ = _0000,$TWO$ = _0001]) & relation($EPE$,$USERS$,[$NAME$ = _0002])) & ((_0000 ^= _0001) & _0002) ^ NULL) & _0003 = _0000 - _0001)))');
    
        });
        
        
        it('sql to prolog complex', function () {
    
            var sut = new SQLToPrologConverter(SQL_COMPLEX);
            sut.process();
            expect(sut.finalProlog).toEqual('_0008,exist(_0000,exist(_0001,exist(_0002,exist(_0003,exist(_0007,exist(_0004,exist(_0005,exist(_0006,((relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000,$PRODCOST$ = _0001,$DISCOUNT$ = _0007]) & relation($EPE$,$SALES$,[$QUANTITY$ = _0002]) & relation($PRODUCTION$,$DATA$,[$VOLUME$ = _0003])) & (((((((((^ _0000 = 200) & _0001 >= 12 & _0001 <= 45)) ! in(_0004,[3,4,5]) & _0004 = 16*23) ! ^ like(_0007,ari_string($Cheap$))) & _0007 ^= null) ! _0000/2 < _0002 ! _0000/2 > _0007)) ! ^ in(_0005,[1,2,3.5]) & _0005 = _0000*4) ! ^ in(_0006,[ari_string($A$),ari_string($b$)]) & _0006 = _0000*5) & _0008 = ari_string($h$) + _0000 - user + _0001 + _0002 - _0003 - 15 + \'current date\' - day(_0000) - char(_0001,[]) + years(_0000) * seconds(_0000 / 65.8) + _0000))))))))');
    
            sut = new SQLToPrologConverter(SQL_COMPLEX_EXPRESSION);
            sut.process();
            expect(sut.finalProlog).toEqual('_000f,exist(_0000,exist(_0001,exist(_0002,exist(_0003,(_0000 = max(bag(_0008,exist(_0004,exist(_0005,exist(_0006,exist(_0007,((relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0004,$PRODCOST$ = _0005]) & relation($EPE$,$SALES$,[$QUANTITY$ = _0006]) & relation($PRODUCTION$,$DATA$,[$VOLUME15$ = _0007])) & _0004 = 200) & _0008 = ari_string($h$) + _0004 - user + _0005 + _0006 - _0007 + \'current date\' - day(_0004) - char(_0005,[]) + years(_0004) * seconds(_0004 / 65.8))))))) & _0001 = avg(bag((_0009,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0009]) & relation($EPE$,$SALES$,[]) & relation($PRODUCTION$,$DATA$,[])) & _0009 = 200)) & _0002 = count(set(_000b,exist(_000c,(relation($EPE$,$PRODUCTS$,[$*$ = _000b,$PRODPRICE$ = _000c]) & relation($EPE$,$SALES$,[]) & relation($PRODUCTION$,$DATA$,[])) & _000c = 200))) & _0003 = count(set((_000d,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _000d]) & relation($EPE$,$SALES$,[]) & relation($PRODUCTION$,$DATA$,[])) & _000d = 200))) & _000f = _0000 + _0001 + _0002 - _0003))))');
        });
        
        it('sql sensitive processing test', function () {
    
            var sut = new SQLToPrologConverter(SQL_SIMPLE_SENSITIVE);
            sut.process();
            expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$SHOW$,[$RECORD$ = _0000]) & _0000 = 2');
            
        });
        
        it('sql subquery to prolog', function () {
           
           var sut = new SQLToPrologConverter(SQL_SUBQUERY_IN);
           sut.process();
           expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$DATA$ = _0000]) & in(_0000 + 2,set(_0001,relation($EPE$,$SHOW$,[$RECORD$ = _0001]) & _0001 = 2))');

           sut = new SQLToPrologConverter(SQL_SUBQUERY_IN_DOUBLE);
           sut.process();
           expect(sut.finalProlog).toEqual('_0000,relation($EPE$,$PRODUCTS$,[$DATA$ = _0000]) & (^ in(_0000 + 2,set(_0001,relation($EPE$,$SHOW$,[$RECORD$ = _0001]) & _0001 = 2))) & in(_0000 - 2,set(_0003,relation($EPE$,$SHOW$,[$RECORD$ = _0003]) & _0003 = 2))');
           
           sut = new SQLToPrologConverter(SQL_SUBQUERY_EXISTS);
           sut.process();
           expect(sut.finalProlog).toEqual('_0000,exist(_000b,exist(_000c,exist(_0001,relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0000,$PRODCOST$ = _000b,$DISCOUNT$ = _000c]) & ((((((((((^ _0000 = 200) & _000b >= 12 & _000b <= 45)) & ^ exists(_000a,exist(_0006,exist(_0007,exist(_0008,exist(_0009,((relation($EPE$,$PRODUCTS$,[$PRODPRICE$ = _0006,$PRODCOST$ = _0007,$PRODUCTS$ = _0009]) & relation($EPE$,$SALES$,[$QUANTITY$ = _0008])) & _0009 = 5) & _000a = _0006 + _0007 + _0008 / 3 / days(_0008))))))) ! in(_0001,[3,4,5]) & _0001 = 16*23) ! ^ like(_000c,ari_string($Cheap$))) & _000c ^= null) ! _0000/2 < X2.QUANTITY ! _0000/2 > _000c)) ! ^ in(_0000*4,set(_0003,exist(_0002,relation($EPE$,$PRODUCTS$,[$DISCOUNT$ = _0002]) & _0003 = _0002)))) ! ^ in(_0000*5,set(_0005,exist(_0004,relation($EPE$,$PRODUCTS$,[$DISCOUNT$ = _0004]) & _0005 = _0004))))))');
           
           
        })


    });
})();