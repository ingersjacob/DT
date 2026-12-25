import { CONSTANTS } from '../core/data/constants';
import { LANGUAGE } from '../core/data/language';
import { emit } from '../core/events';
import { t } from '../core/i18n';
import { isDefined, isUndefined } from '../core/lib/objects';
import { Entity } from '../core/model/entity';
import { ports } from '../core/ports';
import type { Watches } from '../core/runtime';
import { modelManager } from '../core/services/model-manager';
import { utilsService } from '../core/services/utils';
import { SQLToPrologConverter } from '../core/sql/sql-to-prolog-converter';
import type { Close } from './dialogs';
import { createEntityClass } from './entity-class';
import { createEntitySyntax } from './entity-syntax';
import { createEntityTerms } from './entity-terms';

export type EntityTab = 'summary' | 'name' | 'class' | 'term' | 'syntax' | 'sql';

/** Adds or edits a language entity. The tabs change the entity at once; OK updates the canvas. */
export class EntityDialog {
    entity: Entity;
    selected: EntityTab;

    nameTab: EntityName;
    classTab: ReturnType<typeof createEntityClass>;
    termTab: ReturnType<typeof createEntityTerms>;
    /** Created each time the tab is opened, so earlier selections are cleared. */
    syntaxTab: ReturnType<typeof createEntitySyntax> | null = null;

    constructor(
        private existing: Entity | undefined,
        private close: Close,
        watches: Watches,
    ) {
        this.entity = existing ?? new Entity();
        this.selected = existing ? 'summary' : 'name';
        if (!existing) {
            this.entity.type = LANGUAGE.WORD_TYPE.NOUN;
        }

        this.nameTab = new EntityName(this.entity);
        this.classTab = createEntityClass(this.entity, watches.child());
        this.termTab = createEntityTerms(this.entity, watches.child());

        let syntaxWatches = watches.child();
        watches.watch(
            () => this.selected === 'syntax',
            (isSelected) => {
                watches.remove(syntaxWatches);
                syntaxWatches = watches.child();
                this.syntaxTab = isSelected ? createEntitySyntax(this.entity, syntaxWatches) : null;
            },
        );
    }

    onOkPressed() {
        modelManager.setSelectedEntity(this.entity);
        emit(this.existing ? CONSTANTS.APP.EVENT.ENTITY_UPDATED : CONSTANTS.APP.EVENT.ENTITY_ADDED);
        this.close();
    }

    onRemovePressed() {
        modelManager.removeRelationshipsForEntity(this.entity);
        modelManager.setSelectedEntity(this.entity);
        modelManager.removeEntityFromGlobalTree(this.entity);
        emit(CONSTANTS.APP.EVENT.ENTITY_REMOVED);
        this.close();
    }

    hasNoName(): boolean {
        return !this.entity.name;
    }

    isTabDisabled(tab: EntityTab): boolean {
        switch (tab) {
            case 'name':
                return false;
            case 'syntax':
                return (
                    isUndefined(this.entity.name) ||
                    this.entity.terms.length === 0 ||
                    this.entity.terms[0].type === LANGUAGE.WORD_TYPE.PROPER_NAME
                );
            case 'sql':
                return this.hasNoName() || this.entity.isComposite();
            default:
                return this.hasNoName();
        }
    }

    selectTab(tab: EntityTab) {
        if (!this.isTabDisabled(tab)) {
            this.selected = tab;
        }
    }

    classificationParentName(classification: any): string {
        return utilsService.getNameFromClassification(classification.parent);
    }

    /** Converts the entity's SQL; the result is what gets saved in the file. */
    onSaveSql() {
        try {
            const converter = new SQLToPrologConverter(this.entity.sql);
            converter.process();
            if (!converter.finalProlog) {
                throw 'Nothing to save';
            }
            this.entity.dbcommand = converter.finalProlog;
            ports.notifySuccess(t('DIRECTIVE_ENTITY_SQL_SUCCESSFULLY_SAVED'), t('DIRECTIVE_ENTITY_SQL_SUCCESSFULLY_SAVED_TITLE'));
        } catch (error) {
            console.error(error);
            ports.notifyError(error, 'Saved');
        }
    }
}

export class EntityName {
    name: string;
    isNameExists = false;

    constructor(private entity: Entity) {
        this.name = entity.name;
    }

    onNameChanged() {
        this.isNameExists = isDefined(modelManager.findLanguageEntityByNameInExistingEntityAndBasicClasses(this.name));
        this.entity.name = this.isNameExists ? null : this.name;
    }
}
