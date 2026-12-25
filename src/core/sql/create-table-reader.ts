import { t, type TextKey } from '../i18n';
import { Column } from '../model/column';
import { Table } from '../model/table';

/** Files need an owner for every table. It is used when the SQL does not name one, and can be changed in Add tables. */
export const DEFAULT_CREATOR = 'DEFAULT';

interface TypeRule {
    /** The name used in files and in the column dialogs. */
    name: string;
    /** Length when the SQL gives none. Without it, the SQL must give one. */
    length?: string;
    /** How many numbers may follow the type: `(10,2)` is two. They are ignored for types with a fixed length. */
    sizes?: 1 | 2;
}

const INTEGER: TypeRule = { name: 'INTEGER', length: '4' };
const SMALLINT: TypeRule = { name: 'SMALLINT', length: '2' };
const DECIMAL: TypeRule = { name: 'DECIMAL', length: '5', sizes: 2 };
const FLOAT: TypeRule = { name: 'FLOAT', length: '8' };
const CHAR: TypeRule = { name: 'CHAR', length: '1', sizes: 1 };
const VARCHAR: TypeRule = { name: 'VARCHAR', sizes: 1 };

const TYPES = new Map<string, TypeRule>([
    ['INT', INTEGER],
    ['INTEGER', INTEGER],
    ['SMALLINT', SMALLINT],
    ['DEC', DECIMAL],
    ['DECIMAL', DECIMAL],
    ['NUMERIC', DECIMAL],
    ['FLOAT', FLOAT],
    ['REAL', FLOAT],
    ['DOUBLE', FLOAT],
    ['CHAR', CHAR],
    ['CHARACTER', CHAR],
    ['VARCHAR', VARCHAR],
    ['DATE', { name: 'DATE', length: '4' }],
    ['TIME', { name: 'TIME', length: '3' }],
    ['TIMESTAMP', { name: 'TIMESTMP', length: '10' }],
    ['DATETIME', { name: 'TIMESTMP', length: '10' }],
    ['BOOLEAN', { name: 'BOOLEAN', length: '4' }],
]);
const SUPPORTED = 'INTEGER, SMALLINT, DECIMAL, FLOAT, CHAR, VARCHAR, DATE, TIME, TIMESTAMP, BOOLEAN';

interface Token {
    kind: 'word' | 'name' | 'text' | 'symbol' | 'end';
    text: string;
    line: number;
}

const TOKEN =
    /(?<space>\s+|--[^\n]*|\/\*[\s\S]*?\*\/)|(?<text>'(?:[^']|'')*')|"(?<double>[^"]+)"|`(?<back>[^`]+)`|\[(?<bracket>[^\]]+)\]|(?<word>[\p{L}\p{N}_#@$]+)|(?<symbol>[^])/guy;

const fail = (key: TextKey, line: number, values: Record<string, unknown> = {}): never => {
    throw new Error(t(key, values) + ' ' + t('SQL_LINE', { line }));
};

function readTokens(sql: string): Token[] {
    const tokens: Token[] = [];
    let line = 1;
    for (const match of sql.matchAll(TOKEN)) {
        const { space, text, double, back, bracket, word, symbol } = match.groups!;
        const name = double ?? back ?? bracket;
        if (space === undefined) {
            const kind = name !== undefined ? 'name' : word !== undefined ? 'word' : text !== undefined ? 'text' : 'symbol';
            tokens.push({ kind, text: name ?? word ?? text ?? symbol, line });
        }
        line += match[0].split('\n').length - 1;
    }
    tokens.push({ kind: 'end', text: '', line });
    return tokens;
}

/**
 * Reads the tables from CREATE TABLE statements, in capitals or not. Constraints that the model has no place for,
 * such as NOT NULL, are read over. Anything unknown is an error that says where it is, so nothing goes missing unnoticed.
 */
class CreateTableReader {
    readonly tables: Table[] = [];
    hasForeignKeys = false;
    private position = 0;

    constructor(private tokens: Token[]) {}

    read() {
        while (this.next.kind !== 'end') {
            if (!this.accept(';')) {
                this.readTable();
            }
        }
    }

    private get next(): Token {
        return this.tokens[this.position];
    }

    /** Whether the next tokens are these keywords or symbols. */
    private isAt(...expected: string[]): boolean {
        return expected.every((text, i) => {
            const token = this.tokens[this.position + i];
            return (token?.kind === 'word' || token?.kind === 'symbol') && token.text.toUpperCase() === text;
        });
    }

    private accept(...expected: string[]): boolean {
        const found = this.isAt(...expected);
        if (found) {
            this.position += expected.length;
        }
        return found;
    }

    private expect(...expected: string[]) {
        if (!this.accept(...expected)) {
            this.unexpected(expected.join(' '));
        }
    }

    private unexpected(expected: string): never {
        const { kind, text, line } = this.next;
        return kind === 'end' ? fail('SQL_ENDS_EARLY', line, { expected }) : fail('SQL_UNEXPECTED', line, { text, expected });
    }

    private readName(what: string): string {
        const { kind, text, line } = this.next;
        if (kind !== 'word' && kind !== 'name') {
            return this.unexpected(what);
        }
        if (/[$\r\n]/.test(text)) {
            fail('SQL_BAD_NAME', line, { name: text });
        }
        this.position++;
        return text;
    }

    private readTable() {
        if (!this.accept('CREATE', 'TABLE')) {
            fail('SQL_ONLY_CREATE_TABLE', this.next.line, { text: this.next.text });
        }
        this.accept('IF', 'NOT', 'EXISTS');

        const { line } = this.next;
        const path = [this.readName(t('SQL_TABLE_NAME'))];
        while (this.accept('.')) {
            path.push(this.readName(t('SQL_TABLE_NAME')));
        }
        const name = path.at(-1)!;
        const table = new Table(name, [], path.at(-2) ?? DEFAULT_CREATOR);
        if (this.tables.some((other) => other.name === name && other.creator === table.creator)) {
            fail('SQL_DUPLICATE', line, { name });
        }

        this.expect('(');
        if (!this.accept(')')) {
            do {
                this.readTableConstraint(table) || this.readColumn(table);
            } while (this.accept(','));
            this.expect(')');
        }
        if (this.next.kind !== 'end' && !this.isAt('CREATE', 'TABLE')) {
            this.expect(';');
        }
        this.tables.push(table);
    }

    private readColumn(table: Table) {
        const { line } = this.next;
        const name = this.readName(t('SQL_COLUMN_NAME'));
        if (table.columns.some((column: Column) => column.name === name)) {
            fail('SQL_DUPLICATE', line, { name });
        }
        const { type, length } = this.readType(name);
        const column = new Column(name, type, length);
        while (this.readColumnConstraint(column));
        table.columns.push(column);
    }

    private readType(column: string): { type: string; length: string } {
        const { kind, text, line } = this.next;
        if (kind !== 'word') {
            this.unexpected(t('SQL_TYPE_OF', { column }));
        }
        this.position++;
        let rule = TYPES.get(text.toUpperCase());
        if (!rule) {
            return fail('SQL_UNKNOWN_TYPE', line, { type: text, column, supported: SUPPORTED });
        }
        if (rule === CHAR && this.accept('VARYING')) {
            rule = VARCHAR;
        }
        if (text.toUpperCase() === 'DOUBLE') {
            this.accept('PRECISION');
        }

        const sizes: string[] = [];
        if (this.accept('(')) {
            do {
                if (!/^\d+$/.test(this.next.text) || sizes.length === (rule.sizes ?? 1)) {
                    this.unexpected(sizes.length ? ')' : t('SQL_LENGTH'));
                }
                sizes.push(String(Number(this.next.text)));
                this.position++;
            } while (this.accept(','));
            this.expect(')');
        }
        // the model has no time zones
        this.accept('WITH', 'TIME', 'ZONE') || this.accept('WITHOUT', 'TIME', 'ZONE');

        const length = rule.sizes && sizes.length ? sizes.join(',') : rule.length;
        return length === undefined ? fail('SQL_NEEDS_LENGTH', line, { type: text, column }) : { type: rule.name, length };
    }

    private readColumnConstraint(column: Column): boolean {
        if (this.accept('CONSTRAINT')) {
            this.readName(t('SQL_CONSTRAINT_NAME'));
            return true;
        }
        if (this.accept('PRIMARY', 'KEY')) {
            column.isKey = true;
            return this.accept('ASC') || this.accept('DESC') || true;
        }
        if (this.accept('DEFAULT')) {
            this.skipValue();
            return true;
        }
        if (this.accept('GENERATED')) {
            this.accept('ALWAYS') || this.expect('BY', 'DEFAULT');
            this.expect('AS', 'IDENTITY');
            this.skipParentheses();
            return true;
        }
        if (this.accept('IDENTITY')) {
            this.skipParentheses();
            return true;
        }
        return (
            this.accept('NOT', 'NULL') ||
            this.accept('NULL') ||
            this.accept('UNIQUE') ||
            this.accept('AUTO_INCREMENT') ||
            this.accept('AUTOINCREMENT') ||
            this.readCheck() ||
            this.readReferences()
        );
    }

    private readTableConstraint(table: Table): boolean {
        if (this.accept('CONSTRAINT')) {
            this.readName(t('SQL_CONSTRAINT_NAME'));
            return this.readTableConstraint(table) || this.unexpected('PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK');
        }
        if (this.accept('PRIMARY', 'KEY')) {
            for (const { name, line } of this.readColumnNames()) {
                const column = table.columns.find((other: Column) => other.name.toUpperCase() === name.toUpperCase());
                if (!column) {
                    fail('SQL_UNKNOWN_COLUMN', line, { name });
                }
                column.isKey = true;
            }
            return true;
        }
        if (this.accept('FOREIGN', 'KEY')) {
            this.readColumnNames();
            return this.readReferences() || this.unexpected('REFERENCES');
        }
        if (this.isAt('UNIQUE', '(')) {
            this.accept('UNIQUE');
            this.readColumnNames();
            return true;
        }
        return this.isAt('CHECK', '(') && this.readCheck();
    }

    private readColumnNames() {
        const names: { name: string; line: number }[] = [];
        this.expect('(');
        do {
            const { line } = this.next;
            names.push({ name: this.readName(t('SQL_COLUMN_NAME')), line });
            this.accept('ASC') || this.accept('DESC');
        } while (this.accept(','));
        this.expect(')');
        return names;
    }

    private readCheck(): boolean {
        return this.accept('CHECK') && (this.skipParentheses() || this.unexpected('('));
    }

    private readReferences(): boolean {
        if (!this.accept('REFERENCES')) {
            return false;
        }
        this.hasForeignKeys = true;
        do {
            this.readName(t('SQL_TABLE_NAME'));
        } while (this.accept('.'));
        if (this.isAt('(')) {
            this.readColumnNames();
        }
        while (this.accept('ON', 'DELETE') || this.accept('ON', 'UPDATE')) {
            const found =
                this.accept('CASCADE') ||
                this.accept('RESTRICT') ||
                this.accept('NO', 'ACTION') ||
                this.accept('SET', 'NULL') ||
                this.accept('SET', 'DEFAULT');
            if (!found) {
                this.unexpected('CASCADE, RESTRICT, NO ACTION, SET NULL, SET DEFAULT');
            }
        }
        return true;
    }

    /** A default value: a text, a number, a word such as CURRENT_DATE, a call such as now(), or something in parentheses. */
    private skipValue() {
        if (this.skipParentheses()) {
            return;
        }
        this.accept('-') || this.accept('+');
        if (this.next.kind !== 'word' && this.next.kind !== 'text') {
            this.unexpected(t('SQL_VALUE'));
        }
        this.position++;
        if (this.accept('.')) {
            this.position++;
        }
        this.skipParentheses();
    }

    private skipParentheses(): boolean {
        if (!this.isAt('(')) {
            return false;
        }
        let depth = 0;
        do {
            if (this.next.kind === 'end') {
                this.unexpected(')');
            }
            depth += this.isAt('(') ? 1 : this.isAt(')') ? -1 : 0;
            this.position++;
        } while (depth > 0);
        return true;
    }
}

export function readCreateTables(sql: string): { tables: Table[]; hasForeignKeys: boolean } {
    const reader = new CreateTableReader(readTokens(sql));
    reader.read();
    return { tables: reader.tables, hasForeignKeys: reader.hasForeignKeys };
}
