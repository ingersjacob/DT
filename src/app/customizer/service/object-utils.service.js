(function() {
    'use strict';

    /**
     * A utility service that make copies of objects and other usefull stuff
     * 
     * 
     */

    angular.module('customizerApp')
        .factory('ObjectUtilsService', ObjectUtilsService);

    function ObjectUtilsService() {

        var ObjectUtilsService = function() {};

        ObjectUtilsService.prototype = {
            /**
             *   
             *
             */

            getHiddenObjectProperty: function(object, fieldName, defautValue) {
                var ret = object[fieldName];

                if (!ret) {
                    object[fieldName] = defautValue;                    

                    ret = defautValue;
                }

                Object.defineProperty(object, fieldName, {
                    enumerable: false,
                    writable: true,
                    configurable: true

                });

                return ret;
            },
            setHiddenObjectProperty: function(object, fieldName, value) {
                var ret = object[fieldName];

                object[fieldName] = value;

                Object.defineProperty(object, fieldName, {
                    enumerable: false,
                    writable: true,
                    configurable: true

                });

                return ret;
            },
            cloneClassificationsTree : function(tree) {
                return _.clone(tree, false, function(classfication) {
                    if (!classfication.getEntity || !classfication.getEntity()) {
                        return undefined;
                    }
                    var ret = _.clone(classfication);
                    ret.setEntity(classfication.getEntity())

                    return ret;
                });

            }

        };

        var service = new ObjectUtilsService()
        return service;
    }


})();
