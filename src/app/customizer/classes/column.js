(function() {
    'use strict';

    /**
     *  Class that represents a column in a databas table.
     *  @name - A name of thecolumn. A string.
     *  @type - type of this column. Represented by a set of constants (CONSTANTS.DB.TYPE). 
     *  @length - length of the column. Is an integer.
     *  @isKey - shows if this column is a key or a part of it.
     *  
     */

    angular.module('customizerApp')
        .factory('Column', Column);

    function Column() {

        var Column = function(name, type, length, caseConversion) {
            Object.defineProperties(this, {
                'name': {
                    enumerable: true,
                    writable: true,
                    value: name
                },
                'type': {
                    enumerable: true,
                    writable: true,
                    value: type
                },
                'exclude': {
                    enumerable: true,
                    writable: true,
                    value: false
                },
                'length': {
                    enumerable: true,
                    writable: true,
                    value: length
                },
                'caseConversion': {
                    enumerable: true,
                    writable: true,
                    value: caseConversion || 'n'
                },
                'isKey': {
                    enumerable: true,
                    writable: true,
                    value: false
                }
            });
        };

        return Column;
    }

})();
