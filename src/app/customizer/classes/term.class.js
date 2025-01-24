(function () {
    'use strict';

    /**
     *
     * 
     */

    angular.module('customizerApp')
        .factory('Term', Term);

    function Term(LANGUAGE) {

        var Term = function (name, type) {
                Object.defineProperties(this, {
                    'name': {
                        enumerable: true,
                        writable: true,
                        value: name,
                        configurable : true
                    },
                    'type': {
                        enumerable: true,
                        writable: true,
                        value: type,
                        configurable : true
                    },
                    'nounGrammar': {
                        enumerable: true,
                        writable: false,
                        value: {},
                        configurable : true
                    },
                    'verbGrammar': {
                        enumerable: true,
                        writable: true,
                        value: {},
                        configurable : true
                    },
                    'adjectiveGrammar': {
                        enumerable: true,
                        writable: true,
                        value: {},
                        configurable : true
                    },
                    'terms': {
                        enumerable: true,
                        writable: true,
                        value: [],
                        configurable : true
                    },
                    'compoundType': {
                        enumerable: true,
                        writable: true,
                        value: null,
                        configurable : true
                    }
                });

                if ( 
                    !angular.equals(LANGUAGE.WORD_TYPE.VERB, type) &&
                    !angular.equals(LANGUAGE.WORD_TYPE.NOUN, type) &&
                    !angular.equals(LANGUAGE.WORD_TYPE.ADJECTIVE, type) &&
                    !angular.equals(LANGUAGE.WORD_TYPE.PROPER_NAME, type) 
                    ) {
                    throw 'Can not create a term with type : ' + type;
                }
            
        };

        Term.prototype = {

            setVerbGrammar: function(todo, nowdoes, yesterdaydid, hasdone, isdoing) {
                this.verbGrammar.todo = todo;
                this.verbGrammar.nowdoes = nowdoes;
                this.verbGrammar.yesterdaydid = yesterdaydid;
                this.verbGrammar.hasdone = hasdone;
                this.verbGrammar.isdoing = isdoing;
            }, 
            setType: function(type) {
                this.type = type;
            },

            setNounGrammar: function(singular, plural, he, she, it) {
                this.nounGrammar.singular = singular;
                this.nounGrammar.plural = plural;
                this.nounGrammar.he = he;
                this.nounGrammar.she = she;
                this.nounGrammar.it = it;
            },            
            setAdjectiveGrammar: function(base, comparative, superlative) {
                this.adjectiveGrammar.base = base;
                this.adjectiveGrammar.comparative = comparative;
                this.adjectiveGrammar.superlative = superlative;
            },
            getGrammar: function () {
              switch (this.type) {
                case LANGUAGE.WORD_TYPE.NOUN: {
                    return this.nounGrammar;
                }
                case LANGUAGE.WORD_TYPE.ADJECTIVE: {
                    return this.adjectiveGrammar;
                }
                case LANGUAGE.WORD_TYPE.VERB: {
                    return this.verbGrammar;
                }
                default: {
                    throw this.type + ' type is not defined for terms'
                }
              }
            },
            isNoun : function() {
                return angular.equals(LANGUAGE.WORD_TYPE.NOUN, this.type);
            }, 
            isVerb : function() {
                return angular.equals(LANGUAGE.WORD_TYPE.VERB, this.type);
            }, 
            isAdjective : function() {
                return angular.equals(LANGUAGE.WORD_TYPE.ADJECTIVE, this.type);
            },
            setCompoundType : function (type) {
              this.compoundType = type;
            },
            addCompoundTerm : function (term) {
              this.terms.push(term);
            },
            isCompoundTerm : function () {
              return this.terms.length > 0;
            }
        };

        return Term;
    }

})();