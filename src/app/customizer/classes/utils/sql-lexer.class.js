(function() {
    'use strict';

    /**
     * A parser to parse an SQL statement into an array of tokens.
     * It will ignore the psaces but react on wrong SQL grammar.
     * 
     */

    angular.module('customizerApp')
        .factory('SQLLexer', SQLLexer);

    function SQLLexer(CONSTANTS) {



        var SQLLexer = function(sequence) {



            Object.defineProperties(this, {
                'sequence': {
                    enumerable: false,
                    writable: true,
                    value: sequence
                },
                'buffer': {
                    enumerable: false,
                    writable: true,
                    value: []
                },
                'result': {
                    enumerable: false,
                    writable: true,
                    value: []
                }
            });

        };

        SQLLexer.prototype = {

            process: function() {
                var self = this;
                var index = 0;

                while (index < this.sequence.length) {

                    var char = this.sequence.charAt(index);
                    index++;
                    

                    if (this.isCharToPass(char)) {                       
                        this.flushBuffer();
                    } else if (this.isSpecial(char)) {        
                        this.flushBuffer();
                        this.result.push(char);
                    } else if (this.isWordChar(char)) {
                        this.buffer.push(char);
                    }

                }

            },

            flushBuffer: function() {
                if (this.buffer.length > 0) {
                    var word = this.buffer.join('');
                    this.result.push(word);
                    this.buffer = [];
                }

            },

            isSpecial: function(char) {
                return char === '(' || char === ')' || char === ',' || char === ';';
            },
            isWordChar: function(char) {
                return null !== char.match('[A-Za-z_0-9]');
            },
            isCharToPass: function(char) {
                return char === '\u0020';
            },
        };


        return SQLLexer;
    }


})();