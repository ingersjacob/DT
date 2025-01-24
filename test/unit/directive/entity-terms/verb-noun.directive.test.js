(function() {
  'use strict';

  describe('verbTerm test', function() {

    var $compile,
        $rootScope,
        $verbScope;
    var sutVerb;

    var LANGUAGE;


    function getVerbTermDirective(scope) {
      var verb = $compile('<verb-term verb-name="verb.name" verb-grammar="verb.grammar"></verb-term>')(scope);
      $rootScope.$digest();
      return verb;
    }

    beforeEach(function() {
      module('customizerApp', function ($translateProvider) {
        $translateProvider.translations('en', {});
      });
      inject(function(_$compile_, _$rootScope_, _LANGUAGE_, Entity) {
        $compile = _$compile_;
        $rootScope = _$rootScope_;
        $verbScope = $rootScope.$new();
        LANGUAGE = _LANGUAGE_;
      });
    });

    it('verbTerm verb grammar should correct transform forms with irregular words', function () {

      $verbScope.verb = {};
      $verbScope.verb.name = 'verb';
      $verbScope.verb.grammar = {};
      sutVerb = getVerbTermDirective($verbScope);

      expect(sutVerb.isolateScope().grammar.todo).toEqual('verb');
      expect(sutVerb.isolateScope().grammar.nowdoes).toEqual('verbs');
      expect(sutVerb.isolateScope().grammar.yesterdaydid).toEqual('verbed');
      expect(sutVerb.isolateScope().grammar.hasdone).toEqual('verbed');
      expect(sutVerb.isolateScope().grammar.isdoing).toEqual('verbing');

      $verbScope.verb = {};
      $verbScope.verb.name = 'be';
      $verbScope.verb.grammar = {};
      sutVerb = getVerbTermDirective($verbScope);

      expect(sutVerb.isolateScope().grammar.todo).toEqual('be');
      expect(sutVerb.isolateScope().grammar.nowdoes).toEqual('is');
      expect(sutVerb.isolateScope().grammar.yesterdaydid).toEqual('was');
      expect(sutVerb.isolateScope().grammar.hasdone).toEqual('been');
      expect(sutVerb.isolateScope().grammar.isdoing).toEqual('being');

    });

    it('verbTerm is valid if exist at least one proverbs', function () {
      $verbScope.verb = {};
      $verbScope.verb.name = 'be';
      $verbScope.verb.grammar = {};
      sutVerb = getVerbTermDirective($verbScope);
      expect(sutVerb.isolateScope().grammar.isValid()).toBeTruthy();
      sutVerb.isolateScope().grammar.isdoing = null;
      expect(sutVerb.isolateScope().grammar.isValid()).toBeFalsy();
    });

    it('verbTerm verb grammar should correct case insensitive transform forms with predefined irregular words', function () {
      $verbScope.verb = {};
      $verbScope.verb.name = 'have'.toUpperCase();
      $verbScope.verb.grammar = {};
      sutVerb = getVerbTermDirective($verbScope);

      expect(sutVerb.isolateScope().grammar.todo).toEqual('have');
      expect(sutVerb.isolateScope().grammar.nowdoes).toEqual('has');
      expect(sutVerb.isolateScope().grammar.yesterdaydid).toEqual('had');
      expect(sutVerb.isolateScope().grammar.hasdone).toEqual('had');
      expect(sutVerb.isolateScope().grammar.isdoing).toEqual('having');

      $verbScope.verb = {};
      $verbScope.verb.name = 'be'.toUpperCase();
      $verbScope.verb.grammar = {};
      sutVerb = getVerbTermDirective($verbScope);

      expect(sutVerb.isolateScope().grammar.todo).toEqual('be');
      expect(sutVerb.isolateScope().grammar.nowdoes).toEqual('is');
      expect(sutVerb.isolateScope().grammar.yesterdaydid).toEqual('was');
      expect(sutVerb.isolateScope().grammar.hasdone).toEqual('been');
      expect(sutVerb.isolateScope().grammar.isdoing).toEqual('being');
    });

  });
})();