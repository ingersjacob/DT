import type { Watches } from '../core/runtime';
import { IRREGULAR } from '../core/data/irregular';
import { utilsService } from '../core/services/utils';

export function createNounForm(source: () => { name: string; grammar: any } | null | undefined, watches: Watches) {
    const scope = {
        get name(): string {
            return source()?.name ?? '';
        },
        get grammar(): any {
            return source()?.grammar;
        },
        translateValues: { name: '' },
    };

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
    scope.grammar.isValid = () => {
        return utilsService.isNounValid(scope.grammar);
    };

    //TODO move to language service
    function isSpecialNounEnding(word: any) {
        if (word.length <= 2) {
            return false;
        }
        //TODO move to language constant
        const specialEndings: any[] = ['s', 'x', 'z', 'ch', 'sh'];
        return isEqualEndOfWord(word, specialEndings);
    }

    //TODO move to language service
    function isEqualEndOfWord(word: any, endings: any) {
        for (let i = 0; i < endings.length; i++) {
            if (word.substring(word.length - endings[i].length) === endings[i]) {
                return true;
            }
        }
        return false;
    }

    function initNounGrammar(name: any) {
        const irregularPluralNoun = IRREGULAR.EN.NOUNS[name.toLowerCase()];
        if (irregularPluralNoun) {
            setNounGrammar({ singular: name, plural: irregularPluralNoun });
            return;
        }

        if (isSpecialNounEnding(name)) {
            setNounGrammar({ singular: name, plural: name + 'es' });
            return;
        }

        const isYNounEnding = name[name.length - 1] === 'y';
        if (isYNounEnding) {
            setNounGrammar({ singular: name, plural: name.substring(0, name.length - 1) + 'ies' });
            return;
        }

        !scope.grammar.isValid() && setNounGrammar({ singular: name, plural: name + 's' });
    }

    function setNounGrammar(states: any) {
        scope.grammar.singular = states.singular;
        scope.grammar.plural = states.plural;
    }

    watches.watch(
        () => {
            return scope.grammar?.singular;
        },
        (newValue: any, oldValue: any) => {
            if (newValue === oldValue) {
                return;
            }

            if (!newValue && scope.grammar) {
                scope.grammar.he = false;
                scope.grammar.she = false;
                scope.grammar.it = false;
            }
        },
    );

    //init grammar if is not defined
    !scope.grammar.isValid() && initNounGrammar(scope.name);

    return scope;
}
