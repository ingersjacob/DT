(function() {
    'use strict';

    angular.module('customizerApp')
        .factory('A05Lexer', A05Lexer);

    function A05Lexer(CONSTANTS, AbstractLexer) {



        var A05Lexer = function(sequence) {

            AbstractLexer.apply(this, [sequence]);

        };

        A05Lexer.prototype = {};

        /**
         * Shows if a loop is going on
         * @type {boolean}
         */
        var looping = false;

        /**
         * Shows if the loop has iterated for the first time
         * @type {boolean}
         */
        var looped = false;


       var methods = {
            isSpecial: function(char) {

                return char === '(' || char === ')' || char === ',' || char === ';' || 
                       char === '$' || char === '.' || char === '[' || char === ']' ;

            },
            isLoop : function(char) {
                var tmp = ( char === '$' ^ looping ); 

                if (tmp && !looping) {
                    looped = false;
                }

                return looping = tmp;
            },
            doLoop : function(char) {
                if (!looped) {
                    looped = true;
                    this.buffer.push(char);
                    this.flushBuffer();
                } else {
                    this.buffer.push(char);

                }
            },
            isSpecialCase : function(char) {
                return this.isInWordMode && char === '.';
            },
            doSpecialCase : function(char) {
                this.buffer.push(char);
            }
        };
        angular.extend(A05Lexer.prototype, AbstractLexer.prototype, methods);


        return A05Lexer;
    }


})();