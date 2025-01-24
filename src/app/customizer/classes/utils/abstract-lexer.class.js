(function() {
    'use strict';

    /**
     * 
     */

    angular.module('customizerApp')
        .factory('AbstractLexer', AbstractLexer);

    function AbstractLexer(CONSTANTS) {



        var AbstractLexer = function(sequence) {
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
                },
                'isInWordMode': {
                    enumerable: false,
                    writable: true,
                    value: []
                }
            });

        };


        AbstractLexer.prototype = {

            process: function() {
                var self = this;
                var index = 0;

                while (index < this.sequence.length) {

                    var char = this.sequence.charAt(index);
                    index++;

                    if (this.isLoop(char)) {
                        this.doLoop(char);
                    } else if (this.isSpecialCase(char)) {
                        this.doSpecialCase(char);
                    } else if (this.isCharToPass(char)) {
                        this.isInWordMode = false;
                        this.flushBuffer();
                    } else if (this.isSpecial(char)) {
                        this.isInWordMode = false;
                        this.flushBuffer();
                        this.result.push(char);
                    } else if (this.isWordChar(char)) {
                        this.isInWordMode = true;
                        this.buffer.push(char);
                    } else if (this.isNewLine(char)) {
                        this.isInWordMode = false;
                        this.result.push('NEW_LINE');
                    }

                }

            },
            /**
             * Joins all chars in the buffer into word, save this word to resulting sequence and flushes the buffer.
             */
            flushBuffer: function() {
                if (this.buffer.length > 0) {
                    var word = this.buffer.join('');
                    this.result.push(word);
                    this.buffer = [];
                }

            },
            isNewLine: function(char) {
                return char.charCodeAt(0) === 10;
            },
            /**
             * Shows If @char is one of the special characters : ( , ), ',' , or ;
             * @param char
             * @returns {boolean}
             */
            isSpecial: function(char) {
                return char === '(' || char === ')' || char === ',' || char === ';';
            },
            isWordChar: function(char) {
                return null !== char.match('[A-Za-z_0-9]');
            },
            isCharToPass: function(char) {
                return char === '\u0020';
            },
            isLoop: function(char) {
                return false;
            },
            doLoop: function(char) {},
            isSpecialCase: function(char) {
                return false;
            },
            doSpecialCase: function(char) {}

        };
        return AbstractLexer;
    }
})();