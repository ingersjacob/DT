(function() {
    'use strict';

    describe('entitySyntax test', function() {
        var $compile,
            $rootScope,
            $nounScope,
            $adjScope,
            $verbScope;
        var sutNoun;
        var sutVerb;
        var sutAdj;
        var directive;
        var entityNoun;
        var entityAdj;
        var entityVerb;

        var LANGUAGE;


        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_$compile_, _$rootScope_, _LANGUAGE_, Entity) {
                $compile = _$compile_;
                $rootScope = _$rootScope_;
                $nounScope = $rootScope.$new();
                $adjScope = $rootScope.$new();
                $verbScope = $rootScope.$new();

                LANGUAGE = _LANGUAGE_;

                entityNoun = new Entity();
                entityVerb = new Entity();
                entityAdj = new Entity();

                entityNoun.type = LANGUAGE.WORD_TYPE.NOUN;
                entityVerb.type = LANGUAGE.WORD_TYPE.VERB;
                entityAdj.type = LANGUAGE.WORD_TYPE.ADJECTIVE;


                $nounScope.entity = entityNoun;
                $verbScope.entity = entityVerb;
                $adjScope.entity = entityAdj;
                sutNoun = $compile(' <entity-terms entity="entity" />')($nounScope);
                sutVerb = $compile(' <entity-terms entity="entity" />')($verbScope);
                sutAdj = $compile(' <entity-terms entity="entity" />')($adjScope);
                $rootScope.$digest();
            });
        });

        it('entityTerms must add verb forms when a verb about to be added ', function() {
            sutNoun.isolateScope().name = 'term';
            sutNoun.isolateScope().type = LANGUAGE.WORD_TYPE.VERB;
            sutNoun.isolateScope().onAddTermPressed();
            expect(sutNoun.isolateScope().term).toEqual({name: 'term', grammar: {}, type: 'verb'});
        });

        it('entityTerms must add adjective forms when a verb about to be added ', function() {
            sutNoun.isolateScope().name = 'hard';
            sutNoun.isolateScope().type = LANGUAGE.WORD_TYPE.ADJECTIVE;
            sutNoun.isolateScope().onAddTermPressed();
            expect(sutNoun.isolateScope().term).toEqual({name: 'hard', grammar: {}, type: 'adj'});
        });

        it('entityTerms noun options and pronouns must be shown if noun added', function() {
          sutNoun.isolateScope().name = 'noun1';
          sutNoun.isolateScope().type = LANGUAGE.WORD_TYPE.NOUN;
          sutNoun.isolateScope().onAddTermPressed();
          expect(sutNoun.isolateScope().term).toEqual({name: 'noun1', grammar: {}, type: 'noun'});
        });

        it('entityTerms isAddButtonDisabled should return true if no name given ', function() {
            sutNoun.isolateScope().name = undefined;

            expect(sutNoun.isolateScope().isAddButtonDisabled()).toBeTruthy();

            sutNoun.isolateScope().name = '';

            expect(sutNoun.isolateScope().isAddButtonDisabled()).toBeTruthy();

            sutNoun.isolateScope().name = 'name';

            expect(sutNoun.isolateScope().isAddButtonDisabled()).toBeFalsy();
        });

        it('entityTeems isCategoryRadioDisabled should return true if terms already added', function () {

            sutNoun.isolateScope().entity.terms = [1];

            expect(sutNoun.isolateScope().isCategoryRadioDisabled()).toBeTruthy();

            sutNoun.isolateScope().entity.terms = [];

            expect(sutNoun.isolateScope().isCategoryRadioDisabled()).toBeFalsy();

        });

        it('entityTerms show compound terms when name has several words', function () {
          sutNoun.isolateScope().name = 'one two';
          sutNoun.isolateScope().type = LANGUAGE.WORD_TYPE.NOUN;
          sutNoun.isolateScope().onAddTermPressed();
          expect(sutNoun.isolateScope().compound.names).toEqual(['one', 'two']);
        });

        it('entityTerms when Add Noun pressed a term should be added and forms cleaned', function() {
            sutNoun.isolateScope().name = 'term';
            sutNoun.isolateScope().type = LANGUAGE.WORD_TYPE.NOUN;

            sutNoun.isolateScope().term = {};
            sutNoun.isolateScope().term.name = 'term';
            sutNoun.isolateScope().term.type = 'noun';
            sutNoun.isolateScope().term.grammar = {};
            sutNoun.isolateScope().term.grammar.singular = 'sing';
            sutNoun.isolateScope().term.grammar.plural = 'plur';
            sutNoun.isolateScope().term.grammar.he = true;
            sutNoun.isolateScope().term.grammar.she = false;
            sutNoun.isolateScope().term.grammar.it = false;

            sutNoun.isolateScope().onAddTermGrammarPressed();

            expect(sutNoun.isolateScope().entity.terms[0].name).toEqual('term');
            expect(sutNoun.isolateScope().entity.terms[0].type).toEqual(LANGUAGE.WORD_TYPE.NOUN);

            expect(sutNoun.isolateScope().entity.terms[0].nounGrammar.singular).toEqual('sing');
            expect(sutNoun.isolateScope().entity.terms[0].nounGrammar.plural).toEqual('plur');
            expect(sutNoun.isolateScope().entity.terms[0].nounGrammar.he).toBeTruthy();
            expect(sutNoun.isolateScope().entity.terms[0].nounGrammar.she).toBeFalsy();
            expect(sutNoun.isolateScope().entity.terms[0].nounGrammar.it).toBeFalsy();

            expect(sutNoun.isolateScope().compound.terms).toEqual([]);

            expect(sutNoun.isolateScope().name).toBeNull();
            expect(sutNoun.isolateScope().type).toEqual(LANGUAGE.WORD_TYPE.NOUN);

        });


        it('entityTerms when Add Verb pressed a term should be added and forms cleaned', function() {
            sutNoun.isolateScope().name = 'work';
            sutNoun.isolateScope().type = LANGUAGE.WORD_TYPE.VERB;

            sutNoun.isolateScope().term = {};
            sutNoun.isolateScope().term.name = 'work';
            sutNoun.isolateScope().term.type = 'verb';
            sutNoun.isolateScope().term.grammar = {};
            sutNoun.isolateScope().term.grammar.todo = 'work';
            sutNoun.isolateScope().term.grammar.nowdoes = 'works';
            sutNoun.isolateScope().term.grammar.yesterdaydid = 'worked';
            sutNoun.isolateScope().term.grammar.hasdone = 'has worked';
            sutNoun.isolateScope().term.grammar.isdoing = 'working';


            sutNoun.isolateScope().onAddTermGrammarPressed();

            expect(sutNoun.isolateScope().entity.terms[0].name).toEqual('work');
            expect(sutNoun.isolateScope().entity.terms[0].type).toEqual(LANGUAGE.WORD_TYPE.VERB);

            expect(sutNoun.isolateScope().entity.terms[0].verbGrammar.todo).toEqual('work');
            expect(sutNoun.isolateScope().entity.terms[0].verbGrammar.nowdoes).toEqual('works');
            expect(sutNoun.isolateScope().entity.terms[0].verbGrammar.yesterdaydid).toEqual('worked');
            expect(sutNoun.isolateScope().entity.terms[0].verbGrammar.hasdone).toEqual('has worked');
            expect(sutNoun.isolateScope().entity.terms[0].verbGrammar.isdoing).toEqual('working');

            expect(sutNoun.isolateScope().term).toBeNull();
            expect(sutNoun.isolateScope().name).toBeNull();
            expect(sutNoun.isolateScope().type).toEqual(LANGUAGE.WORD_TYPE.VERB);
        });

        it('entityTerms when Add Adjective pressed a term should be added and forms cleaned', function() {
            sutNoun.isolateScope().name = 'good';
            sutNoun.isolateScope().type = LANGUAGE.WORD_TYPE.ADJECTIVE;

            sutNoun.isolateScope().term = {};
            sutNoun.isolateScope().term.name = 'good';
            sutNoun.isolateScope().term.type = LANGUAGE.WORD_TYPE.ADJECTIVE;
            sutNoun.isolateScope().term.grammar = {};
            sutNoun.isolateScope().term.grammar.positive = 'good';
            sutNoun.isolateScope().term.grammar.comparative = 'better';
            sutNoun.isolateScope().term.grammar.superlative = 'best';

            sutNoun.isolateScope().onAddTermGrammarPressed();

            expect(sutNoun.isolateScope().entity.terms[0].name).toEqual('good');
            expect(sutNoun.isolateScope().entity.terms[0].type).toEqual(LANGUAGE.WORD_TYPE.ADJECTIVE);

            expect(sutNoun.isolateScope().entity.terms[0].adjectiveGrammar.base).toEqual('good');
            expect(sutNoun.isolateScope().entity.terms[0].adjectiveGrammar.comparative).toEqual('better');
            expect(sutNoun.isolateScope().entity.terms[0].adjectiveGrammar.superlative).toEqual('best');

            expect(sutNoun.isolateScope().term).toBeNull();

            expect(sutNoun.isolateScope().name).toBeNull();
            expect(sutNoun.isolateScope().type).toEqual(LANGUAGE.WORD_TYPE.ADJECTIVE);
        });

        it('entityTerms disabled radio depend on words count', function () {
          sutNoun.isolateScope().name = 'one two';
          expect(sutNoun.isolateScope().compound.isTypeVisible).toBeFalsy();
          sutNoun.isolateScope().onAddTermPressed();
          expect(sutNoun.isolateScope().compound.isTypeVisible).toBeTruthy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('adjective_noun')).toBeFalsy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('noun_noun')).toBeFalsy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('adjective_name')).toBeFalsy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('name_noun')).toBeFalsy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('noun_name')).toBeFalsy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('adjective_noun_noun')).toBeTruthy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('single_noun')).toBeFalsy();
          sutNoun.isolateScope().name = 'one two three';
          sutNoun.isolateScope().onAddTermPressed();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('adjective_noun')).toBeTruthy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('noun_noun')).toBeTruthy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('adjective_name')).toBeTruthy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('name_noun')).toBeTruthy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('noun_name')).toBeTruthy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('adjective_noun_noun')).toBeFalsy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('single_noun')).toBeFalsy();
          sutNoun.isolateScope().name = 'one two three four';
          sutNoun.isolateScope().onAddTermPressed();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('adjective_noun')).toBeTruthy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('noun_noun')).toBeTruthy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('adjective_name')).toBeTruthy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('name_noun')).toBeTruthy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('noun_name')).toBeTruthy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('adjective_noun_noun')).toBeTruthy();
          expect(sutNoun.isolateScope().isCompoundTermTypeDisabled('single_noun')).toBeFalsy();
        });

        it('entityTerms hide/show view and prepare data for compound term defining', function () {
            sutNoun.isolateScope().name = 'one two';
            sutNoun.isolateScope().onAddTermPressed();
            sutNoun.isolateScope().onCompoundTermType('adjective_noun');
            expect(sutNoun.isolateScope().compound.terms[0]).toEqual({name: 'one', grammar: {}, type: 'adj'});
            expect(sutNoun.isolateScope().compound.terms[1]).toEqual({name: 'two', grammar: {}, type: 'noun'});
            expect(sutNoun.isolateScope().term).toEqual(null);
            sutNoun.isolateScope().onCompoundTermType('noun_noun');
            expect(sutNoun.isolateScope().compound.terms[0]).toEqual({name: 'one', grammar: {}, type: 'noun'});
            expect(sutNoun.isolateScope().compound.terms[1]).toEqual({name: 'two', grammar: {}, type: 'noun'});
            expect(sutNoun.isolateScope().term).toEqual(null);
            sutNoun.isolateScope().onCompoundTermType('name_noun');
            expect(sutNoun.isolateScope().compound.terms[0]).toEqual({name: 'one', grammar: {}, type: 'name'});
            expect(sutNoun.isolateScope().compound.terms[1]).toEqual({name: 'two', grammar: {}, type: 'noun'});
            expect(sutNoun.isolateScope().term).toEqual(null);
            sutNoun.isolateScope().onCompoundTermType('adjective_name');
            expect(sutNoun.isolateScope().compound.terms[0]).toEqual({name: 'one', grammar: {}, type: 'adj'});
            expect(sutNoun.isolateScope().compound.terms[1]).toEqual({name: 'two', grammar: {}, type: 'name'});
            expect(sutNoun.isolateScope().term).toEqual(null);
            sutNoun.isolateScope().onCompoundTermType('noun_name');
            expect(sutNoun.isolateScope().compound.terms[0]).toEqual({name: 'one', grammar: {}, type: 'noun'});
            expect(sutNoun.isolateScope().compound.terms[1]).toEqual({name: 'two', grammar: {}, type: 'name'});
            expect(sutNoun.isolateScope().term).toEqual(null);
            sutNoun.isolateScope().name = 'one two three';
            sutNoun.isolateScope().onAddTermPressed();
            sutNoun.isolateScope().onCompoundTermType('adjective_noun_noun');
            expect(sutNoun.isolateScope().compound.terms[0]).toEqual({name: 'one', grammar: {}, type: 'adj'});
            expect(sutNoun.isolateScope().compound.terms[1]).toEqual({name: 'two', grammar: {}, type: 'noun'});
            expect(sutNoun.isolateScope().compound.terms[2]).toEqual({name: 'three', grammar: {}, type: 'noun'});
            expect(sutNoun.isolateScope().term).toEqual(null);
            sutNoun.isolateScope().onCompoundTermType('single_noun');
            expect(sutNoun.isolateScope().term).toEqual({name: 'one two three', grammar: {}, type: 'noun'});
        });

        it('entityTerms primary button must be enabled if term is selected and terms count more then 1', function () {
          sutNoun.isolateScope().selectedTerm = undefined;
          sutNoun.isolateScope().entity.terms = [];

          expect(sutNoun.isolateScope().isPrimaryButtonEnabled()).toBeFalsy();

          sutNoun.isolateScope().selectedTerm = undefined;
          sutNoun.isolateScope().entity.terms = [1, 2];

          expect(sutNoun.isolateScope().isPrimaryButtonEnabled()).toBeFalsy();

          sutNoun.isolateScope().selectedTerm = 'term';
          sutNoun.isolateScope().entity.terms = [];

          expect(sutNoun.isolateScope().isPrimaryButtonEnabled()).toBeFalsy();

          sutNoun.isolateScope().selectedTerm = 'term';
          sutNoun.isolateScope().entity.terms = [1, 2];

          expect(sutNoun.isolateScope().isPrimaryButtonEnabled()).toBeTruthy();

        });

        it('entityTerms pressed on primary should move selected term on top', function () {
          var selectedTerm = {name: 'selectedTerm'};
          sutNoun.isolateScope().selectedTerm = selectedTerm;
          sutNoun.isolateScope().entity.terms = [{}, {}, selectedTerm];

          expect(sutNoun.isolateScope().entity.terms[0]).toEqual({});
          sutNoun.isolateScope().onPrimaryButtonPressed();
          expect(sutNoun.isolateScope().entity.terms[0]).toEqual(selectedTerm);
        });

        it('entityTerms if select simple term should be defined selectedTerm, name and term', function () {
          expect(sutNoun.isolateScope().term).toBeNull();
          sutNoun.isolateScope().name = 'noun';
          sutNoun.isolateScope().$digest();
          sutNoun.isolateScope().onAddTermPressed();
          sutNoun.isolateScope().onAddTermGrammarPressed();
          sutNoun.isolateScope().$digest();
          sutNoun.isolateScope().selectedTerm = undefined;
          var selectedTerm = sutNoun.isolateScope().entity.terms[0];
          sutNoun.isolateScope().$digest();
          sutNoun.isolateScope().termSelect(selectedTerm);
          sutNoun.isolateScope().$digest();
          expect(sutNoun.isolateScope().selectedTerm).toEqual(selectedTerm);
          expect(sutNoun.isolateScope().name).toEqual('noun');
          expect(sutNoun.isolateScope().term).toBeDefined();
          sutNoun.isolateScope().$digest();
          sutNoun.isolateScope().termSelect(selectedTerm);
          sutNoun.isolateScope().$digest();
          expect(sutNoun.isolateScope().selectedTerm).toBeNull();
          expect(sutNoun.isolateScope().name).toBeNull();
          expect(sutNoun.isolateScope().term).toBeNull();

        });

        it('entityTerms if select compound term should be defined selectedTerm, name and compound.terms', function () {
          expect(sutNoun.isolateScope().term).toBeNull();
          expect(sutNoun.isolateScope().compound.terms.length).toEqual(0);
          sutNoun.isolateScope().name = 'adjective noun';
          expect(sutNoun.isolateScope().compound.isTypeVisible).toBeFalsy();
          sutNoun.isolateScope().onAddTermPressed();
          expect(sutNoun.isolateScope().compound.isTypeVisible).toBeTruthy();
          sutNoun.isolateScope().onCompoundTermType(LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN);
          sutNoun.isolateScope().onAddTermGrammarPressed();
          expect(sutNoun.isolateScope().compound.isTypeVisible).toBeFalsy();
          sutNoun.isolateScope().selectedTerm = undefined;
          var selectedTerm = sutNoun.isolateScope().entity.terms[0];
          sutNoun.isolateScope().termSelect(selectedTerm);
          expect(sutNoun.isolateScope().compound.isTypeVisible).toBeFalsy();
          expect(sutNoun.isolateScope().selectedTerm).toEqual(selectedTerm);
          expect(sutNoun.isolateScope().name).toEqual('adjective noun');
          expect(sutNoun.isolateScope().term).toBeNull();
          expect(sutNoun.isolateScope().compound.terms.length).toEqual(2);
        });



    });
})();