(function() {
  'use strict';

  describe('adjectiveTerm test', function() {

    var $compile,
        $rootScope,
        $adjectiveScope;
    var sutAdjective;

    var LANGUAGE;


    function getAdjectiveTermDirective(scope) {
      var adjective = $compile('<adjective-term adjective-name="adjective.name" adjective-grammar="adjective.grammar"></adjective-term>')(scope);
      $rootScope.$digest();
      return adjective;
    }

    beforeEach(function() {
      module('customizerApp', function ($translateProvider) {
        $translateProvider.translations('en', {});
      });
      inject(function(_$compile_, _$rootScope_, _LANGUAGE_, Entity) {
        $compile = _$compile_;
        $rootScope = _$rootScope_;
        $adjectiveScope = $rootScope.$new();
        LANGUAGE = _LANGUAGE_;
      });
    });

    it('adjectiveTerm adjective grammar should correct transform forms with irregular words', function () {

      $adjectiveScope.adjective = {};
      $adjectiveScope.adjective.name = 'hard';
      $adjectiveScope.adjective.grammar = {};
      sutAdjective = getAdjectiveTermDirective($adjectiveScope);

      expect(sutAdjective.isolateScope().grammar.positive).toEqual('hard');
      expect(sutAdjective.isolateScope().grammar.comparative).toEqual('harder');
      expect(sutAdjective.isolateScope().grammar.superlative).toEqual('hardest');

      $adjectiveScope.adjective = {};
      $adjectiveScope.adjective.name = 'beautiful';
      $adjectiveScope.adjective.grammar = {};
      sutAdjective = getAdjectiveTermDirective($adjectiveScope);

      expect(sutAdjective.isolateScope().grammar.positive).toEqual('beautiful');
      expect(sutAdjective.isolateScope().grammar.comparative).toEqual('more beautiful');
      expect(sutAdjective.isolateScope().grammar.superlative).toEqual('most beautiful');

      $adjectiveScope.adjective = {};
      $adjectiveScope.adjective.name = 'good';
      $adjectiveScope.adjective.grammar = {};
      sutAdjective = getAdjectiveTermDirective($adjectiveScope);

      expect(sutAdjective.isolateScope().grammar.positive).toEqual('good');
      expect(sutAdjective.isolateScope().grammar.comparative).toEqual('better');
      expect(sutAdjective.isolateScope().grammar.superlative).toEqual('best');

    });

    it('adjectiveTerm is valid if exist at least one form of adjectives', function () {
      $adjectiveScope.adjective = {};
      $adjectiveScope.adjective.name = 'be';
      $adjectiveScope.adjective.grammar = {};
      sutAdjective = getAdjectiveTermDirective($adjectiveScope);
      expect(sutAdjective.isolateScope().grammar.isValid()).toBeTruthy();
      sutAdjective.isolateScope().grammar.positive = null;
      expect(sutAdjective.isolateScope().grammar.isValid()).toBeFalsy();
    });

    it('adjective grammar should correct case insensitive transform forms with predefined irregular words', function () {
      $adjectiveScope.adjective = {};
      $adjectiveScope.adjective.name = 'good'.toUpperCase();
      $adjectiveScope.adjective.grammar = {};
      sutAdjective = getAdjectiveTermDirective($adjectiveScope);

      expect(sutAdjective.isolateScope().grammar.positive).toEqual('good');
      expect(sutAdjective.isolateScope().grammar.comparative).toEqual('better');
      expect(sutAdjective.isolateScope().grammar.superlative).toEqual('best');

      $adjectiveScope.adjective = {};
      $adjectiveScope.adjective.name = 'much'.toUpperCase();
      $adjectiveScope.adjective.grammar = {};
      sutAdjective = getAdjectiveTermDirective($adjectiveScope);

      expect(sutAdjective.isolateScope().grammar.positive).toEqual('much');
      expect(sutAdjective.isolateScope().grammar.comparative).toEqual('more');
      expect(sutAdjective.isolateScope().grammar.superlative).toEqual('most');
    });

  });
})();