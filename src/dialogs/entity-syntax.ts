import type { Watches } from '../core/runtime';
import { CONSTANTS } from '../core/data/constants';
import { LANGUAGE } from '../core/data/language';
import { modelManager } from '../core/services/model-manager';
import { emit } from '../core/events';
import * as _ from '../core/lib/collections';
import { equals, isDefined, isUndefined } from '../core/lib/objects';
import { vsprintf } from '../core/lib/format';

export function createEntitySyntax(entity: any, watches: Watches) {
    const scope: any = { entity };
    scope.selections = [];
    scope.list = [];
    scope.alternatives = 4;
    scope.verbPhrases = [];
    scope.syntaxPhrases = [];
    scope.selectedPhrase = undefined;
    scope.selectedVerbPhrase = undefined;
    scope.defaultTerm = scope.entity.terms[0];

    scope.presentation = (element: any) => {
        return element.selectionText;
    };

    scope.verPhrasePresentation = (element: any) => {
        return element.text + ' (' + element.alternatives + ')';
    };

    scope.isSelected = (element: any) => {
        const res = _.find(scope.selections, (e: any, i: any) => {
            return equals(element.name, e.name);
        });

        return isDefined(res);
    };

    scope.isPhraseSelected = (phrase: any) => {
        return equals(phrase, scope.selectedPhrase);
    };

    scope.isVerbPhraseSelected = (phrase: any) => {
        return equals(phrase, scope.selectedVerbPhrase);
    };

    scope.onVerbPhraseSelected = (phrase: any) => {
        scope.selectedVerbPhrase = phrase;
        scope.alternatives = phrase.alternatives;
        scope.selections = [];
        scope.selectedPhrase = null;
    };

    scope.onPhraseSelected = (phrase: any) => {
        scope.selectedPhrase = phrase;
    };

    scope.indexOfElementInSelections = (element: any) => {
        let index = -1;
        const nounAdjComparator = (el: any, i: any) => {
            const ret = el === element;
            index += ret ? i + 1 : 0;
            return ret;
        };
        const verbComparator = (el: any, i: any) => {
            const ret = el.id === element.id;
            index += ret ? i + 1 : 0;
            return ret;
        };
        let comparator = verbComparator;
        if (scope.entity.isNoun() || scope.entity.isAdjective()) {
            comparator = nounAdjComparator;
        }
        _.find(scope.selections, comparator);

        return index;
    };

    scope.isSelectionMade = () => {
        return isDefined(scope.selectedPhrase);
    };

    scope.isPhrasesListForVerbShown = () => {
        return (
            !scope.isSyntaxAdded() &&
            isUndefined(scope.entity.phrase) &&
            scope.entity.isVerb() &&
            isDefined(scope.alternatives) &&
            scope.alternatives !== 0 &&
            isDefined(scope.selectedVerbPhrase)
        );
    };

    scope.isPhraseCombinationsShown = () => {
        return !scope.isSyntaxAdded() && scope.selections.length > 1;
    };

    scope.isPhrasesListForNounAndAdjShow = () => {
        return !scope.isSyntaxAdded() && (scope.entity.isAdjective() || scope.entity.isNoun());
    };

    scope.isVerbPhrasesShown = () => {
        return !scope.isSyntaxAdded() && scope.entity.isVerb();
    };

    scope.isSyntaxAdded = () => {
        return scope.entity.phrase || (scope.entity.isVerb() && scope.entity.verbComplement);
    };

    scope.onElementSelected = (element: any) => {
        let index = -1;
        _.find(scope.selections, (e: any, i: any) => {
            const ret = equals(element.name, e.name);
            index += ret ? i + 1 : 0;
            return;
        });

        if (index >= 0) {
            _.pullAt(scope.selections, index);
        } else if (scope.selections.length < scope.alternatives) {
            scope.selections.push(element);
        }
        scope.selectedPhrase = scope.selections.length === 1 ? scope.selections[0] : undefined;
    };

    scope.isAddPhraseButtonDisabled = () => {
        return (
            scope.isAddVerbPhraseDisabled() ||
            ((scope.entity.isAdjective() || scope.entity.isNoun()) &&
                (scope.selections.length === 0 || (scope.selections.length > 1 && !scope.selectedPhrase)))
        );
    };

    scope.isAddVerbPhraseDisabled = () => {
        // last verb phrase don't require selections
        if (
            scope.entity.isVerb() &&
            scope.selectedVerbPhrase &&
            scope.selectedVerbPhrase.name === LANGUAGE.EN.VERB_PHRASES[3].name
        ) {
            return false;
        }
        // disable if no complemental selections
        // if (scope.entity.isVerb() && scope.selectedVerbPhrase && !scope.selections.length) {
        //     return true;
        // }
        return scope.entity.isVerb() && scope.selectedVerbPhrase && scope.selections.length > 1 && !scope.selectedPhrase;
    };

    scope.initSyntaxPhrases = () => {
        let pre = '';
        let insertedTermNameInPhraseText = false;
        if (scope.defaultTerm.type === LANGUAGE.WORD_TYPE.VERB) {
            pre = 'somebody ';
            insertedTermNameInPhraseText = true;
        }
        const termUsingName =
            scope.defaultTerm.verbGrammar && scope.defaultTerm.verbGrammar.nowdoes
                ? scope.defaultTerm.verbGrammar.nowdoes
                : scope.defaultTerm.name;
        switch (scope.selections.length) {
            case 2: {
                var names: any[] = [scope.selections[0].name, scope.selections[1].name],
                    phrase1: any = {
                        name: LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].name,
                        text: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].sorter(names),
                        ),
                        prepositions: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].sorter(names),
                        ),
                        insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                        selectionText:
                            pre +
                            termUsingName +
                            ' ' +
                            vsprintf(
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].template,
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].sorter(names),
                            ),
                    },
                    phrase2: any = {
                        name: LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].name,
                        insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                        text: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].sorter(names),
                        ),
                        prepositions: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].sorter(names),
                        ),
                        selectionText:
                            pre +
                            termUsingName +
                            ' ' +
                            vsprintf(
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].template,
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].sorter(names),
                            ),
                    };
                scope.syntaxPhrases = [];
                if (scope.selectedVerbPhrase) {
                    if (scope.selectedVerbPhrase.name === LANGUAGE.EN.VERB_PHRASES[0].name) {
                        scope.syntaxPhrases.push(phrase1);
                    }
                } else {
                    scope.syntaxPhrases.push(phrase1);
                }
                scope.syntaxPhrases.push(phrase2);
                break;
            }
            case 3: {
                var names: any[] = [scope.selections[0].name, scope.selections[1].name, scope.selections[2].name];
                scope.syntaxPhrases = [
                    {
                        name: LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].name,
                        text: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].sorter(names),
                        ),
                        prepositions: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].sorter(names),
                        ),
                        insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                        selectionText:
                            pre +
                            termUsingName +
                            ' ' +
                            vsprintf(
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].template,
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].sorter(names),
                            ),
                    },
                    {
                        name: LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].name,
                        text: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].sorter(names),
                        ),
                        prepositions: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].sorter(names),
                        ),
                        insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                        selectionText:
                            pre +
                            termUsingName +
                            ' ' +
                            vsprintf(
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].template,
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].sorter(names),
                            ),
                    },
                    {
                        name: LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].name,
                        text: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].sorter(names),
                        ),
                        prepositions: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].sorter(names),
                        ),
                        insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                        selectionText:
                            pre +
                            termUsingName +
                            ' ' +
                            vsprintf(
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].template,
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].sorter(names),
                            ),
                    },
                ];
                break;
            }
            case 4: {
                var names: any[] = [
                    scope.selections[0].name,
                    scope.selections[1].name,
                    scope.selections[2].name,
                    scope.selections[3].name,
                ];
                scope.syntaxPhrases = [
                    {
                        name: LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].name,
                        text: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].sorter(names),
                        ),
                        prepositions: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].sorter(names),
                        ),
                        insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                        selectionText: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].sorter(names),
                        ),
                    },
                    {
                        name: LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].name,
                        text: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].sorter(names),
                        ),
                        prepositions: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].sorter(names),
                        ),
                        insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                        selectionText:
                            pre +
                            termUsingName +
                            ' ' +
                            vsprintf(
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].template,
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].sorter(names),
                            ),
                    },
                    {
                        name: LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].name,
                        text: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].sorter(names),
                        ),
                        prepositions: vsprintf(
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].template,
                            LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].sorter(names),
                        ),
                        insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                        selectionText:
                            pre +
                            termUsingName +
                            ' ' +
                            vsprintf(
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].template,
                                LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].sorter(names),
                            ),
                    },
                ];
                break;
            }
        }
    };

    scope.onAddPhrase = () => {
        scope.entity.prepositions = scope.selections;

        if (scope.entity.isVerb()) {
            scope.entity.verbComplement = scope.selectedVerbPhrase;
        }

        // special case when selected only one phrase
        if (scope.selections.length === 1) {
            let text = scope.defaultTerm.name + ' ' + scope.selectedPhrase.text;
            if (scope.selectedPhrase.insertedTermNameInPhraseText) {
                text = scope.selectedPhrase.text;
            }
            scope.entity.phrase = {
                name: LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].name,
                text: text,
                prepositions: scope.selectedPhrase.prepositions,
                // text : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].sorter([scope.selections[0].name]))
            };
            return;
        }

        let phrase: any = null;
        if (scope.selectedPhrase) {
            phrase = {
                name: scope.selectedPhrase.name,
                text: scope.defaultTerm.name + ' ' + scope.selectedPhrase.text,
                prepositions: scope.selectedPhrase.prepositions,
            };
            if (scope.selectedPhrase.insertedTermNameInPhraseText) {
                phrase.text = scope.selectedPhrase.text;
            }
        }

        scope.entity.phrase = phrase;
    };

    scope.onRemoveSyntaxPressed = () => {
        const isVerb = scope.defaultTerm.type === LANGUAGE.WORD_TYPE.VERB;
        const relationships = modelManager.findRelationshipsForEntity(scope.entity);
        _.forEach(relationships, (relationship: any) => {
            if (relationship.selections) {
                const filteredSelections = _.filter(relationship.selections, (selection: any) => {
                    return (
                        selection.type !== LANGUAGE.RELATIONSHIP_TYPE.SYNTAX &&
                        !(selection.type === LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION && isVerb)
                    );
                });
                emit(CONSTANTS.APP.EVENT.CONNECTION_UPDATED, {
                    object: relationship.objectEntity,
                    subject: relationship.subjectEntity,
                    selections: filteredSelections,
                });
            }
        });
        scope.entity.phrase = undefined;
        scope.entity.verbComplement = undefined;
        scope.entity.prepositions = [];
    };

    scope.setPhraseText = (element: any, name: any) => {
        return vsprintf(element.text, isDefined(element.sorter) ? element.sorter(name) : [name]);
    };

    scope.initListForVerbPhrases = (phrases: any, term: any) => {
        return _.map(phrases, (element: any) => {
            return {
                name: element.name,
                code: element.code,
                text: vsprintf(element.text, ['']),
                prepositions: vsprintf(element.text, ['']),
                selectionText: 'somebody ' + scope.setPhraseText(element, term.verbGrammar.nowdoes),
                alternatives: isDefined(element.alternatives) ? element.alternatives : 0,
                insertedTermNameInPhraseText: true,
            };
        });
    };

    scope.initVerbPhrases = (phrases: any, term: any) => {
        return _.map(phrases, (element: any) => {
            return {
                name: element.name,
                code: element.code,
                text: scope.setPhraseText(element, term.verbGrammar.nowdoes),
                selectionText: scope.setPhraseText(element, term.verbGrammar.nowdoes),
                alternatives: isDefined(element.alternatives) ? element.alternatives : 0,
            };
        });
    };

    scope.initListForPhrases = (phrases: any, term: any) => {
        return _.map(phrases, (element: any) => {
            return {
                name: element.name,
                text: scope.setPhraseText(element, term.name),
                prepositions: vsprintf(element.text, ['']),
                selectionText: scope.setPhraseText(element, term.name),
                alternatives: isDefined(element.alternatives) ? element.alternatives : 0,
                insertedTermNameInPhraseText: true,
            };
        });
    };

    scope.initList = () => {
        if (isUndefined(scope.entity) || isUndefined(scope.entity.name)) {
            return;
        }

        scope.list = [];
        scope.verbPhrases = [];

        if (scope.entity.isNoun() || scope.entity.isAdjective()) {
            scope.list = scope.initListForPhrases(LANGUAGE.EN.PREPOSITIONS, scope.defaultTerm);
        } else if (scope.entity.isVerb()) {
            scope.verbPhrases = scope.initVerbPhrases(LANGUAGE.EN.VERB_PHRASES, scope.defaultTerm);
            scope.list = scope.initListForVerbPhrases(LANGUAGE.EN.PREPOSITIONS, scope.defaultTerm);
        }
    };

    scope.initList();

    //watches.watch(function(){return scope.entity}, scope.initList, true);
    watches.watch(
        () => {
            return scope.selections;
        },
        scope.initSyntaxPhrases,
        true,
    );

    return scope;
}
