import { IRREGULAR } from '../core/data/irregular';
import { utilsService } from '../core/services/utils';

export function createVerbForm(source: () => { name: string; grammar: any } | null | undefined) {
    const scope = {
        get name(): string {
            return source()?.name ?? '';
        },
        get grammar(): any {
            return source()?.grammar;
        },
    };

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
    scope.grammar.isValid = () => {
        return utilsService.isVerbValid(scope.grammar);
    };

    function initVerbGrammar(name: any) {
        const irregularVerb = IRREGULAR.EN.VERBS[name.toLowerCase()];
        if (irregularVerb) {
            setVerbGrammar(irregularVerb);
            return;
        }

        const verbStates: any = {};
        verbStates.todo = name;
        verbStates.nowdoes = name + 's';
        verbStates.yesterdaydid = name + 'ed';
        verbStates.hasdone = name + 'ed';
        verbStates.isdoing = name + 'ing';
        setVerbGrammar(verbStates);
    }

    function setVerbGrammar(states: any) {
        scope.grammar.todo = states.todo;
        scope.grammar.nowdoes = states.nowdoes;
        scope.grammar.yesterdaydid = states.yesterdaydid;
        scope.grammar.hasdone = states.hasdone;
        scope.grammar.isdoing = states.isdoing;
    }

    //init grammar if is not defined
    !scope.grammar.isValid() && initVerbGrammar(scope.name);

    return scope;
}
