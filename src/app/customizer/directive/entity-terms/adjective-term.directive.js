(function() {
  'use strict';

  /**
   * Directive for describe adjective grammar ...
   */

  var module = angular.module('customizerApp');
  module.directive('adjectiveTerm', adjectiveTermDirective);

  function adjectiveTermDirective(LANGUAGE, IRREGULAR, UtilsService) {

    function link(scope, element, attrs) {

      /**
       * Positive form of adjective
       * @type {string}
       */
      scope.grammar.positive = scope.grammar.positive || '';

      /**
       * Comparative form of adjective
       * @type {string}
       */
      scope.grammar.comparative = scope.grammar.comparative || "";

      /**
       * Superlative form of adjective
       * @type {string}
       */
      scope.grammar.superlative = scope.grammar.superlative || "";

      /**
       * Check noun grammar in correct state
       * @returns {boolean}
       */
      scope.grammar.isValid = function () {
        return UtilsService.isAdjValid(scope.grammar);
      };

      //TODO move to service
      function countSyllables(word) {
        var vowels = LANGUAGE.EN.VOWELS;
        var numVowels = 0;
        var lastWasVowel = false;
        for (var wordIndex in word) {
          var foundVowel = false;
          var wordLetter = word.charAt(wordIndex);
          for (var vowelIndex in vowels)
          {
            var vowel = vowels[vowelIndex];
            //don't count diphthongs
            if ((vowel === wordLetter) && lastWasVowel)
            {
              foundVowel = true;
              lastWasVowel = true;
              break;
            }
            else if (vowel === wordLetter && !lastWasVowel)
            {
              numVowels++;
              foundVowel = true;
              lastWasVowel = true;
              break;
            }
          }
          // If full cycle and no vowel found, set lastWasVowel to false;
          if (!foundVowel)
            lastWasVowel = false;
        }
        // Remove es, it's _usually? silent
        if (word.length > 2 && word.substring(word.length - 2) == "es") {
          numVowels--;
        }
        // remove silent e
        else if (word.length > 1 && word.substring(word.length - 1) == "e") {
          numVowels--;
        }
        return numVowels;
      }

      function initAdjectiveGrammar(name) {
        var irregularAdjective = IRREGULAR.EN.ADJECTIVES[name.toLowerCase()];
        if(irregularAdjective) {
          var states = handleSameValues(irregularAdjective)
          setAdjectiveGrammar(states);
          return;
        }

        var syllables = countSyllables(name);
        if(syllables >= 2) {
          setAdjectiveGrammar({positive: name, comparative: 'more ' + name, superlative: 'most ' + name});
          return;
        }

        setAdjectiveGrammar({positive: name, comparative: name + 'er', superlative: name + 'est'});
      }

      function setAdjectiveGrammar(states) {
        scope.grammar.positive = states.positive;
        scope.grammar.comparative = states.comparative;
        scope.grammar.superlative = states.superlative;
      }

      function  handleSameValues(adjective) {
        if (adjective.positive === adjective.comparative && adjective.positive === adjective.superlative) {
          return {positive: adjective.positive, comparative: '', superlative: ''}
        }
        return adjective; 
      }

      !scope.grammar.isValid() && initAdjectiveGrammar(scope.name);

    }

    return {
      scope: {
        name: '=adjectiveName',
        grammar: '=adjectiveGrammar'
      },
      restrict : 'E',
      link : link,
      templateUrl : 'app/customizer/directive/entity-terms/adjective-term.template.html'
    };
  }

})();