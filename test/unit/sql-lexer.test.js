(function() {
    'use strict';

    describe('SQL Lexer test', function() {


        var sut;
        var WRONG_SQL_SEQUENCE = '  this is wrong sequence with +';

        var RIGHT_SQL_SEQUENCE_SHORT = 'CREATE TABLE awesometable ();';
        var RIGHT_SQL_SEQUENCE_SHORT_COLUMN = 'CREATE TABLE Persons(PersonID int);';
        var RIGHT_SQL_SEQUENCE_SHORT_COLUMN = 'CREATE TABLE Persons(PersonID int,LastName varchar(255));';

        var RIGHT_SQL_SEQUENCE_SHORT_RESULT = ['CREATE', 'TABLE', 'awesometable', '(', ')', ';'];
        var RIGHT_SQL_SEQUENCE_WITH_COLUMNS_RESULT = ['CREATE', 'TABLE', 'Persons', '(', 'PersonID', 'int', ')', ';'];    
        var RIGHT_SQL_SEQUENCE_WITH_COLUMNS_DIFFERENT_TYPES_RESULT = ['CREATE', 'TABLE', 'Persons', '(', 'PersonID', 'int', ',', 'LastName', 'varchar', '(', '255' ,')', ')', ';'];
        

        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(SQLLexer) {
                sut = new SQLLexer(RIGHT_SQL_SEQUENCE_SHORT);
            });
        });

        it('Lexer creates a token sequence on sql without forbidden chars', function() {

            sut.process();
            expect(sut.result).toEqual(RIGHT_SQL_SEQUENCE_SHORT_RESULT);

        });        
        it('Lexer creates a token sequence on sql with columns and without forbidden chars', function() {

            sut.sequence = RIGHT_SQL_SEQUENCE_SHORT_COLUMN;
            sut.process();
            expect(sut.result).toEqual(RIGHT_SQL_SEQUENCE_WITH_COLUMNS_DIFFERENT_TYPES_RESULT);

        });

        it('Lexer definesif a char is a pectial character', function() {
            expect(sut.isSpecial('(')).toBeTruthy();
            expect(sut.isSpecial(')')).toBeTruthy();
            expect(sut.isSpecial(',')).toBeTruthy();
            expect(sut.isSpecial(';')).toBeTruthy();
            expect(sut.isSpecial('a')).toBeFalsy();

        });
        it('Lexer definesif a char is a char to pass', function() {
            expect(sut.isCharToPass(' ')).toBeTruthy();

            expect(sut.isCharToPass('a')).toBeFalsy();

        });
        it('Lexer definesif a char is a char of word', function() {
            expect(sut.isWordChar(' ')).toBeFalsy();
            expect(sut.isWordChar('a')).toBeTruthy();
            expect(sut.isWordChar('_')).toBeTruthy();
            expect(sut.isWordChar('A')).toBeTruthy();
            expect(sut.isWordChar('P')).toBeTruthy();
            expect(sut.isWordChar('e')).toBeTruthy();
            expect(sut.isWordChar('r')).toBeTruthy();
            expect(sut.isWordChar('s')).toBeTruthy();
            expect(sut.isWordChar('o')).toBeTruthy();
            expect(sut.isWordChar('n')).toBeTruthy();
            expect(sut.isWordChar('1')).toBeTruthy();
            expect(sut.isWordChar('2')).toBeTruthy();
            expect(sut.isWordChar('3')).toBeTruthy();
            expect(sut.isWordChar('4')).toBeTruthy();
            expect(sut.isWordChar('5')).toBeTruthy();
            expect(sut.isWordChar('6')).toBeTruthy();
            expect(sut.isWordChar('7')).toBeTruthy();
            expect(sut.isWordChar('8')).toBeTruthy();
            expect(sut.isWordChar('9')).toBeTruthy();
            expect(sut.isWordChar('0')).toBeTruthy();

        });
        it('Lexer fluches the buffer ', function() {
            sut.buffer = ['a', 'b', 'c'];
            sut.flushBuffer();
            expect(sut.result).toEqual(['abc']);


        });

        it('Lexer should not flush an empty buffer ', function() {
            sut.result = ['a']
            sut.buffer = [];
            sut.flushBuffer();
            expect(sut.result).toEqual(['a']);


        });



    });
})();