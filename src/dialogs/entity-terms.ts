import { createAdjectiveForm } from './adjective-form';
import { createNounForm } from './noun-form';
import { createVerbForm } from './verb-form';
import type { Watches } from '../core/runtime';
import { CONSTANTS } from '../core/data/constants';
import { LANGUAGE } from '../core/data/language';
import { Term } from '../core/model/term';
import { modelManager } from '../core/services/model-manager';
import { utilsService } from '../core/services/utils';
import { emit } from '../core/events';
import { isUndefined, equals, isDefined } from '../core/lib/objects';
import * as _ from '../core/lib/collections';

export function createEntityTerms(entity: any, watches: Watches) {
    const scope: any = { entity };
    let stopWatchName: any = null;

    /**
     * Term type
     * @type {string}
     */
    scope.type = LANGUAGE.WORD_TYPE.NOUN;

    /**
     * Value of 'name' field
     * @type {string|undefined}
     */
    scope.name = undefined;

    /**
     * Object of single term definition
     * @type {{}|null}
     */
    scope.term = null;

    /**
     * Object of compound terms properties
     */
    scope.compound = {};

    /**
     * Compound terms type
     * @type {string|null}
     */
    scope.compound.type = null;

    /**
     * Property of visibility compound types area
     * @type {boolean}
     */
    scope.compound.isTypeVisible = false;

    /**
     * Array of term names entered in 'name' field
     * @type {[]|null}
     */
    scope.compound.names = null;

    /**
     * Array of compound terms objects
     * @type {Array}
     */
    scope.compound.terms = [];

    /**
     * Selected term from defined terms list
     * @type {{}|undefined}
     */
    scope.selectedTerm = undefined;

    scope.isAddButtonDisabled = () => {
        return isUndefined(scope.name) || equals('', scope.name);
    };

    scope.isCategoryRadioDisabled = () => {
        return scope.entity.terms.length > 0;
    };

    scope.onAddTermPressed = () => {
        stopWatchName = watchName();
        reset();
        const words = scope.name.split(' ');
        if (words.length > 1 && scope.type === LANGUAGE.WORD_TYPE.NOUN) {
            scope.compound.names = words;
            scope.compound.isTypeVisible = true;
            return;
        }

        const res = _.find(scope.entity.terms, (t: any) => {
            return equals(t.name, scope.name);
        });

        if (isDefined(res)) {
            return;
        }

        switch (scope.type) {
            case LANGUAGE.WORD_TYPE.NOUN:
            case LANGUAGE.WORD_TYPE.VERB:
            case LANGUAGE.WORD_TYPE.ADJECTIVE: {
                scope.term = { name: scope.name, grammar: {}, type: scope.type };
                break;
            }
            case LANGUAGE.WORD_TYPE.PROPER_NAME: {
                scope.entity.terms.push(createProperNameTerm(scope.name));
                break;
            }
            default: {
                console.log(scope.type + ' type is not word type');
            }
        }
    };

    scope.onAddTermGrammarPressed = () => {
        if (scope.compound.terms.length > 0) {
            addTerm(createCompoundTerm(scope.name, scope.compound.type, scope.compound.terms), scope.selectedTerm);
            reset();
            scope.name = null;
            return;
        }

        switch (scope.type) {
            case LANGUAGE.WORD_TYPE.NOUN: {
                addTerm(createNounTerm(scope.name, scope.term.grammar), scope.selectedTerm);
                break;
            }
            case LANGUAGE.WORD_TYPE.VERB: {
                addTerm(createVerbTerm(scope.name, scope.term.grammar), scope.selectedTerm);
                break;
            }
            case LANGUAGE.WORD_TYPE.ADJECTIVE: {
                addTerm(createAdjectiveTerm(scope.name, scope.term.grammar), scope.selectedTerm);
                break;
            }
        }
        reset();
        scope.name = null;
    };

    function addTerm(term: any, selectedTerm: any) {
        if (scope.entity.terms && scope.entity.terms.length === 0) {
            scope.entity.type = term.type;
        }
        if (selectedTerm) {
            scope.entity.terms.splice(scope.entity.terms.indexOf(selectedTerm), 1, term);
        } else {
            scope.entity.terms.push(term);
        }
    }

    scope.onCompoundTermType = (compoundTermType: any) => {
        scope.compound.terms = [];
        scope.term = null;

        switch (compoundTermType) {
            case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN: {
                scope.compound.terms = [
                    { name: scope.compound.names[0], grammar: {}, type: LANGUAGE.WORD_TYPE.ADJECTIVE },
                    { name: scope.compound.names[1], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN },
                ];
                break;
            }
            case LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NOUN: {
                scope.compound.terms = [
                    { name: scope.compound.names[0], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN },
                    { name: scope.compound.names[1], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN },
                ];
                break;
            }
            case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NAME: {
                scope.compound.terms = [
                    { name: scope.compound.names[0], grammar: {}, type: LANGUAGE.WORD_TYPE.ADJECTIVE },
                    { name: scope.compound.names[1], grammar: {}, type: LANGUAGE.WORD_TYPE.PROPER_NAME },
                ];
                break;
            }
            case LANGUAGE.COMPOUND_TERM_TYPE.NAME_NOUN: {
                scope.compound.terms = [
                    { name: scope.compound.names[0], grammar: {}, type: LANGUAGE.WORD_TYPE.PROPER_NAME },
                    { name: scope.compound.names[1], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN },
                ];
                break;
            }
            case LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NAME: {
                scope.compound.terms = [
                    { name: scope.compound.names[0], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN },
                    { name: scope.compound.names[1], grammar: {}, type: LANGUAGE.WORD_TYPE.PROPER_NAME },
                ];
                break;
            }
            case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN_NOUN: {
                scope.compound.terms = [
                    { name: scope.compound.names[0], grammar: {}, type: LANGUAGE.WORD_TYPE.ADJECTIVE },
                    { name: scope.compound.names[1], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN },
                    { name: scope.compound.names[2], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN },
                ];
                break;
            }
            case LANGUAGE.COMPOUND_TERM_TYPE.SINGLE_NOUN: {
                scope.term = { name: scope.name, grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN };
                break;
            }
            default: {
                scope.compound.terms = [];
                console.log(scope.compound.type + ' compound term type is no defined');
            }
        }
    };

    function createNounTerm(name: any, termGrammar: any) {
        const term = new Term(name, LANGUAGE.WORD_TYPE.NOUN);
        term.setNounGrammar(termGrammar.singular, termGrammar.plural, termGrammar.he, termGrammar.she, termGrammar.it);
        return term;
    }

    function createAdjectiveTerm(name: any, termGrammar: any) {
        const term = new Term(name, LANGUAGE.WORD_TYPE.ADJECTIVE);
        term.setAdjectiveGrammar(termGrammar.positive, termGrammar.comparative, termGrammar.superlative);
        return term;
    }

    function createVerbTerm(name: any, termGrammar: any) {
        const term = new Term(name, LANGUAGE.WORD_TYPE.VERB);
        term.setVerbGrammar(
            termGrammar.todo,
            termGrammar.nowdoes,
            termGrammar.yesterdaydid,
            termGrammar.hasdone,
            termGrammar.isdoing,
        );
        return term;
    }

    function createProperNameTerm(name: any) {
        return new Term(name, LANGUAGE.WORD_TYPE.PROPER_NAME);
    }

    function createCompoundTerm(name: any, compoundType: any, compoundTerms: any) {
        const term = new Term(name, LANGUAGE.WORD_TYPE.NOUN);
        term.setCompoundType(compoundType);
        for (let i = 0; i < scope.compound.terms.length; i++) {
            switch (compoundTerms[i].type) {
                case LANGUAGE.WORD_TYPE.NOUN: {
                    term.addCompoundTerm(createNounTerm(compoundTerms[i].name, compoundTerms[i].grammar));
                    break;
                }
                case LANGUAGE.WORD_TYPE.ADJECTIVE: {
                    term.addCompoundTerm(createAdjectiveTerm(compoundTerms[i].name, compoundTerms[i].grammar));
                    break;
                }
                case LANGUAGE.WORD_TYPE.VERB: {
                    term.addCompoundTerm(createVerbTerm(compoundTerms[i].name, compoundTerms[i].grammar));
                    break;
                }
                case LANGUAGE.WORD_TYPE.PROPER_NAME: {
                    term.addCompoundTerm(createProperNameTerm(compoundTerms[i].name));
                    break;
                }
            }
        }
        return term;
    }

    scope.isAddTermGrammarEnabled = () => {
        return scope.term ? isAddTermGrammarSimpleModeEnabled() : isAddTermGrammarCompoundModeEnabled();
    };

    function isAddTermGrammarCompoundModeEnabled() {
        let enabled = true;
        if (scope.compound.terms.length === 0) {
            enabled = false;
        }
        for (let i = 0; i < scope.compound.terms.length; i++) {
            if (scope.compound.terms[i].type === LANGUAGE.WORD_TYPE.PROPER_NAME) {
                continue;
            }
            const isValid =
                scope.compound.terms[i].grammar &&
                utilsService.isGrammarValid(scope.compound.terms[i].grammar, scope.compound.terms[i].type);
            if (!isValid) {
                enabled = false;
                break;
            }
        }
        return enabled;
    }

    function isAddTermGrammarSimpleModeEnabled() {
        return scope.term && scope.term.grammar && utilsService.isGrammarValid(scope.term.grammar, scope.term.type);
    }

    scope.isCompoundTermTypeDisabled = (type: any) => {
        switch (type) {
            case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN:
            case LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NOUN:
            case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NAME:
            case LANGUAGE.COMPOUND_TERM_TYPE.NAME_NOUN:
            case LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NAME:
                return scope.compound.names && scope.compound.names.length !== 2;
            case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN_NOUN:
                return scope.compound.names && scope.compound.names.length !== 3;
            case LANGUAGE.COMPOUND_TERM_TYPE.SINGLE_NOUN:
                return false;
        }
    };

    scope.termPresentation = (element: any) => {
        return element.name;
    };

    scope.termIsActive = (el: any) => {
        return el === scope.selectedTerm;
    };

    scope.termSelect = (term: any) => {
        stopWatchName && stopWatchName();
        if (scope.selectedTerm === term) {
            scope.name = null;
            reset();
        } else {
            selectTerm(term);
        }
        stopWatchName = watchName();
    };

    function selectTerm(term: any) {
        scope.selectedTerm = term;
        scope.name = term.name;
        if (term.isCompoundTerm()) {
            scope.compound.type = term.compoundType;
            scope.compound.terms = [];
            _.forEach(term.terms, (cTerm: any) => {
                scope.compound.terms.push({ name: cTerm.name, grammar: cTerm.getGrammar(), type: cTerm.type });
            });
        } else {
            scope.term = { name: term.name, grammar: term.getGrammar(), type: term.type };
        }
    }

    scope.isPrimaryButtonEnabled = () => {
        return !!scope.selectedTerm && scope.entity.terms.length > 1;
    };

    scope.onPrimaryButtonPressed = () => {
        const removeIndex = scope.entity.terms.indexOf(scope.selectedTerm);
        scope.entity.terms.splice(removeIndex, 1);
        scope.entity.terms.unshift(scope.selectedTerm);
        scope.entity.type = scope.selectedTerm.type;
    };

    scope.isCurrentTermsShown = () => {
        return scope.entity.terms.length > 0;
    };

    //set type if terms already defined
    watches.watch(
        () => {
            return scope.entity.terms;
        },
        (newVal: any) => {
            if (newVal && newVal.length > 0) {
                scope.type = newVal[0].type;
            }
        },
        true,
    );

    watches.watch(
        () => {
            return scope.entity.terms[0];
        },
        (newVal: any, oldValue: any) => {
            //reset relationships if term was removed or changed
            if (newVal != oldValue) {
                resetRelationships();
                if (newVal) {
                    scope.entity.type = newVal.type;
                }
            }
        },
        true,
    );

    function resetRelationships() {
        const relationships = modelManager.findRelationshipsForEntity(scope.entity);
        _.forEach(relationships, (relationship: any) => {
            emit(CONSTANTS.APP.EVENT.CONNECTION_UPDATED, {
                object: relationship.objectEntity,
                subject: relationship.subjectEntity,
                selections: [],
            });
        });
    }

    function reset() {
        scope.term = null;

        scope.compound.isTypeVisible = false;
        scope.compound.terms = [];
        scope.compound.type = null;
        scope.compound.names = null;

        scope.selectedTerm = null;
    }

    watches.watch(
        () => {
            return scope.type;
        },
        (newVal: any, oldValue: any) => {
            if (!newVal || newVal === oldValue) {
                return;
            }

            reset();
        },
    );

    function watchName() {
        return watches.watch(
            () => {
                return scope.name;
            },
            (newVal: any, oldValue: any) => {
                if (newVal === oldValue) {
                    return;
                }

                reset();
            },
        );
    }

    // Grammar forms. A form fills in default grammar when it is created, so it is only created again when the
    // list of compound terms, or the type of the single term, changes.
    scope.compoundForms = [];
    let compoundWatches = watches.child();
    watches.watch(
        () => scope.compound.terms,
        (terms: any, previous: any) => {
            if (terms === previous) {
                return;
            }
            watches.remove(compoundWatches);
            compoundWatches = watches.child();
            scope.compoundForms = _.map(terms, (term: any, index: number) =>
                createGrammarForm(term.type, () => scope.compound.terms[index], compoundWatches),
            );
        },
    );

    scope.termForm = null;
    let termWatches = watches.child();
    watches.watch(
        () => scope.term?.type,
        (type: any) => {
            watches.remove(termWatches);
            termWatches = watches.child();
            scope.termForm = createGrammarForm(type, () => scope.term, termWatches);
        },
    );

    return scope;
}

export type GrammarForm =
    | { type: 'noun'; form: ReturnType<typeof createNounForm> }
    | { type: 'verb'; form: ReturnType<typeof createVerbForm> }
    | { type: 'adj'; form: ReturnType<typeof createAdjectiveForm> };

/** Proper names have no grammar, so they have no form. */
function createGrammarForm(type: string, source: () => any, watches: Watches): GrammarForm | null {
    switch (type) {
        case LANGUAGE.WORD_TYPE.NOUN:
            return { type: 'noun', form: createNounForm(source, watches) };
        case LANGUAGE.WORD_TYPE.VERB:
            return { type: 'verb', form: createVerbForm(source) };
        case LANGUAGE.WORD_TYPE.ADJECTIVE:
            return { type: 'adj', form: createAdjectiveForm(source) };
        default:
            return null;
    }
}
