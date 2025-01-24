(function() {
  'use strict';

  describe('nounTerm test', function() {

    var $compile,
        $rootScope,
        $nounScope;
    var sutNoun;

    var LANGUAGE;


    function getNounTermDirective(scope) {
      var noun = $compile('<noun-term noun-name="noun.name" noun-grammar="noun.grammar"></noun-term>')(scope);
      $rootScope.$digest();
      return noun;
    }

    // Load your module.
    beforeEach(function() {
      module('customizerApp', function ($translateProvider) {
        $translateProvider.translations('en', {});
      });
      inject(function(_$compile_, _$rootScope_, _LANGUAGE_, Entity) {
        $compile = _$compile_;
        $rootScope = _$rootScope_;
        $nounScope = $rootScope.$new();
        LANGUAGE = _LANGUAGE_;
      });
    });

    it('nounTerm noun grammar should correct transform plural form', function () {

      $nounScope.noun = {};
      $nounScope.noun.name = 'noun';
      $nounScope.noun.grammar = {};
      sutNoun = getNounTermDirective($nounScope);

      expect(sutNoun.isolateScope().grammar.singular).toEqual('noun');
      expect(sutNoun.isolateScope().grammar.plural).toEqual('nouns');

      $nounScope.noun = {};
      $nounScope.noun.name = 'sheep';
      $nounScope.noun.grammar = {};
      sutNoun = getNounTermDirective($nounScope);

      expect(sutNoun.isolateScope().grammar.singular).toEqual('sheep');
      expect(sutNoun.isolateScope().grammar.plural).toEqual('sheep');

      $nounScope.noun = {};
      $nounScope.noun.name = 'wish';
      $nounScope.noun.grammar = {};
      sutNoun = getNounTermDirective($nounScope);

      expect(sutNoun.isolateScope().grammar.singular).toEqual('wish');
      expect(sutNoun.isolateScope().grammar.plural).toEqual('wishes');

      $nounScope.noun = {};
      $nounScope.noun.name = 'cry';
      $nounScope.noun.grammar = {};
      sutNoun = getNounTermDirective($nounScope);

      expect(sutNoun.isolateScope().grammar.singular).toEqual('cry');
      expect(sutNoun.isolateScope().grammar.plural).toEqual('cries');

    });

    it('nounTerm is valid if checkexed at least one pronouns', function () {
      $nounScope.noun = {};
      $nounScope.noun.name = 'sheep';
      $nounScope.noun.grammar = {};
      sutNoun = getNounTermDirective($nounScope);
      expect(sutNoun.isolateScope().grammar.isValid()).toBeFalsy();
      sutNoun.isolateScope().grammar.he = true;
      expect(sutNoun.isolateScope().grammar.isValid()).toBeTruthy();
      sutNoun.isolateScope().grammar.singular = '';
      sutNoun.isolateScope().$digest();
      expect(sutNoun.isolateScope().grammar.isValid()).toBeTruthy();
      sutNoun.isolateScope().grammar.plural = '';
      expect(sutNoun.isolateScope().grammar.isValid()).toBeFalsy();
      sutNoun.isolateScope().grammar.singular = 'sheep';
      expect(sutNoun.isolateScope().grammar.isValid()).toBeFalsy();
      sutNoun.isolateScope().grammar.he = true;
      expect(sutNoun.isolateScope().grammar.isValid()).toBeTruthy();
    });

    // it('entityTerms isSpecialNounEnding should be true if ending is like s, x, z, ch, sh ', function () {
    //   expect(sutNoun.isolateScope().isSpecialNounEnding('class')).toBeTruthy();
    //   expect(sutNoun.isolateScope().isSpecialNounEnding('box')).toBeTruthy();
    //   expect(sutNoun.isolateScope().isSpecialNounEnding('buzz')).toBeTruthy();
    //   expect(sutNoun.isolateScope().isSpecialNounEnding('scratch')).toBeTruthy();
    //   expect(sutNoun.isolateScope().isSpecialNounEnding('cash')).toBeTruthy();
    // });

    // it('entityTerms pronouns must be hidden if there is no singular form or npin forms are hidden ', function() {
    //     sutNoun.isolateScope().singular = undefined;
    //     sutNoun.isolateScope().showNounForms = true;
    //
    //     expect(sutNoun.isolateScope().isSingular()).toBeFalsy();
    //
    //     sutNoun.isolateScope().singular = 'value';
    //     expect(sutNoun.isolateScope().isSingular()).toBeTruthy();
    //
    //     sutNoun.isolateScope().singular = '';
    //     expect(sutNoun.isolateScope().isSingular()).toBeFalsy();
    //
    //     sutNoun.isolateScope().singular = 'some';
    //     sutNoun.isolateScope().type = LANGUAGE.WORD_TYPE.VERB;
    //     sutNoun.isolateScope().$digest();
    //     expect(sutNoun.isolateScope().isSingular()).toBeFalsy();
    //
    // });

    it('nounTerm noun grammar should correct case insensitive transform plural form with predefined words', function () {
      $nounScope.noun = {};
      $nounScope.noun.name = 'sheep'.toUpperCase();
      $nounScope.noun.grammar = {};
      sutNoun = getNounTermDirective($nounScope);

      expect(sutNoun.isolateScope().grammar.singular).toEqual('SHEEP');
      expect(sutNoun.isolateScope().grammar.plural).toEqual('sheep');

      $nounScope.noun = {};
      $nounScope.noun.name = 'goose'.toUpperCase();
      $nounScope.noun.grammar = {};
      sutNoun = getNounTermDirective($nounScope);

      expect(sutNoun.isolateScope().grammar.singular).toEqual('GOOSE');
      expect(sutNoun.isolateScope().grammar.plural).toEqual('geese');
    });


  });
})();