(function () {
    'use strict';

    describe('A05 test', function () {
        var A05Lexer, A05Parser, ModelBuilder, ModelManager, a05Sequence;

        beforeAll(function () {
            fixture.setBase('test/fixtures');
            a05Sequence = fixture.load('a05-sequence.json');
        });

        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_A05Lexer_, _A05Parser_, _ModelBuilder_, _ModelManager_) {
                A05Lexer = _A05Lexer_;
                A05Parser = _A05Parser_;
                ModelBuilder = _ModelBuilder_;
                ModelManager = _ModelManager_;
            });
        });

        it('Build parser result by incoming a05 sequence RELATIONSHIP_DEPEND_ON_SYNTAX', function() {
            var lexer, parser;
            lexer = new A05Lexer(a05Sequence.RELATIONSHIP_DEPEND_ON_SYNTAX);
            lexer.process();
            parser = new A05Parser(lexer.result);
            parser.process();
            var builder = new ModelBuilder(parser.result);
            builder.process();

            console.log('==========================================');
            console.log(JSON.stringify(parser.result));

            var e1 = builder.result.language[0];
            expect(e1.name).toEqual('gadget');
            expect(e1.classifications).toEqual([{displayName: 'gadget', type: 'subclass', children: []}]);
            expect(e1.constituents).toEqual([]);
            expect(e1.unitOfMeasure).toBeUndefined();
            expect(e1.terms).toEqual([{name: 'gadget', type: 'noun', nounGrammar: {singular: 'gadget', plural: 'gadgets', he: false, she: false, it: true}, verbGrammar: {}, adjectiveGrammar: {}, terms: [], compoundType: null}]);
            expect(e1.verbComplement).toBeUndefined();
            expect(e1.phrase).toEqual({name: 'a', text: 'for something'});
            expect(e1.prepositions).toEqual([{name: 'for'}]);
            expect(e1.sql).toBeUndefined();
            expect(e1.type).toEqual('noun');
            var e2 = builder.result.language[1];
            expect(e2.name).toEqual('phone');
            expect(e2.classifications).toEqual([{displayName: 'phone', type: 'subclass', children: []}]);
            expect(e2.constituents).toEqual([]);
            expect(e2.unitOfMeasure).toBeUndefined();
            expect(e2.terms).toEqual([{name: 'phone', type: 'noun', nounGrammar: {singular: 'phone', plural: 'phones', he: false, she: false, it: true}, verbGrammar: {}, adjectiveGrammar: {}, terms: [], compoundType: null}]);
            expect(e2.verbComplement).toBeUndefined();
            expect(e2.phrase).toEqual();
            expect(e2.prepositions).toEqual([]);
            expect(e2.sql).toBeUndefined();
            expect(e2.type).toEqual('noun');
            expect(ModelManager.findRelationshipsForConnection(e1, e2)).toBeDefined();

        });

        it('Build parser result by incoming a05 sequence BASIC_LANGUAGE_MODEL', function () {
            var lexer, parser;
            lexer = new A05Lexer(a05Sequence.BASIC_LANGUAGE_MODEL);
            lexer.process();
            parser = new A05Parser(lexer.result);
            parser.process();
            var builder = new ModelBuilder(parser.result);
            builder.process();
            expect(builder.result.language).toBeDefined();
        });

        it('Build parser result by incoming a05 sequence BASIC_DB_MODEL', function () {
            var lexer, parser;
            lexer = new A05Lexer(a05Sequence.BASIC_DB_MODEL);
            lexer.process();
            parser = new A05Parser(lexer.result);
            parser.process();
            var builder = new ModelBuilder(parser.result);
            builder.process();
            expect(builder.result.db).toBeDefined();
        })

    })
})();