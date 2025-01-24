(function() {
    'use strict';

    /**
     * Util result entity that shows if operation was successfull or not. 
     */

    angular.module('customizerApp')
        .factory('EntitiesModel', EntitiesModel);


    function EntitiesModel() {



        var EntitiesModel = function(languageModel, relationships) {

            Object.defineProperties(this, {
                'languageModel': {
                    enumerable: false,
                    writable: true,
                    value: languageModel
                },
                'relationships': {
                    enumerable: false,
                    writable: true,
                    value: relationships
                }
            });
        };

        EntitiesModel.prototype = {};

        var methods = {


        };
        angular.extend(EntitiesModel.prototype, methods);


        return EntitiesModel;
    }


})();