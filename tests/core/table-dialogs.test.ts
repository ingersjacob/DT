import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CONSTANTS } from '../../src/core/data/constants';
import { on } from '../../src/core/events';
import { Column } from '../../src/core/model/column';
import { Table } from '../../src/core/model/table';
import { rootWatches, run } from '../../src/core/runtime';
import { getDialogs } from '../../src/dialogs/dialogs';
import { AddColumnsDialog, AddTablesDialog } from '../../src/dialogs/table-dialogs';

const { DB_TABLE_ADDED, DB_TABLE_UPDATED } = CONSTANTS.APP.EVENT;
const close = vi.fn();
const changed = vi.fn();
let tables: Table[];

/** The same table name for two owners. */
beforeEach(() => {
    vi.clearAllMocks();
    tables = ['A', 'B'].map(
        (creator) => new Table('T', [new Column('ID', 'INTEGER', '4'), new Column('NAME', 'VARCHAR', '20')], creator),
    );
    const stops = [on(DB_TABLE_ADDED, changed), on(DB_TABLE_UPDATED, changed)];
    return () => stops.forEach((stop) => stop());
});
const describeTables = () =>
    tables.map(
        ({ creator, name, columns }) =>
            `${creator}.${name}: ${columns.map((c: Column) => `${c.name} ${c.type} ${c.length}`).join(', ')}`,
    );

describe('Add columns', () => {
    /** Adds EXTRA, removes ID and makes NAME a CHAR(5), all in A.T. */
    const change = async () => {
        const dialog = new AddColumnsDialog(tables, close);
        dialog.columnName = 'EXTRA';
        dialog.addColumn();
        dialog.table.columns.splice(0, 1);
        const defining = dialog.openDefineColumn(dialog.table.columns[0]);
        const { model } = getDialogs().at(-1)!;
        model.selectType('CHAR');
        model.model.length = 5;
        model.confirm();
        await defining;
        return dialog;
    };

    it('changes nothing on Cancel', async () => {
        const before = describeTables();
        (await change()).cancel();
        expect(describeTables()).toEqual(before);
        expect(changed).not.toHaveBeenCalled();
        expect(close).toHaveBeenCalledOnce();
    });

    it('changes nothing while the dialog is open, for when it is closed with Escape', async () => {
        const before = describeTables();
        await change();
        expect(describeTables()).toEqual(before);
    });

    it('changes only the chosen table on Confirm', async () => {
        (await change()).confirm();
        expect(describeTables()).toEqual(['A.T: NAME CHAR 5, EXTRA VARCHAR 128', 'B.T: ID INTEGER 4, NAME VARCHAR 20']);
        expect(changed.mock.calls[0][0]).toEqual(tables);
        expect(changed.mock.calls[0][0][0]).toBe(tables[0]);
    });
});

describe('Add tables', () => {
    /** Renames A.T, removes B.T and adds C.NEW. */
    const change = () => {
        const dialog = new AddTablesDialog(tables, close, rootWatches.child());
        run(() => dialog.selectTable(dialog.tables[0]));
        run(() => dialog.setFields({ name: 'RENAMED' }));
        run(() => dialog.selectTable(dialog.tables[0]));
        run(() => dialog.removeTable(dialog.tables[1]));
        run(() => dialog.setFields({ name: 'NEW', creator: 'C' }));
        run(() => dialog.onAddTablePressed());
        return dialog;
    };

    it('changes nothing on Cancel', () => {
        const before = describeTables();
        change().cancel();
        expect(describeTables()).toEqual(before);
        expect(changed).not.toHaveBeenCalled();
    });

    it('changes the same tables on Confirm', () => {
        change().confirm();
        const [result] = changed.mock.calls[0];
        expect(result.map(({ creator, name }: Table) => `${creator}.${name}`)).toEqual(['A.RENAMED', 'C.NEW']);
        expect(result[0]).toBe(tables[0]);
        expect(result[0].columns).toHaveLength(2);
    });

    it('does not accept a name that is in use', () => {
        const dialog = new AddTablesDialog(tables, close, rootWatches.child());
        run(() => dialog.selectTable(dialog.tables[0]));
        run(() => dialog.setFields({ creator: 'B' }));
        expect(dialog.hasError).toBe(true);
        run(() => dialog.setFields({ creator: 'A' }));
        expect(dialog.hasError).toBe(false);
    });
});
