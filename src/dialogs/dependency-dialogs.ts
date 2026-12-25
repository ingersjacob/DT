import { CONSTANTS } from '../core/data/constants';
import { LANGUAGE } from '../core/data/language';
import { emit } from '../core/events';
import { t } from '../core/i18n';
import * as _ from '../core/lib/collections';
import { equals, isDefined } from '../core/lib/objects';
import type { Column } from '../core/model/column';
import type { Entity } from '../core/model/entity';
import type { Table } from '../core/model/table';
import { ports } from '../core/ports';
import { modelManager } from '../core/services/model-manager';
import { relationshipService } from '../core/services/relationships';
import { utilsService } from '../core/services/utils';
import type { Close } from './dialogs';

/** A connection between two tables: `object.from` to `subject.to`. */
export interface TableDependency {
    object: Table;
    subject: Table;
    from?: Column;
    to?: Column;
    isJoin?: boolean;
    isInclusion?: boolean;
    type?: string;
}

export class DefineDependencyDialog {
    objectTable: Table;
    subjectTable: Table;
    objectColumn?: Column;
    subjectColumn?: Column;
    objectColumns: Column[];
    subjectColumns: Column[];
    isExistingLink: boolean;
    type: string;
    isJoin?: boolean;
    isInclusion?: boolean;

    constructor(
        dependency: TableDependency,
        private close: Close,
    ) {
        this.objectTable = dependency.object;
        this.subjectTable = dependency.subject;
        this.objectColumn = dependency.from;
        this.subjectColumn = dependency.to;
        this.isExistingLink = isDefined(dependency.from) && isDefined(dependency.to);
        this.objectColumns = dependency.object.columns ?? [];
        this.subjectColumns = dependency.subject.columns ?? [];
        this.type = dependency.type ? dependency.type : LANGUAGE.DEPENDENCY.SUBSET;
        this.isJoin = dependency.isJoin;
        this.isInclusion = dependency.isInclusion;
    }

    onObjectTableSelected(table: Table) {
        this.objectTable = table;
        this.objectColumns = table.columns ?? [];
        this.objectColumn = undefined;
        this.subjectColumns = this.subjectTable.columns ?? [];
    }

    onSubjectTableSelected(table: Table) {
        this.subjectTable = table;
        this.subjectColumns = table.columns ?? [];
        this.subjectColumn = undefined;
        this.objectColumns = this.objectTable.columns ?? [];
    }

    onObjectColumnSelected(column: Column) {
        this.objectColumn = column;
        this.subjectColumns = utilsService.filterCompatibleColumnsByType(column.type, this.subjectTable.columns) ?? [];
    }

    onSubjectColumnSelected(column: Column) {
        this.subjectColumn = column;
        this.objectColumns = utilsService.filterCompatibleColumnsByType(column.type, this.objectTable.columns) ?? [];
    }

    isOkButtonEnabled(): boolean {
        return !!(this.objectColumn && this.subjectColumn && (this.isJoin || this.isInclusion));
    }

    onOkPressed() {
        this.close();
        emit(CONSTANTS.APP.EVENT.COLUMNS_CONNECTED, {
            ...this.ends(),
            isJoin: this.isJoin,
            isInclusion: this.isInclusion,
            type: this.type,
        } satisfies TableDependency);
    }

    onDeletePressed() {
        this.close();
        emit(CONSTANTS.APP.EVENT.CONNECTION_REMOVED, this.ends());
    }

    onCancelPressed() {
        this.close();
    }

    private ends(): TableDependency {
        return { object: this.objectTable, subject: this.subjectTable, from: this.objectColumn, to: this.subjectColumn };
    }
}

/** Selects which relationship phrases apply between two language entities. */
export class DefineEntityDependencyDialog {
    relationships: any[];
    selections: any[] = [];
    /** Relationships from the file that have no phrase to show. They stay unless the connection is deleted. */
    private unrecognised: any[];
    isDeleteEnabled: boolean;
    isOkButtonDisabled = false;

    constructor(
        public object: Entity,
        public subject: Entity,
        private close: Close,
    ) {
        let existing = modelManager.findRelationshipsForConnection(object, subject);
        if (existing.length === 0) {
            // Entities can be dragged either way. An existing connection keeps the direction it was made in.
            existing = modelManager.findRelationshipsForConnection(subject, object);
            if (existing.length > 0) {
                [object, subject] = [subject, object];
                this.object = object;
                this.subject = subject;
            }
        }
        this.isDeleteEnabled = existing.length > 0;

        this.unrecognised = existing.flatMap((connection: any) =>
            (connection.selections ?? []).filter((selection: any) => selection.isUnrecognised),
        );

        this.relationships = relationshipService.initBlocks(object, subject).toJS();
        if (this.relationships.length === 0) {
            ports.notifyError(t('UI_DEFINE_ENTITY_DEPENDENCY_VARIATIONS_WARNING_MESSAGE'), 'warning');
            this.isOkButtonDisabled = true;
        }

        for (const relationship of this.relationships) {
            for (const connection of existing) {
                for (const selection of connection.selections ?? []) {
                    if (relationship.text === selection.text) {
                        relationship.selected = true;
                        relationship.loaded = selection.loaded;
                        this.selections.push(relationship);
                    }
                }
            }
        }
    }

    isSelected(element: any): boolean {
        return this.selections.some((other) => equals(element.text, other.text) && equals(element.id, other.id));
    }

    onElementSelected(element: any) {
        if (element.selected) {
            element.selected = false;
            _.remove(this.selections, (other: any) => element.text === other.text && element.id === other.id);
        } else {
            element.selected = true;
            this.selections.push(element);
        }
    }

    onOkPressed() {
        const selections = this.selections.map(({ text, a05, type, swap, prepositions, loaded }) => ({
            text,
            a05,
            type,
            swap,
            prepositions,
            ...(loaded && { loaded }),
        }));
        emit(CONSTANTS.APP.EVENT.CONNECTION_UPDATED, {
            object: this.object,
            subject: this.subject,
            selections: [...selections, ...this.unrecognised],
        });
        this.close();
    }

    onDeletePressed() {
        emit(CONSTANTS.APP.EVENT.CONNECTION_REMOVED, { object: this.object, subject: this.subject });
        this.close();
    }

    onCancelPressed() {
        this.close();
    }
}
