(function() {
    'use strict';

    /**
     *  Event class, a simple DTO object for defining dependency between two entities.
     *  contains data about coordinate e.t.c.
     *  @context - A context to draw the column upon. Immutable object.
     *  
     */

    angular.module('customizerApp')
        .factory('DefineTableDependencyEvent', DefineTableDependencyEvent);

    function DefineTableDependencyEvent() {

        var DefineTableDependencyEvent = function(object, subject, from, to, isJoin, isInclusion, type) {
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
                },
                'from': {
                    enumerable: true,
                    writable: false,
                    value: from
                },
                'to': {
                    enumerable: true,
                    writable: false,
                    value: to
                },
                'isJoin': {
                    enumerable: true,
                    writable: false,
                    value: isJoin
                },
                'isInclusion': {
                    enumerable: true,
                    writable: false,
                    value: isInclusion
                },
                'type': {
                    enumerable: true,
                    writable: false,
                    value: type
                }
            });
        };




        return DefineTableDependencyEvent;
    }

})();
