(function() {
    'use strict';

    /**
     *
     */

    angular.module('customizerApp')
        .directive('entitySyntax', function resizer($rootScope, $window, $log, LANGUAGE, ModelManager, CONSTANTS) {
            function link(scope, element, attrs) {

                scope.selections = [];
                scope.list = [];
                scope.alternatives = 4;
                scope.verbPhrases = [];
                scope.syntaxPhrases = [];
                scope.selectedPhrase = undefined;
                scope.selectedVerbPhrase = undefined;
                scope.defaultTerm = scope.entity.terms[0];

                scope.presentation = function(element) {
                    return element.selectionText;
                };

                scope.verPhrasePresentation = function (element) {
                    return element.text + ' (' + element.alternatives + ')';
                };

                scope.isSelected = function(element) {
                    var res = _.find(scope.selections, function(e, i) {
                        return angular.equals(element.name, e.name);
                    });

                    return angular.isDefined(res);
                };

                scope.isPhraseSelected = function(phrase) {
                    return angular.equals(phrase, scope.selectedPhrase);
                };

                scope.isVerbPhraseSelected = function(phrase) {
                    return angular.equals(phrase, scope.selectedVerbPhrase);
                };

                scope.onVerbPhraseSelected = function(phrase) {
                    scope.selectedVerbPhrase = phrase;
                    scope.alternatives = phrase.alternatives;
                    scope.selections = [];
                    scope.selectedPhrase = null;
                };

                scope.onPhraseSelected = function(phrase) {
                    scope.selectedPhrase = phrase;
                };

                scope.indexOfElementInSelections = function(element) {
                    var index = -1;
                    var nounAdjComparator = function(el, i) {
                        var ret = (el === element);
                        index += (i + 1) * ret;
                        return ret ;
                    };                    
                    var verbComparator = function(el, i) {
                        var ret = (el.id === element.id);
                        index += (i + 1) * ret;
                        return ret; 
                    };
                    var comparator = verbComparator;
                    if (scope.entity.isNoun() ||  scope.entity.isAdjective()) {
                        comparator = nounAdjComparator;
                    } 
                    _.find(scope.selections, comparator);

                    return index;
                };

                scope.isSelectionMade = function() {
                    return angular.isDefined(scope.selectedPhrase);
                };

                scope.isPhrasesListForVerbShown = function() {
                    return !scope.isSyntaxAdded() && angular.isUndefined(scope.entity.phrase) && scope.entity.isVerb() && angular.isDefined(scope.alternatives)
                        && scope.alternatives !== 0 && angular.isDefined(scope.selectedVerbPhrase);
                };

                scope.isPhraseCombinationsShown = function() {
                    return !scope.isSyntaxAdded() && scope.selections.length > 1;
                };                 

                scope.isPhrasesListForNounAndAdjShow = function() {
                    return !scope.isSyntaxAdded() && (scope.entity.isAdjective() || scope.entity.isNoun());
                };                 

                scope.isVerbPhrasesShown = function() {
                    return !scope.isSyntaxAdded() && scope.entity.isVerb();
                };

                scope.isSyntaxAdded = function () {
                    return scope.entity.phrase || scope.entity.isVerb() && scope.entity.verbComplement;
                };
 
                scope.onElementSelected = function(element) {
                    var index = -1;
                    var res = _.find(scope.selections, function(e, i) {
                        var ret = angular.equals(element.name, e.name);
                        index += (i + 1) * ret;
                        return ;
                    });

                    if (index >= 0) {
                        _.pullAt(scope.selections, index);
                    } else if (scope.selections.length < scope.alternatives){
                        scope.selections.push(element);
                    }
                    scope.selectedPhrase =  scope.selections.length === 1 ? scope.selections[0] : undefined;
                };

                scope.isAddPhraseButtonDisabled = function() {
                    return scope.isAddVerbPhraseDisabled() || 
                    ((scope.entity.isAdjective() || scope.entity.isNoun()) && (scope.selections.length === 0 || (scope.selections.length > 1 && !scope.selectedPhrase)));
                };

                scope.isAddVerbPhraseDisabled = function () {
                    // last verb phrase don't require selections
                    if (scope.entity.isVerb() && scope.selectedVerbPhrase && scope.selectedVerbPhrase.name === LANGUAGE.EN.VERB_PHRASES[3].name) {
                        return false;
                    }
                    // disable if no complemental selections
                    // if (scope.entity.isVerb() && scope.selectedVerbPhrase && !scope.selections.length) {
                    //     return true;
                    // }
                    return scope.entity.isVerb() && scope.selectedVerbPhrase && scope.selections.length > 1 && !scope.selectedPhrase;
                };

                scope.initSyntaxPhrases = function () {
                    var pre = '';
                    var insertedTermNameInPhraseText = false;
                    if (scope.defaultTerm.type === LANGUAGE.WORD_TYPE.VERB) {
                        pre = 'somebody ';
                        insertedTermNameInPhraseText = true;
                    }
                    var termUsingName = scope.defaultTerm.verbGrammar && scope.defaultTerm.verbGrammar.nowdoes ? scope.defaultTerm.verbGrammar.nowdoes : scope.defaultTerm.name;
                    switch(scope.selections.length) {
                        case 2: {
                            var names = [ scope.selections[0].name, scope.selections[1].name],
                                phrase1 = {
                                    name : LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].name,
                                    text : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].sorter(names)),
                                    prepositions : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].sorter(names)),
                                    insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                                    selectionText : pre + termUsingName + ' ' + vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[0].sorter(names))
                                },
                                phrase2 = {
                                    name : LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].name,
                                    insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                                    text : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].sorter(names)),
                                    prepositions : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].sorter(names)),
                                    selectionText : pre + termUsingName + ' ' + vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_TWO[1].sorter(names))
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
                            var names = [ scope.selections[0].name, scope.selections[1].name, scope.selections[2].name] ;
                            scope.syntaxPhrases = [
                                {
                                    name : LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].name,
                                    text : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].sorter(names)),
                                    prepositions : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].sorter(names)),
                                    insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                                    selectionText : pre + termUsingName + ' ' + vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[0].sorter(names))
                                },
                                {
                                    name : LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].name,
                                    text : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].sorter(names)),
                                    prepositions : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].sorter(names)),
                                    insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                                    selectionText : pre + termUsingName + ' ' + vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[1].sorter(names))
                                },
                                {
                                    name : LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].name,
                                    text : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].sorter(names)),
                                    prepositions : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].sorter(names)),
                                    insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                                    selectionText : pre + termUsingName + ' ' + vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_THREE[2].sorter(names))
                                }
                            ];
                            break;
                        }
                        case 4: {
                            var names = [ scope.selections[0].name, scope.selections[1].name, scope.selections[2].name, scope.selections[3].name] ;
                            scope.syntaxPhrases = [
                                {
                                    name : LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].name,
                                    text : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].sorter(names)),
                                    prepositions : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].sorter(names)),
                                    insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                                    selectionText : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[0].sorter(names))
                                },
                                {
                                    name : LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].name,
                                    text : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].sorter(names)),
                                    prepositions : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].sorter(names)),
                                    insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                                    selectionText : pre + termUsingName + ' ' + vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[1].sorter(names))
                                },
                                {
                                    name : LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].name,
                                    text : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].sorter(names)),
                                    prepositions : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].sorter(names)),
                                    insertedTermNameInPhraseText: insertedTermNameInPhraseText,
                                    selectionText : pre + termUsingName + ' ' + vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_FOUR[2].sorter(names))
                                }
                            ];
                            break;
                        }
                    }
                };

                scope.onAddPhrase = function() {

                    scope.entity.prepositions = scope.selections;

                    if (scope.entity.isVerb()) {
                        scope.entity.verbComplement = scope.selectedVerbPhrase;
                    }
    
                    // special case when selected only one phrase
                    if (scope.selections.length === 1) {
                        var text = scope.defaultTerm.name + ' ' + scope.selectedPhrase.text;
                        if (scope.selectedPhrase.insertedTermNameInPhraseText) {
                            text = scope.selectedPhrase.text;
                        }
                        scope.entity.phrase = {
                            name : LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].name,
                            text : text,
                            prepositions: scope.selectedPhrase.prepositions
                            // text : vsprintf(LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].template, LANGUAGE.PHRASE_COMBINATIONS.FOR_ONE[0].sorter([scope.selections[0].name]))
                        };
                        return;
                    }

                    var phrase = null;
                    if (scope.selectedPhrase) {
                        phrase = {
                            name: scope.selectedPhrase.name,
                            text: scope.defaultTerm.name + ' ' + scope.selectedPhrase.text,
                            prepositions: scope.selectedPhrase.prepositions
                        };
                        if (scope.selectedPhrase.insertedTermNameInPhraseText) {
                            phrase.text = scope.selectedPhrase.text;
                        }
                    }

                    scope.entity.phrase = phrase;
                };

                scope.onRemoveSyntaxPressed = function() {
                    var isVerb = scope.defaultTerm.type === LANGUAGE.WORD_TYPE.VERB;
                    var relationships = ModelManager.findRelationshipsForEntity(scope.entity);
                    _.forEach(relationships, function (relationship) {
                        if (relationship.selections) {
                            var filteredSelections = _.filter(relationship.selections, function (selection) {
                                return selection.type !== LANGUAGE.RELATIONSHIP_TYPE.SYNTAX
                                    && !(selection.type === LANGUAGE.RELATIONSHIP_TYPE.CLASSIFICATION && isVerb);
                            });
                            $rootScope.$broadcast(CONSTANTS.APP.EVENT.CONNECTION_UPDATED, {object: relationship.objectEntity, subject: relationship.subjectEntity, selections: filteredSelections})
                        }
                    });
                    scope.entity.phrase = undefined;
                    scope.entity.verbComplement = undefined;
                    scope.entity.prepositions = [];
                };

                scope.setPhraseText = function (element, name) {
                    return vsprintf(element.text, angular.isDefined(element.sorter) ? element.sorter(name) : [name]);
                };

                scope.initListForVerbPhrases = function(phrases, term) {
                    return _.map(phrases, function (element) {
                        return {
                            name : element.name,
                            code: element.code,
                            text : vsprintf(element.text, ['']),
                            prepositions : vsprintf(element.text, ['']),
                            selectionText : 'somebody ' + scope.setPhraseText(element, term.verbGrammar.nowdoes),
                            alternatives : angular.isDefined(element.alternatives) ? element.alternatives : 0,
                            insertedTermNameInPhraseText: true
                        }
                    });
                };

                scope.initVerbPhrases = function(phrases, term) {
                    return _.map(phrases, function (element) {
                        return {
                            name : element.name,
                            code : element.code,
                            text : scope.setPhraseText(element, term.verbGrammar.nowdoes),
                            selectionText : scope.setPhraseText(element, term.verbGrammar.nowdoes),
                            alternatives : angular.isDefined(element.alternatives) ? element.alternatives : 0
                        }
                    });
                };

                scope.initListForPhrases = function(phrases, term) {
                    return _.map(phrases, function (element) {
                       return {
                           name : element.name,
                           text : scope.setPhraseText(element, term.name),
                           prepositions : vsprintf(element.text, ['']),
                           selectionText : scope.setPhraseText(element, term.name),
                           alternatives : angular.isDefined(element.alternatives) ? element.alternatives : 0,
                           insertedTermNameInPhraseText: true
                       }
                    });
                };

                scope.initList = function() {
                    if (angular.isUndefined(scope.entity) || angular.isUndefined(scope.entity.name)){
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
                //scope.$watch('entity', scope.initList, true);
                scope.$watch('selections', scope.initSyntaxPhrases, true);


            }

            return {
                scope: {
                    entity: '='
                },
                restrict: 'E',
                link: link,
                templateUrl: 'app/customizer/directive/entity-syntax.template.html'
            };
        });
})();