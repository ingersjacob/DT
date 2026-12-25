/**
     * A parser to parse an SQL statement into an array of tokens.
     * It will ignore the psaces but react on wrong SQL grammar.
     *
     */

export class SQLLexer {
    sequence: any;
    buffer: any;
    result: any;

    constructor(sequence: any) {
        this.sequence = sequence;
        this.buffer = [];
        this.result = [];
    }

    process() {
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
    }

    flushBuffer() {
        if (this.buffer.length > 0) {
            var word = this.buffer.join('');
            this.result.push(word);
            this.buffer = [];
        }

    }

    isSpecial(char: any) {
        return char === '(' || char === ')' || char === ',' || char === ';';
    }

    isWordChar(char: any) {
        return null !== char.match('[A-Za-z_0-9]');
    }

    isCharToPass(char: any) {
        return char === '\u0020';
    }
}
