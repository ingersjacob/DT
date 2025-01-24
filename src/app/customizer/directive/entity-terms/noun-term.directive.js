(function() {
  'use strict';

  /**
   * Directive for describe noun grammar ...
   */

  var module = angular.module('customizerApp');
  module.directive('nounTerm', nounTermDirective);

  function nounTermDirective(IRREGULAR, UtilsService) {

    function link(scope, element, attrs) {

      scope.translateValues = { name: scope.name };

      /**
       * Singular form of noun
       * @type {string}
       */
      scope.grammar.singular = scope.grammar.singular || '';

      /**
       * Plural form of noun
       * @type {string}
       */
      scope.grammar.plural = scope.grammar.plural || '';

      /**
       * Flag on selection pronoun 'he'
       * @type {boolean}
       */
      scope.grammar.he = scope.grammar.he || false;

      /**
       * Flag on selection pronoun 'she'
       * @type {boolean}
       */
      scope.grammar.she = scope.grammar.she || false;

      /**
       * Flag on selection pronoun 'it'
       * @type {boolean}
       */
      scope.grammar.it = scope.grammar.it || false;

      /**
       * Check noun grammar in correct state
       * @returns {boolean}
       */
      scope.grammar.isValid = function () {
        return UtilsService.isNounValid(scope.grammar)
      };

      //TODO move to language service
      function isSpecialNounEnding(word) {
        if(word.length <= 2) {
          return false;
        }
        //TODO move to language constant
        var specialEndings = ['s', 'x', 'z', 'ch', 'sh'];
        return isEqualEndOfWord(word, specialEndings);
      }

      //TODO move to language service
      function isEqualEndOfWord(word, endings) {
        for (var i = 0; i < endings.length; i++) {
          if(word.substring(word.length - endings[i].length) === endings[i]) {
            return true;
          }
        }
        return false;
      }

      function initNounGrammar(name) {
        var irregularPluralNoun = IRREGULAR.EN.NOUNS[name.toLowerCase()];
        if (irregularPluralNoun) {
          setNounGrammar({singular: name, plural: irregularPluralNoun});
          return;
        }

        if (isSpecialNounEnding(name)) {
          setNounGrammar({singular: name, plural: name + 'es'});
          return;
        }

        var isYNounEnding = name[name.length - 1] === 'y';
        if (isYNounEnding) {
          setNounGrammar({singular: name, plural: name.substring(0, name.length - 1) + 'ies'});
          return;
        }

        !scope.grammar.isValid() && setNounGrammar({singular: name, plural: name + 's'});
      }

      function setNounGrammar(states) {
        scope.grammar.singular = states.singular;
        scope.grammar.plural = states.plural;
      }

      scope.$watch('grammar.singular', function (newValue, oldValue) {
        if (newValue === oldValue) {
          return;
        }

        if (!newValue && scope.grammar) {
          scope.grammar.he = false;
          scope.grammar.she = false;
          scope.grammar.it = false;
        }

      });
      //init grammar if is not defined
      !scope.grammar.isValid() && initNounGrammar(scope.name);

    }

    return {
      scope: {
        name: '=nounName',
        grammar: '=nounGrammar',
      },
      restrict : 'E',
      link : link,
      templateUrl : 'app/customizer/directive/entity-terms/noun-term.template.html'
    };
  }

})();