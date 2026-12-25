import { LANGUAGE } from '../data/language';
import { equals } from '../lib/objects';

/**
 *
 *
 */

export class Term {
    name: any;
    type: any;
    nounGrammar: any;
    verbGrammar: any;
    adjectiveGrammar: any;
    terms: any;
    compoundType: any;

    constructor(name: any, type: any) {
        this.name = name;
        this.type = type;
        this.nounGrammar = {};
        this.verbGrammar = {};
        this.adjectiveGrammar = {};
        this.terms = [];
        this.compoundType = null;

        if (
            !equals(LANGUAGE.WORD_TYPE.VERB, type) &&
            !equals(LANGUAGE.WORD_TYPE.NOUN, type) &&
            !equals(LANGUAGE.WORD_TYPE.ADJECTIVE, type) &&
            !equals(LANGUAGE.WORD_TYPE.PROPER_NAME, type)
        ) {
            throw 'Can not create a term with type : ' + type;
        }
    }

    setVerbGrammar(todo: any, nowdoes: any, yesterdaydid: any, hasdone: any, isdoing: any) {
        this.verbGrammar.todo = todo;
        this.verbGrammar.nowdoes = nowdoes;
        this.verbGrammar.yesterdaydid = yesterdaydid;
        this.verbGrammar.hasdone = hasdone;
        this.verbGrammar.isdoing = isdoing;
    }

    setType(type: any) {
        this.type = type;
    }

    setNounGrammar(singular: any, plural: any, he: any, she: any, it: any) {
        this.nounGrammar.singular = singular;
        this.nounGrammar.plural = plural;
        this.nounGrammar.he = he;
        this.nounGrammar.she = she;
        this.nounGrammar.it = it;
    }

    setAdjectiveGrammar(base: any, comparative: any, superlative: any) {
        this.adjectiveGrammar.base = base;
        this.adjectiveGrammar.comparative = comparative;
        this.adjectiveGrammar.superlative = superlative;
    }

    getGrammar() {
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
                throw this.type + ' type is not defined for terms';
            }
        }
    }

    isNoun() {
        return equals(LANGUAGE.WORD_TYPE.NOUN, this.type);
    }

    isVerb() {
        return equals(LANGUAGE.WORD_TYPE.VERB, this.type);
    }

    isAdjective() {
        return equals(LANGUAGE.WORD_TYPE.ADJECTIVE, this.type);
    }

    setCompoundType(type: any) {
        this.compoundType = type;
    }

    addCompoundTerm(term: any) {
        this.terms.push(term);
    }

    isCompoundTerm() {
        return this.terms.length > 0;
    }
}
