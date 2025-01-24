(function() {
    'use strict';

    /**
     * Util class to manage application state like, panning, zoomin e.t.c.
     *                  
     */

    angular.module('customizerApp')
        .factory('ApplicationService', ApplicationService);

    function ApplicationService(CONSTANTS, $log) {

        var ApplicationService = function() {
            Object.defineProperties(this, {
                'mode': {
                    enumerable: false,
                    writable: true,
                    value: undefined
                }
            });

        };

        ApplicationService.prototype = {

            /**
            *   Add entity to the map of subclasses avoiding duplicates.
            *
            */
            setPanMode: function() {
                this.mode = CONSTANTS.APP.MODE.PAN;

            },             
            isPanMode: function() {
                return this.mode === CONSTANTS.APP.MODE.PAN;

            },             
            isModelingMode: function() {
                return this.mode === CONSTANTS.APP.MODE.MODELING;

            },            
            resetMode: function() {
                this.mode = CONSTANTS.APP.MODE.MODELING;

            },
        };

        var service = new ApplicationService() 


        return service ;
    }


})();