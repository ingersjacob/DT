import { AbstractLexer } from './abstract-lexer';

/**
 * Shows if a loop is going on
 * @type {boolean}
 */
let looping = false;

/**
 * Shows if the loop has iterated for the first time
 * @type {boolean}
 */
let looped = false;

export class A05Lexer extends AbstractLexer {
    constructor(sequence: any) {
        super(sequence);
    }

    process() {
        // the previous file may have ended in the middle of a text
        looping = false;
        looped = false;
        super.process();
    }

    isSpecial(char: any) {
        return (
            char === '(' ||
            char === ')' ||
            char === ',' ||
            char === ';' ||
            char === '$' ||
            char === '.' ||
            char === '[' ||
            char === ']'
        );
    }

    isLoop(char: any) {
        const tmp = (char === '$') !== looping;

        if (tmp && !looping) {
            looped = false;
        }

        return (looping = tmp);
    }

    doLoop(char: any) {
        if (!looped) {
            looped = true;
            this.buffer.push(char);
            this.flushBuffer();
        } else {
            this.buffer.push(char);
        }
    }

    isSpecialCase(char: any) {
        return this.isInWordMode && char === '.';
    }

    doSpecialCase(char: any) {
        this.buffer.push(char);
    }
}
