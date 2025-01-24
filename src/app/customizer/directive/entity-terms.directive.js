(function() {
    'use strict';

    /**
     *
     */

    angular.module('customizerApp')
        .directive('entityTerms', function resizer($rootScope, $window, $log, CONSTANTS, LANGUAGE, IRREGULAR, Term, ModelManager, UtilsService) {

            function link(scope, element, attrs) {

              var stopWatchName = null;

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

                scope.isAddButtonDisabled = function() {
                    return angular.isUndefined(scope.name) || angular.equals('', scope.name);
                };

                scope.isCategoryRadioDisabled = function() {
                    return scope.entity.terms.length > 0;
                };

                scope.onAddTermPressed = function() {
                    stopWatchName = watchName();
                    reset();
                    var words = scope.name.split(' ');
                    if (words.length > 1 && scope.type === LANGUAGE.WORD_TYPE.NOUN) {
                      scope.compound.names = words;
                      scope.compound.isTypeVisible = true;
                      return;
                    }


                    var res = _.find(scope.entity.terms, function(t) {
                      return angular.equals(t.name, scope.name);
                    });

                    if (angular.isDefined(res)) {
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

                scope.onAddTermGrammarPressed = function() {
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

                function addTerm(term, selectedTerm) {
                  if (scope.entity.terms && scope.entity.terms.length === 0) {
                      scope.entity.type = term.type;
                  }
                  if (selectedTerm) {
                    scope.entity.terms.splice(scope.entity.terms.indexOf(selectedTerm), 1, term);
                  } else {
                    scope.entity.terms.push(term);
                  }
                }

                scope.onCompoundTermType = function (compoundTermType) {
                  scope.compound.terms = [];
                  scope.term = null;

                  switch (compoundTermType) {
                    case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN: {
                      scope.compound.terms = [
                          {name: scope.compound.names[0], grammar: {}, type: LANGUAGE.WORD_TYPE.ADJECTIVE},
                          {name: scope.compound.names[1], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN}
                      ];
                      break;
                    }
                    case LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NOUN: {
                      scope.compound.terms = [
                          {name: scope.compound.names[0], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN},
                          {name: scope.compound.names[1], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN}
                      ];
                      break;
                    }
                    case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NAME: {
                      scope.compound.terms = [
                          {name: scope.compound.names[0], grammar: {}, type: LANGUAGE.WORD_TYPE.ADJECTIVE},
                          {name: scope.compound.names[1], grammar: {}, type: LANGUAGE.WORD_TYPE.PROPER_NAME}
                      ];
                      break;
                    }
                    case LANGUAGE.COMPOUND_TERM_TYPE.NAME_NOUN: {
                      scope.compound.terms = [
                          {name: scope.compound.names[0], grammar: {}, type: LANGUAGE.WORD_TYPE.PROPER_NAME},
                          {name: scope.compound.names[1], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN}
                      ];
                      break;
                    }
                    case LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NAME: {
                      scope.compound.terms = [
                          {name: scope.compound.names[0], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN},
                          {name: scope.compound.names[1], grammar: {}, type: LANGUAGE.WORD_TYPE.PROPER_NAME}
                      ];
                      break;
                    }
                    case LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN_NOUN: {
                      scope.compound.terms = [
                          {name: scope.compound.names[0], grammar: {}, type: LANGUAGE.WORD_TYPE.ADJECTIVE},
                          {name: scope.compound.names[1], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN},
                          {name: scope.compound.names[2], grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN}
                      ];
                      break;
                    }
                    case LANGUAGE.COMPOUND_TERM_TYPE.SINGLE_NOUN: {
                      scope.term = {name: scope.name, grammar: {}, type: LANGUAGE.WORD_TYPE.NOUN};
                      break;
                    }
                    default: {
                      scope.compound.terms = [];
                      console.log(scope.compound.type + ' compound term type is no defined');
                    }
                  }
                };

                function createNounTerm(name, termGrammar) {
                  var term = new Term(name, LANGUAGE.WORD_TYPE.NOUN);
                  term.setNounGrammar(termGrammar.singular, termGrammar.plural, termGrammar.he, termGrammar.she, termGrammar.it);
                  return term;
                }

                function createAdjectiveTerm(name, termGrammar) {
                  var term = new Term(name, LANGUAGE.WORD_TYPE.ADJECTIVE);
                  term.setAdjectiveGrammar(termGrammar.positive, termGrammar.comparative, termGrammar.superlative);
                  return term;
                }

                function createVerbTerm(name, termGrammar) {
                  var term = new Term(name, LANGUAGE.WORD_TYPE.VERB);
                  term.setVerbGrammar(termGrammar.todo, termGrammar.nowdoes, termGrammar.yesterdaydid, termGrammar.hasdone, termGrammar.isdoing);
                  return term;
                }

                function createProperNameTerm(name) {
                  return new Term(name, LANGUAGE.WORD_TYPE.PROPER_NAME);
                }

                function createCompoundTerm(name, compoundType, compoundTerms) {
                  var term = new Term(name, LANGUAGE.WORD_TYPE.NOUN);
                  term.setCompoundType(compoundType);
                  for (var i = 0; i < scope.compound.terms.length; i++) {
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

                scope.isAddTermGrammarEnabled = function () {
                  return scope.term ? isAddTermGrammarSimpleModeEnabled() : isAddTermGrammarCompoundModeEnabled();
                };

                function isAddTermGrammarCompoundModeEnabled() {
                  var enabled = true;
                  if (scope.compound.terms.length === 0) {
                    enabled = false;
                  }
                  for(var i = 0; i < scope.compound.terms.length; i++) {
                    if (scope.compound.terms[i].type === LANGUAGE.WORD_TYPE.PROPER_NAME) {
                      continue;
                    }
                    var isValid = scope.compound.terms[i].grammar && UtilsService.isGrammarValid(scope.compound.terms[i].grammar, scope.compound.terms[i].type);
                    if (!isValid) {
                      enabled = false;
                      break;
                    }
                  }
                  return enabled;
                }

                function isAddTermGrammarSimpleModeEnabled() {
                  return scope.term && scope.term.grammar && UtilsService.isGrammarValid(scope.term.grammar, scope.term.type);
                }

                scope.isCompoundTermTypeDisabled = function (type) {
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


                scope.termPresentation = function (element) {
                    return element.name;
                };
                scope.termIsActive = function (el) {
                    return el === scope.selectedTerm;
                };
                scope.termSelect = function (term) {
                  stopWatchName && stopWatchName();
                  if (scope.selectedTerm === term) {
                    scope.name = null;
                    reset();
                  } else {
                    selectTerm(term);
                  }
                  stopWatchName = watchName();
                };

                function selectTerm(term) {
                  scope.selectedTerm = term;
                  scope.name = term.name;
                  if (term.isCompoundTerm()) {
                    scope.compound.type = term.compoundType;
                    scope.compound.terms = [];
                    _.forEach(term.terms, function (cTerm) {
                      scope.compound.terms.push({name: cTerm.name, grammar: cTerm.getGrammar(), type: cTerm.type})
                    })
                  } else {
                    scope.term = {name: term.name, grammar: term.getGrammar(), type: term.type};
                  }
                }

                scope.isPrimaryButtonEnabled = function () {
                  return !!scope.selectedTerm && scope.entity.terms.length > 1;
                };
                scope.onPrimaryButtonPressed = function () {
                  var removeIndex = scope.entity.terms.indexOf(scope.selectedTerm);
                  scope.entity.terms.splice(removeIndex, 1);
                  scope.entity.terms.unshift(scope.selectedTerm);
                  scope.entity.type = scope.selectedTerm.type;
                };
                scope.isCurrentTermsShown = function() {
                    return scope.entity.terms.length > 0;
                };

                //set type if terms already defined
                scope.$watch('entity.terms', function (newVal) {
                  if(newVal && newVal.length > 0) {
                    scope.type = newVal[0].type;
                  }
                }, true);

                scope.$watch('entity.terms[0]', function (newVal, oldValue) {
                    //reset relationships if term was removed or changed
                    if (newVal != oldValue) {
                        resetRelationships();
                        if (newVal) {
                            scope.entity.type = newVal.type;
                        }
                    }
                }, true);

                function resetRelationships() {
                    var relationships = ModelManager.findRelationshipsForEntity(scope.entity);
                    _.forEach(relationships, function (relationship) {
                        $rootScope.$broadcast(CONSTANTS.APP.EVENT.CONNECTION_UPDATED, {object: relationship.objectEntity, subject: relationship.subjectEntity, selections: []})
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

                scope.$watch('type', function (newVal, oldValue) {
                  if(!newVal || newVal === oldValue) {
                    return;
                  }

                  reset();
                });

                //TODO look for better way reset state when we change name
                function watchName() {
                  return scope.$watch('name', function (newVal, oldValue) {
                    if(newVal === oldValue) {
                      return;
                    }

                    reset();
                  });
                }

            }

            return {
                scope: {
                    entity: '='
                },
                restrict: 'E',
                link: link,
                templateUrl: 'app/customizer/directive/entity-terms.template.html'
            };
        });
})();