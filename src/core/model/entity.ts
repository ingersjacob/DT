import { LANGUAGE } from '../data/language';
import { utilsService } from '../services/utils';
import { objectUtilsService } from '../services/object-utils';
import { equals } from '../lib/objects';
import * as _ from '../lib/collections';

/**
     *
     *      @disjoints - array of entities this entity dissjoint with
     *      @classifications - clasification objects that corresponds to this entity, entity could be connected to different classifications.
     *      @constituents - composed classification, an array of entities it consist of
     *      @unitOfMeasure - (asa UOM) is an object in a form of { name : 'dollar', scaleFactor : '1'}
     *      @verbComplement - is an object that represents selected verbComplement. Valid if the entity is a Verb only.
     *      @phrase - is an object that represents syntax
     *      @prepositions - prepositions selected. Will be uesd to generate connectins alternative.
     *      syntax phrase was selected.
     */

export class Entity {
    name: any;
    type?: string;
    dbcommand?: string;
    id: any;
    classifications: any;
    constituents: any;
    constituentIn: any;
    unitOfMeasure: any;
    terms: any;
    verbComplement: any;
    phrase: any;
    prepositions: any;
    sql: any;

    constructor(name?: any, id?: any) {
        this.name = name;
        this.id = id;
        this.classifications = [];
        this.constituents = [];
        this.constituentIn = [];
        this.unitOfMeasure = undefined;
        this.terms = [];
        this.verbComplement = undefined;
        this.phrase = undefined;
        this.prepositions = [];
        this.sql = undefined;
    }

    getDisjoints() {
        return objectUtilsService.getHiddenObjectProperty(this, 'disjoints', []);
    }

    setDisjoints(disjoints: any) {
        return objectUtilsService.setHiddenObjectProperty(this, 'disjoints', disjoints);

    }

    hasNoTerms() {
        return (!this.terms || this.terms.length == 0);
    }

    isNoun() {
        return (this.terms.length > 0 && equals(this.terms[0].type, LANGUAGE.WORD_TYPE.NOUN));
    }

    isAdjective() {
        return (this.terms.length > 0 && equals(this.terms[0].type, LANGUAGE.WORD_TYPE.ADJECTIVE));
    }

    isVerb() {
        return (this.terms.length > 0 && equals(this.terms[0].type, LANGUAGE.WORD_TYPE.VERB));
    }

    isProperName() {
        return (this.terms.length > 0 && equals(this.terms[0].type, LANGUAGE.WORD_TYPE.PROPER_NAME));
    }

    hasSql() {
        return !!(this.sql)
    }

    addDisjoint(entity: any) {
        if (-1 === utilsService.isEntityPresentedInList(this.getDisjoints(), entity)) {
            this.getDisjoints().push(entity);
            entity.getDisjoints().push(this);
        }
    }

    /**
     *   Will try to add classification to the classifications list. If there is
     *   such classification in the list false will be returned and nothing will be added.
     */
    addClassification(classification: any) {

        if (this.isClassifiedAs(classification.type, classification.parent)) {
            return false;
        }

        this.classifications.push(classification);

        return true;
    }

    isClassifiedAs(type: any, ofParent: any) {
        var ret = _.find(this.classifications, (c: any) => {
            return c.type === type && ofParent === c.parent;
        });

        return !!ret;
    }

    getSubclassClassifications() {
        return _.filter(this.classifications, (classification: any) => {
            return classification.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
        });
    }

    getInstanceClassifications() {
        return _.filter(this.classifications, (classification: any) => {
            return classification.type === LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE;
        });
    }

    getParentClassifications() {

        var map: any = {};

        _.forEach(this.classifications, (classification: any) => {
            var name = utilsService.getNameFromClassification(classification.parent);
            var parent = map[name];

            if (!parent) {
                parent = [null, null];
                map[name] = parent;
            }

            if (classification.isSubclass() && !parent[0]) {
                parent[0] = classification.parent;
            }
            if (classification.isInstance() && !parent[1]) {
                parent[1] = classification.parent;
            }

        });

        var ret: any = {
            toWhichIsSubclass : [],
            toWhichIsInstance : [],
        };

        _.forEach(_.values(map), (value: any) => {
            if (value[0]) {
                ret.toWhichIsSubclass.push(value[0])
            }
            if (value[1]) {
                ret.toWhichIsInstance.push(value[1])
            }

        });

        ret.all = ret.toWhichIsSubclass.concat(ret.toWhichIsInstance);

        return ret;

    }

    removeDisjoint(entity: any) {
        var index = utilsService.isEntityPresentedInList(this.getDisjoints(), entity);
        if (-1 !== index) {
            _.pullAt(this.getDisjoints(), index);

            index = utilsService.isEntityPresentedInList(entity.getDisjoints(), this);
            _.pullAt(entity.getDisjoints(), index);
        }
    }

    isComposite() {
        return !!this.constituents.length;
    }

    getSyntaxDescription() {
        var syntaxDescription = '';
        if (this.phrase) {
            syntaxDescription = this.phrase.text
        }
        if (this.isVerb() && this.verbComplement) {
            syntaxDescription = this.verbComplement.text;
            if (this.phrase && this.phrase.text) {
                syntaxDescription = syntaxDescription + ' ' + this.phrase.text;
            }
        }
        return syntaxDescription;
    }
}
