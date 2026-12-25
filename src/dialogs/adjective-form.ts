import { LANGUAGE } from '../core/data/language';
import { IRREGULAR } from '../core/data/irregular';
import { utilsService } from '../core/services/utils';

export function createAdjectiveForm(source: () => { name: string; grammar: any } | null | undefined) {
    const scope = {
        get name(): string {
            return source()?.name ?? '';
        },
        get grammar(): any {
            return source()?.grammar;
        },
    };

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
    scope.grammar.isValid = () => {
      return utilsService.isAdjValid(scope.grammar);
    };

    //TODO move to service
    function countSyllables(word: any) {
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

    function initAdjectiveGrammar(name: any) {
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

    function setAdjectiveGrammar(states: any) {
      scope.grammar.positive = states.positive;
      scope.grammar.comparative = states.comparative;
      scope.grammar.superlative = states.superlative;
    }

    function  handleSameValues(adjective: any) {
      if (adjective.positive === adjective.comparative && adjective.positive === adjective.superlative) {
        return {positive: adjective.positive, comparative: '', superlative: ''}
      }
      return adjective;
    }

    !scope.grammar.isValid() && initAdjectiveGrammar(scope.name);
    return scope;
}
