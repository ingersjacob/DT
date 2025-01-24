(function() {
    'use strict';

    /**
     *  Class that represents a table in a database.
     *  @name - A name of the table. A string.
     *  @columns - a list of columns, instances of Column class. 
     *  
     */

    angular.module('customizerApp')
        .factory('Table', Table);

    function Table() {

        var Table = function(name, columns, creator) {
            Object.defineProperties(this, {
                'name': {
                    enumerable: true,
                    writable: true,
                    value: name
                },
                'columns': {
                    enumerable: true,
                    writable: true,
                    value: columns
                },
                'creator': {
                    enumerable: true,
                    writable: true,
                    value: creator || ''
                },
            });
        };

        return Table;
    }

})();
