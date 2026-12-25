import { CONSTANTS } from '../core/data/constants';
import { emit } from '../core/events';
import { t } from '../core/i18n';
import { isDefined } from '../core/lib/objects';
import { ports } from '../core/ports';
import { modelManager } from '../core/services/model-manager';
import { utilsService } from '../core/services/utils';
import { readCreateTables } from '../core/sql/create-table-reader';
import type { Close } from './dialogs';

/** Creates the database model from CREATE TABLE statements. */
export class NewProjectDialog {
    sql =
        'CREATE TABLE A(aColOne varchar(255), aColTwo int);' +
        'CREATE TABLE B(bColOne varchar(255), bColTwo int);' +
        'CREATE TABLE C(cColOne varchar(255), cColTwo int);';

    constructor(private close: Close) {}

    /** Closes when the SQL could be read. Otherwise shows what is wrong and stays open. */
    onOkPressed() {
        let result: ReturnType<typeof readCreateTables>;
        try {
            result = readCreateTables(this.sql);
        } catch (error) {
            ports.notifyError((error as Error).message, t('NEW_PROJECT_FAILED_TITLE'));
            return;
        }

        this.close();
        emit(CONSTANTS.APP.EVENT.DB_MODEL_INITIALIZED, result.tables);
        if (result.hasForeignKeys) {
            ports.notifyWarning(t('NEW_PROJECT_FOREIGN_KEYS'));
        }
    }

    onCancelPressed() {
        this.close();
    }
}

export class OpenFileDialog {
    constructor(private close: Close) {}

    async readFile(file: File) {
        const content = await file.text();
        this.close();
        emit(CONSTANTS.APP.EVENT.FILE_READ, file.name, content);
    }

    cancel() {
        this.close();
    }
}

export class SaveAsDialog {
    filename: string = isDefined(modelManager.getFileName()) ? modelManager.getFileName() : CONSTANTS.APP.DEFAULT_FILE_NAME;

    constructor(private close: Close) {}

    onSavePressed() {
        const previous = modelManager.getFileName();
        modelManager.setFileName(this.filename);
        if (utilsService.saveToFile(this.filename) === false) {
            modelManager.setFileName(previous);
            return;
        }
        this.close();
    }

    onCancelPressed() {
        this.close();
    }
}
