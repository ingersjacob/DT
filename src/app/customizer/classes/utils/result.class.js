(function() {
    'use strict';

    /**
     * Util result entity that shows if operation was successfull or not. 
     */

    angular.module('customizerApp')
        .factory('Result', Result);


    function Result() {



        var Result = function(isSuccess, message) {

            Object.defineProperties(this, {
                'isSuccess': {
                    enumerable: true,
                    writable: false,
                    value: isSuccess
                },
                'message': {
                    enumerable: false,
                    writable: false,
                    value: message
                }
            });
        };

        Result.prototype = {};

        var methods = {


        };
        angular.extend(Result.prototype, methods);


        return Result;
    }


})();