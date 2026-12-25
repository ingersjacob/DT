import { describe, expect, it } from 'vitest';
import { SQLLexer } from '../../src/core/sql/sql-lexer';
import { SQLParser } from '../../src/core/sql/sql-parser';

// Which CREATE TABLE statements the New project dialog understands. The limits are the old app's (see KNOWN_ISSUES.md).

const parse = (sql: string) => {
    const lexer = new SQLLexer(sql);
    lexer.process();
    const parser = new SQLParser(lexer.result);
    parser.process();
    return parser.result.map((table: any) => [table.name, table.columns.map((column: any) => column.name)]);
};

describe('CREATE TABLE', () => {
    it('reads int and varchar columns', () => {
        expect(parse('CREATE TABLE ONE(a int, b varchar(20)); CREATE TABLE TWO(c int);')).toEqual([
            ['ONE', ['a', 'b']],
            ['TWO', ['c']],
        ]);
    });

    it.each([
        'create table T(a int);',
        'CREATE TABLE T(a INT);',
        'CREATE TABLE T(a integer);',
        'CREATE TABLE T(a VARCHAR(20));',
        'CREATE TABLE T(a char(3));',
        'CREATE TABLE T(a decimal(8,2));',
        'CREATE TABLE T(a int NOT NULL);',
    ])('does not support %s', (sql) => {
        expect(() => parse(sql)).toThrow();
    });
});
