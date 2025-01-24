(function() {
    'use strict';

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

    angular.module('customizerApp')
        .factory('Entity', Entity);

    function Entity(LANGUAGE, UtilsService, ObjectUtilsService) {

        var Entity = function(name, id) {
            Object.defineProperties(this, {
                'name': {
                    enumerable: true,
                    writable: true,
                    value: name,
                    configurable: true
                },
                'id': {
                    enumerable: true,
                    writable: true,
                    value: id,
                    configurable: true
                },

                'classifications': {
                    enumerable: true,
                    writable: true,
                    value: [],
                    configurable: true
                },
                'constituents': {
                    enumerable: true,
                    writable: true,
                    value: [],
                    configurable: true
                },
                'constituentIn': {
                    enumerable: true,
                    writable: true,
                    value: [],
                    configurable: true
                },
                'unitOfMeasure': {
                    enumerable: true,
                    writable: true,
                    value: undefined,
                    configurable: true
                },
                'terms': {
                    enumerable: true,
                    writable: true,
                    value: [],
                    configurable: true
                },
                'verbComplement': {
                    enumerable: true,
                    writable: true,
                    value: undefined,
                    configurable: true
                },
                'phrase': {
                    enumerable: true,
                    writable: true,
                    value: undefined,
                    configurable: true
                },
                'prepositions': {
                    enumerable: true,
                    writable: true,
                    value: [],
                    configurable: true
                },
                'sql': {
                    enumerable: true,
                    writable: true,
                    value: undefined,
                    configurable: true
                }

            });

        };

        Entity.prototype = {


            getDisjoints: function() {
                return ObjectUtilsService.getHiddenObjectProperty(this, 'disjoints', []);
            },

            setDisjoints: function(disjoints) {
                return ObjectUtilsService.setHiddenObjectProperty(this, 'disjoints', disjoints);

            },
            hasNoTerms: function() {
                return (!this.terms || this.terms.length == 0);
            },
            isNoun: function() {
                return (this.terms.length > 0 && angular.equals(this.terms[0].type, LANGUAGE.WORD_TYPE.NOUN))
            },
            isAdjective: function() {
                return (this.terms.length > 0 && angular.equals(this.terms[0].type, LANGUAGE.WORD_TYPE.ADJECTIVE))
            },
            isVerb: function() {
                return (this.terms.length > 0 && angular.equals(this.terms[0].type, LANGUAGE.WORD_TYPE.VERB))
            },
            isProperName: function() {
                return (this.terms.length > 0 && angular.equals(this.terms[0].type, LANGUAGE.WORD_TYPE.PROPER_NAME))
            },
            hasSql: function() {
                return !!(this.sql)
            },
            addDisjoint: function(entity) {
                if (-1 === UtilsService.isEntityPresentedInList(this.getDisjoints(), entity)) {
                    this.getDisjoints().push(entity);
                    entity.getDisjoints().push(this);
                }
            },
            /**
             *   Will try to add classification to the classifications list. If there is 
             *   such classification in the list false will be returned and nothing will be added.
             */
            addClassification: function(classification) {

                if (this.isClassifiedAs(classification.type, classification.parent)) {
                    return false;
                }

                this.classifications.push(classification);


                return true;
            },
            isClassifiedAs: function(type, ofParent) {
                var ret = _.find(this.classifications, function(c) {
                    return c.type === type && ofParent === c.parent;
                });

                return !!ret;
            },
            getSubclassClassifications : function () {
                return _.filter(this.classifications, function (classification) {
                    return classification.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
                });
            },            

            getInstanceClassifications : function () {
                return _.filter(this.classifications, function (classification) {
                    return classification.type === LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE;
                });
            },
            getParentClassifications: function() {

                var map = {};

                _.forEach(this.classifications, function(classification) {
                    var name = UtilsService.getNameFromClassification(classification.parent);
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

                var ret = {
                    toWhichIsSubclass : [],
                    toWhichIsInstance : [],
                };

                _.forEach(_.values(map), function(value) {
                    if (value[0]) {
                        ret.toWhichIsSubclass.push(value[0])
                    }                    
                    if (value[1]) {
                        ret.toWhichIsInstance.push(value[1])
                    }

                });

                ret.all = ret.toWhichIsSubclass.concat(ret.toWhichIsInstance);

                return ret;

            },
            removeDisjoint: function(entity) {
                var index = UtilsService.isEntityPresentedInList(this.getDisjoints(), entity);
                if (-1 !== index) {
                    _.pullAt(this.getDisjoints(), index);

                    index = UtilsService.isEntityPresentedInList(entity.getDisjoints(), this);
                    _.pullAt(entity.getDisjoints(), index);
                }
            },
            isComposite: function() {
                return !!this.constituents.length;
            },
            getSyntaxDescription: function() {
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
        };

        return Entity;
    }

})();
