/**
     *
     */

export class AbstractLexer {
    sequence: any;
    buffer: any;
    result: any;
    isInWordMode: any;

    constructor(sequence: any) {
        this.sequence = sequence;
        this.buffer = [];
        this.result = [];
        this.isInWordMode = [];
    }

    process() {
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
    }

    /**
     * Joins all chars in the buffer into word, save this word to resulting sequence and flushes the buffer.
     */
    flushBuffer() {
        if (this.buffer.length > 0) {
            var word = this.buffer.join('');
            this.result.push(word);
            this.buffer = [];
        }

    }

    isNewLine(char: any) {
        return char.charCodeAt(0) === 10;
    }

    /**
     * Shows If @char is one of the special characters : ( , ), ',' , or ;
     * @param char
     * @returns {boolean}
     */
    isSpecial(char: any) {
        return char === '(' || char === ')' || char === ',' || char === ';';
    }

    isWordChar(char: any) {
        return null !== char.match('[A-Za-z_0-9]');
    }

    isCharToPass(char: any) {
        return char === '\u0020';
    }

    isLoop(char: any) {
        return false;
    }

    doLoop(char: any) {}

    isSpecialCase(char: any) {
        return false;
    }

    doSpecialCase(char: any) {}
}
