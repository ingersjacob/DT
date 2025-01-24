(function() {
    'use strict';

    describe('A05 Lexer test', function() {

        var $log;
        var sut;
        var sutLong;
        var RIGHT_SEQUENCE_SHORT = 'workunit($               Customization Tool Work Unit$).table($PASEMC$,$CONTACTS$).column($PASEMC$,$CONTACTS$,$CONTACTSID$,colinfo($INTEGER$,$4$),$l$,$n$).sql($e1$,$SELECT X1.PRODPRICE FROM EPE.PRODUCTS X1$).';
        var RIGHT_SEQUENCE_LONG = 'workunit($               Customization Tool Work Unit$).' +
            'table($PASEMC$,$CONTACTS$).table($PASEMC$,$PERSONS$).' +
            'column($PASEMC$,$CONTACTS$,$CONTACTSID$,colinfo($INTEGER$,$4$),$l$,$n$).' +

            'column($PASEMC$,$CONTACTS$,$FIRSTNAME$,colinfo($VARCHAR$,$100$),$n$,$n$).' +
            'column($PASEMC$,$CONTACTS$,$LASTNAME$,colinfo($VARCHAR$,$100$),$n$,$n$).' +
            'column($PASEMC$,$CONTACTS$,$TITLE$,colinfo($VARCHAR$,$100$),$n$,$n$).' +
            'column($PASEMC$,$CONTACTS$,$JOBTITLE$,colinfo($VARCHAR$,$100$),$n$,$n$).' +

            'column($PASEMC$,$CONTACTS$,$EXISTFLAG$,colinfo($INTEGER$,$4$),$l$,$n$).' +
            'column($PASEMC$,$CONTACTS$,$IMAGEID$,colinfo($INTEGER$,$4$),$l$,$n$).' +

            'column($PASEMC$,$CONTACTS$,$NOTES$,colinfo($VARCHAR$,$512$),$n$,$n$).' +

            'column($PASEMC$,$PERSONS$,$PERSONDETAILSID$,colinfo($INTEGER$,$4$),$l$,$n$).' +
            'column($PASEMC$,$PERSONS$,$CONTACTSID$,colinfo($INTEGER$,$4$),$l$,$n$).' +
            'column($PASEMC$,$PERSONS$,$LOCATION$,colinfo($INTEGER$,$4$),$l$,$n$).' +

            'column($PASEMC$,$PERSONS$,$PHONE$,colinfo($VARCHAR$,$30$),$n$,$n$).' +
            'column($PASEMC$,$PERSONS$,$MOBILEPHONE$,colinfo($VARCHAR$,$30$),$n$,$n$).' +
            'column($PASEMC$,$PERSONS$,$EMAIL$,colinfo($VARCHAR$,$255$),$n$,$n$).' +
            'column($PASEMC$,$PERSONS$,$PAGER$,colinfo($VARCHAR$,$30$),$n$,$n$).' +
            'column($PASEMC$,$PERSONS$,$FAX$,colinfo($VARCHAR$,$30$),$n$,$n$).' +
            'column($PASEMC$,$PERSONS$,$WEBADDRESS$,colinfo($VARCHAR$,$55$),$n$,$n$).' +
            'column($PASEMC$,$PERSONS$,$COMPANY$,colinfo($VARCHAR$,$100$),$n$,$n$).' +
            'column($PASEMC$,$PERSONS$,$ADDRESS$,colinfo($VARCHAR$,$255$),$n$,$n$).' +
            'column($PASEMC$,$PERSONS$,$ZIPCODE$,colinfo($VARCHAR$,$10$),$n$,$n$).' +
            'column($PASEMC$,$PERSONS$,$CITY$,colinfo($VARCHAR$,$100$),$n$,$n$).' +
            'column($PASEMC$,$PERSONS$,$COUNTRY$,colinfo($VARCHAR$,$100$),$n$,$n$).' +

            'key($PASEMC$,$CONTACTS$,[$CONTACTSID$]).' +
            'key($PASEMC$,$PERSONS$,[$PERSONDETAILSID$]).' +

            'inc_dep($PASEMC$,$PERSONS$,[$CONTACTSID$],$PASEMC$,$CONTACTS$,[$CONTACTSID$]).' +
            'join_path($PASEMC$,$PERSONS$,[$CONTACTSID$],$PASEMC$,$CONTACTS$,[$CONTACTSID$]).' +

            'description($e1$,$first$).' +
            'image($e1$,$t1$).' +
            'category($t1$,$naun$).' +
            'syntax($t1$,[$firstterm$,$firstterms$,$hsi$]).' +
            'syntax($t74$,[$position$,$positions$,$i$]).' +
            'term($t1$,$firstterm$).' +
            'subtype($e1$,$quantity$).' + 
            'sql($e1$,$SELECT X1.PRODPRICE FROM EPE.PRODUCTS X1$).' + 
            'unit_of_measure($e33$,$dollar$,1.0).';

        var RIGHT_SEQUENCE_LONG_RESULT = [
            'workunit', '(', '$', '               Customization Tool Work Unit', '$', ')', '.',
            'table', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ')', '.',
            'table', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ')', '.',

            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'CONTACTSID', '$', ',', 'colinfo', '(', '$', 'INTEGER', '$', ',', '$', '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.',

            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'FIRSTNAME', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'LASTNAME', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'TITLE', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'JOBTITLE', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',

            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'EXISTFLAG', '$', ',', 'colinfo', '(', '$', 'INTEGER', '$', ',', '$', '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'IMAGEID', '$', ',', 'colinfo', '(', '$', 'INTEGER', '$', ',', '$', '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.',

            'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'NOTES', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '512', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',

            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'PERSONDETAILSID', '$', ',', 'colinfo', '(', '$', 'INTEGER', '$', ',', '$', '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'CONTACTSID', '$', ',', 'colinfo', '(', '$', 'INTEGER', '$', ',', '$', '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'LOCATION', '$', ',', 'colinfo', '(', '$', 'INTEGER', '$', ',', '$', '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.',

            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'PHONE', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '30', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'MOBILEPHONE', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '30', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'EMAIL', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '255', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'PAGER', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '30', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'FAX', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '30', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'WEBADDRESS', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '55', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'COMPANY', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'ADDRESS', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '255', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'ZIPCODE', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '10', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'CITY', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',
            'column', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '$', 'COUNTRY', '$', ',', 'colinfo', '(', '$', 'VARCHAR', '$', ',', '$', '100', '$', ')', ',', '$', 'n', '$', ',', '$', 'n', '$', ')', '.',

            'key', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '[', '$', 'CONTACTSID', '$', ']', ')', '.',
            'key', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '[', '$', 'PERSONDETAILSID', '$', ']', ')', '.',

            'inc_dep', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '[', '$', 'CONTACTSID', '$', ']', ',', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '[', '$', 'CONTACTSID', '$', ']', ')', '.',
            'join_path', '(', '$', 'PASEMC', '$', ',', '$', 'PERSONS', '$', ',', '[', '$', 'CONTACTSID', '$', ']', ',', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '[', '$', 'CONTACTSID', '$', ']', ')', '.',

            'description', '(', '$', 'e1', '$', ',', '$', 'first', '$', ')', '.',
            'image', '(', '$', 'e1', '$', ',', '$', 't1', '$', ')', '.',
            'category', '(', '$', 't1', '$', ',', '$', 'naun', '$', ')', '.',
            'syntax', '(', '$', 't1', '$', ',', '[', '$', 'firstterm', '$', ',', '$', 'firstterms', '$', ',', '$', 'hsi', '$', ']', ')', '.',
            'syntax', '(', '$', 't74', '$', ',', '[', '$', 'position', '$', ',', '$', 'positions', '$', ',', '$', 'i', '$', ']', ')', '.',
            'term', '(', '$', 't1', '$', ',', '$', 'firstterm', '$', ')', '.',
            'subtype', '(', '$', 'e1', '$', ',', '$', 'quantity', '$', ')', '.',
            'sql', '(', '$', 'e1', '$', ',', '$', 'SELECT X1.PRODPRICE FROM EPE.PRODUCTS X1', '$', ')', '.',
            'unit_of_measure', '(', '$', 'e33', '$', ',', '$', 'dollar', '$', ',', '1.0', ')', '.'

        ];
        var RIGHT_SEQUENCE_SHORT_RESULT = [
            'workunit', '(', '$', '               Customization Tool Work Unit', '$', ')', '.', 'table', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ')',
            '.', 'column', '(', '$', 'PASEMC', '$', ',', '$', 'CONTACTS', '$', ',', '$', 'CONTACTSID', '$', ',', 'colinfo', '(', '$', 'INTEGER', '$', ',', '$',
            '4', '$', ')', ',', '$', 'l', '$', ',', '$', 'n', '$', ')', '.',
            'sql', '(', '$', 'e1', '$', ',', '$', 'SELECT X1.PRODPRICE FROM EPE.PRODUCTS X1', '$', ')', '.'

        ];

        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(A05Lexer, _$log_) {
                $log = _$log_;
                sut = new A05Lexer(RIGHT_SEQUENCE_SHORT);
                sutLong = new A05Lexer(RIGHT_SEQUENCE_LONG);
            });
        });

        it('Lexer creates a token sequence on character sequence ', function() {
            sut.process();

            expect(sut.result).toEqual(RIGHT_SEQUENCE_SHORT_RESULT);
        });


        it('Lexer creates a token sequence on long character sequence ', function() {
            sutLong.process();
            expect(sutLong.result).toEqual(RIGHT_SEQUENCE_LONG_RESULT);
        });

    });
})();