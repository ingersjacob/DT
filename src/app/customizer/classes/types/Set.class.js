(function () {
    'use strict';

    /**
     *  Navie implementation of a set. 
     *
     */

    angular.module('customizerApp')
        .factory('Set', Set);

    function Set() {

        var Set = function () {
                Object.defineProperties(this, {
                    'bucket': {
                        enumerable: true,
                        writable: true,
                        value: [],
                        configurable : true
                    }
                });
        };

        Set.prototype = {

            add: function(element) {

                var res = _.find(this.bucket, function(el) {
                    if (el === null) {
                        return element === null;
                    }
                    return el.equals(element);

                });

                if (angular.isDefined(res)) {
                    return false;
                }

                this.bucket.push(element);

                return true;
            },

            addAll: function(collection) {

            }

        };

        return Set;
    }

})();