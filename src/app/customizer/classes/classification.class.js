(function() {
    'use strict';

    /**
     *
     *  @parent is a parent classification
     *  @type is type of classification, shows if this classification is a subclass or instance 
     *  @entity is an entity this classification is created from
     *  @displayName name which will be shown, if not supplied, @entity.name will be used as display name
     */

    angular.module('customizerApp')
        .factory('Classification', Classification);

    function Classification(LANGUAGE, ObjectUtilsService) {

        var Classification = function(entity, parent, type, displayName) {

            if (!entity || typeof(entity) !== 'object') {
                throw 'Name must supply an entity classification created from. Got : ' + entity  + '.';
            }     
            if (!parent || typeof(parent) !== 'object') {
                throw 'parent must be an object in a classification. Got : ' + typeof(parent);
            }

            

            Object.defineProperties(this, {
                'displayName': {
                    enumerable: true,
                    writable: false,
                    value: displayName,
                    configurable: true
                },
				        'parent': {
                    enumerable: false, //disable it for avoid circular dependency which is a problem in angular
                    writable: false,
                    value: parent,
                    configurable: true
                },
                'type': {
                    enumerable: true,
                    writable: false,
                    value: type,
                    configurable: true
                },
                'entity': {
                    enumerable: false,
                    writable: true,
                    value: entity,
                    configurable: true
                },
                'children': {
                    enumerable: true,
                    writable: true,
                    value: [],
                    configurable: true
                }
            });

            entity.addClassification(this);

        };

        Classification.prototype = {
            getName : function() {
                return this.entity.name;
            },
            getDisplayName : function() {
                return this.displayName ? this.displayName : this.getEntity().name;
            },
            getEntity: function() {
                return ObjectUtilsService.getHiddenObjectProperty(this, 'entity');
            },              
            getParent: function() {
                return ObjectUtilsService.getHiddenObjectProperty(this, 'parent');
            },             
            setEntity: function(entity) {
                return ObjectUtilsService.setHiddenObjectProperty(this, 'entity', entity);
            },
            isInstance : function() {
                return this.type === LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE;
            },
            isSubclass : function() {
                return this.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
            },
            isComposite : function() {
                return this.type === LANGUAGE.ENTITY_CLASSIFICATION.COMPOSITE;
            },
            isEntityMySubclass : function(entity) {
                return _.find(this.children, function(child) {
                        return child.getName() === entity.name && child.isSubclass();
                });
            },
            isEntityMyInstance : function(entity) {
                return _.find(this.children, function(child) {
                        return child.getName() === entity.name && child.isInstance();
                });
            },
            fetchChildEntitiesExcep : function(except, type) {
                type = type || LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
                var ret = [];


                _.forEach(this.children, function(child) {

                    var entity = child.getEntity();

                    if (entity !== except && child.type === type) {
                        ret.push(entity);
                    }
                });
                return ret;
            }
        };

        return Classification;
    }

})();