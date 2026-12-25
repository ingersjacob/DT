import { CONSTANTS } from '../core/data/constants';
import { emit } from '../core/events';
import * as _ from '../core/lib/collections';
import { copy } from '../core/lib/objects';
import { Column } from '../core/model/column';
import { Table } from '../core/model/table';
import type { Watches } from '../core/runtime';
import { utilsService } from '../core/services/utils';
import { openDialog, type Close } from './dialogs';

type TableFields = Partial<Pick<Table, 'name' | 'creator'>>;

/** Adds, renames and removes tables. Edits to a selected table apply at once; Confirm updates the canvas. */
export class AddTablesDialog {
    selected: any = null;
    hasError = false;
    private tablesExceptSelected: Table[] = [];

    constructor(
        public tables: Table[],
        private close: Close,
        watches: Watches,
    ) {
        watches.watch(
            () => this.selected,
            (selected) => {
                if (selected) {
                    this.hasError = this.tablesExceptSelected.some(
                        (table) => table.name === selected.name && table.creator === selected.creator,
                    );
                }
            },
            true,
        );
    }

    presentation(table: Table): string {
        return (table.creator ? table.creator + '.' : '') + table.name;
    }

    /** Edits the selected table, or starts a new one when nothing is selected. */
    setFields(fields: TableFields) {
        this.selected = Object.assign(this.selected ?? {}, fields);
    }

    isAddDisabled(): boolean {
        return (
            !this.selected?.name ||
            !this.selected.creator ||
            this.tables.some((table) => this.selected.name === table.name && this.selected.creator === table.creator)
        );
    }

    onAddTablePressed() {
        this.tables.push(new Table(this.selected.name, [], this.selected.creator));
        this.selected.name = '';
        this.selected.creator = '';
    }

    selectTable(table: Table) {
        if (this.selected === table) {
            this.selected = null;
            this.tablesExceptSelected = [];
            return;
        }
        this.selected = table;
        this.tablesExceptSelected = this.tables.filter((other) => other !== table);
    }

    removeTable(table: Table) {
        if (this.selected === table) {
            this.selected = {};
        }
        _.remove(this.tables, (other: Table) => other === table);
    }

    confirm() {
        this.selected = null;
        emit(CONSTANTS.APP.EVENT.DB_TABLE_ADDED, this.tables);
        this.close();
    }

    cancel() {
        this.selected = null;
        this.close();
    }
}

/** Adds and removes columns at once. Changes made in "define column" apply on Confirm. */
export class AddColumnsDialog {
    creators: string[];
    creator: string;
    tables: Table[];
    table: Table;
    columnName = '';
    private updated: Record<string, Record<string, any>> = {};

    constructor(
        private allTables: Table[],
        private close: Close,
    ) {
        this.creators = _.uniq(allTables.map((table) => table.creator));
        this.tables = allTables.length > 0 ? this.tablesOf(allTables[0].creator) : [];
        this.table = this.tables[0];
        this.creator = this.table.creator; // Known issue: fails, and nothing opens, when there are no tables.
    }

    selectCreator(creator: string) {
        this.creator = creator;
        this.tables = this.tablesOf(creator);
        this.table = this.tables[0];
    }

    selectTable(table: Table) {
        this.table = table;
    }

    isAddDisabled(): boolean {
        return !this.columnName || !!_.find(this.table.columns, (column: Column) => this.columnName === column.name);
    }

    addColumn() {
        this.table.columns ??= [];
        this.table.columns.push(new Column(this.columnName, CONSTANTS.DB.TYPE.VARCHAR.toUpperCase(), 128));
        this.columnName = '';
    }

    async openDefineColumn(column: Column) {
        const columnName = column.name;
        const defined = await openDialog<any>(
            'defineColumn',
            (close) => new DefineColumnDialog(this.table.name, this.table.creator, column, close),
        );
        if (!defined) {
            return;
        }
        if (defined.numberOfDecimals) {
            defined.length = defined.length + ',' + defined.numberOfDecimals;
        }
        (this.updated[this.table.name] ??= {})[columnName] = defined;
    }

    confirm() {
        this.allTables.forEach((table) => {
            _.forEach(table.columns, (column: Column) => {
                const updated = this.updated[table.name]?.[column.name];
                if (updated) {
                    column.name = updated.name;
                    column.type = updated.type;
                    column.length = updated.length;
                }
            });
        });
        emit(CONSTANTS.APP.EVENT.DB_TABLE_UPDATED, this.allTables);
        this.close();
    }

    cancel() {
        this.close();
    }

    private tablesOf(creator: string): Table[] {
        return this.allTables.filter((table) => table.creator == creator);
    }
}

/** Sets the type, length and decimals of a column. Closes with the edited copy. */
export class DefineColumnDialog {
    types: string[] = CONSTANTS.DB.UI_TYPES;
    model: any;
    numberOfDecimalsDisabled: boolean;

    constructor(
        public table: string,
        public creator: string,
        public column: Column,
        private close: Close,
    ) {
        this.model = copy(column);
        // Known issue: fails, and nothing opens, for a column without a length.
        if (column.length.indexOf && column.length.indexOf(',') > -1) {
            const [length, decimals] = column.length.split(',');
            this.model.length = length;
            this.model.numberOfDecimals = Number(decimals);
        }
        this.model.length = Number(this.model.length);
        this.numberOfDecimalsDisabled = this.isWithoutDecimals(this.model.type);
    }

    selectType(type: string) {
        this.model.type = type;
        this.model.numberOfDecimals = '';
        this.numberOfDecimalsDisabled = this.isWithoutDecimals(type);
    }

    confirm() {
        this.close(copy(this.model));
    }

    cancel() {
        this.close();
    }

    private isWithoutDecimals(type: string): boolean {
        return type !== CONSTANTS.DB.TYPE.DECIMAL.toUpperCase() && type !== CONSTANTS.DB.TYPE.FLOAT.toUpperCase();
    }
}

/** Name, key, case conversion and "excluded" for one column. */
export class DefineColumnInformationDialog {
    column: any;
    convertCaseToModel: boolean;
    convertDisabled: boolean;

    constructor(
        private original: Column,
        private close: Close,
    ) {
        this.column = copy(original);
        this.column.caseConversion = this.column.caseConversion || CONSTANTS.DB.CONVERT_TO_DEFAULT;
        this.convertCaseToModel = this.column.caseConversion !== CONSTANTS.DB.CONVERT_TO_DEFAULT;
        const type = this.column.type.toLowerCase();
        this.convertDisabled = type !== CONSTANTS.DB.TYPE.CHAR && type !== CONSTANTS.DB.TYPE.VARCHAR;
    }

    onConvertCaseToChanged() {
        this.column.caseConversion = this.convertCaseToModel ? CONSTANTS.DB.CONVERT_TO_UPPER : CONSTANTS.DB.CONVERT_TO_DEFAULT;
    }

    onExcludedChosen(value: boolean) {
        this.column.excluded = value;
    }

    onOkPressed() {
        utilsService.shallowCopyColumnObjects(this.column, this.original);
        this.close();
        emit(CONSTANTS.APP.EVENT.DB_COLUMN_UPDATED, { column: this.original });
    }

    onCancelPressed() {
        this.close();
    }
}
