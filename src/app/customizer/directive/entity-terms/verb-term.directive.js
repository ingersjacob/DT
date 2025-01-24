(function() {
  'use strict';

  /**
   * Directive for describe verb grammar ...
   */

  var module = angular.module('customizerApp');
  module.directive('verbTerm', verbTermDirective);

  function verbTermDirective(IRREGULAR, UtilsService) {

    function link(scope, element, attrs) {

      /**
       * ttodo state
       * @type {string}
       */
      scope.grammar.todo = scope.grammar.todo || '';

      /**
       * nowdoes state
       * @type {string}
       */
      scope.grammar.nowdoes = scope.grammar.nowdoes || '';

      /**
       * yesterdaydid state
       * @type {string}
       */
      scope.grammar.yesterdaydid = scope.grammar.yesterdaydid || '';

      /**
       * hasdone state
       * @type {string}
       */
      scope.grammar.hasdone = scope.grammar.hasdone || '';

      /**
       * isdoing state
       * @type {string}
       */
      scope.grammar.isdoing = scope.grammar.isdoing || '';

      /**
       * Check verb grammar in correct state
       * @returns {boolean}
       */
      scope.grammar.isValid = function () {
        return UtilsService.isVerbValid(scope.grammar)
      };

      function initVerbGrammar(name) {
        var irregularVerb = IRREGULAR.EN.VERBS[name.toLowerCase()];
        if (irregularVerb) {
          setVerbGrammar(irregularVerb);
          return;
        }

        var verbStates = {};
        verbStates.todo = name;
        verbStates.nowdoes = name + 's';
        verbStates.yesterdaydid = name + 'ed';
        verbStates.hasdone = name + 'ed';
        verbStates.isdoing = name + 'ing';
        setVerbGrammar(verbStates);
      }

      function setVerbGrammar(states) {
        scope.grammar.todo = states.todo;
        scope.grammar.nowdoes = states.nowdoes;
        scope.grammar.yesterdaydid = states.yesterdaydid;
        scope.grammar.hasdone = states.hasdone;
        scope.grammar.isdoing = states.isdoing;
      }

      //init grammar if is not defined
      !scope.grammar.isValid() && initVerbGrammar(scope.name);
    }

    return {
      scope: {
        name: '=verbName',
        grammar: '=verbGrammar'
      },
      restrict : 'E',
      link : link,
      templateUrl : 'app/customizer/directive/entity-terms/verb-term.template.html'
    };
  }

})();