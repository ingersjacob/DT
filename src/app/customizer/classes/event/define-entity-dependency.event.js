(function() {
    'use strict';

    /**
     *  Event class, a simple DTO object for defining dependency between two entities.
     *  
     */

    angular.module('customizerApp')
        .factory('DefineEntityDependencyEvent', DefineEntityDependencyEvent);

    function DefineEntityDependencyEvent() {

        var DefineEntityDependencyEvent = function(object, subject) {
            Object.defineProperties(this, {
                'object': {
                    enumerable: true,
                    writable: false,
                    value: object
                },
                'subject': {
                    enumerable: true,
                    writable: false,
                    value: subject
                }
            });
        };




        return DefineEntityDependencyEvent;
    }

})();
