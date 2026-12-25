import { describe, expect, it, vi } from 'vitest';
import { A05Lexer } from '../../src/core/parsing/a05-lexer';
import { A05Parser } from '../../src/core/parsing/a05-parser';

const readType = (type: string) => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    const lexer = new A05Lexer(`table($C$,$T$).\ncolumn($C$,$T$,$N$,colinfo($${type}$,$4$),$n$,$n$).\n`);
    lexer.process();
    const parser = new A05Parser(lexer.result);
    parser.process();
    return parser.result.columns[0].type;
};

describe('data types in files', () => {
    it.each(['INTEGER', 'SMALLINT', 'VARCHAR', 'CHAR', 'TIMESTMP', 'TIME', 'BOOLEAN', 'DATE', 'DECIMAL', 'FLOAT'])(
        'reads %s with and without spaces, in capitals or not',
        (type) => {
            for (const spelling of [type, type.padEnd(8), type + ' ', type.toLowerCase(), type.toLowerCase().padEnd(8)]) {
                expect(readType(spelling)).toBe(type.padEnd(8));
            }
        },
    );

    it('reads other names', () => {
        expect(readType('TIMESTAMP')).toBe('TIMESTMP');
        expect(readType('int     ')).toBe('INTEGER ');
    });

    it('names an unknown type and its line', () => {
        expect(() => readType('VARHCAR ')).toThrow('The data type "VARHCAR" on line 2 of the file is not known.');
    });
});
