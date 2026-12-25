import { CONSTANTS } from '../core/data/constants';
import { emit } from '../core/events';
import { isDefined } from '../core/lib/objects';
import { modelManager } from '../core/services/model-manager';
import { utilsService } from '../core/services/utils';
import { SQLLexer } from '../core/sql/sql-lexer';
import { SQLParser } from '../core/sql/sql-parser';
import type { Close } from './dialogs';

/** Creates the database model from CREATE TABLE statements. */
export class NewProjectDialog {
    sql =
        'CREATE TABLE A(aColOne varchar(255), aColTwo int);' +
        'CREATE TABLE B(bColOne varchar(255), bColTwo int);' +
        'CREATE TABLE C(cColOne varchar(255), cColTwo int);';

    constructor(private close: Close) {}

    onOkPressed() {
        const lexer = new SQLLexer(this.sql);
        lexer.process();
        const parser = new SQLParser(lexer.result);
        parser.process();

        this.close();
        emit(CONSTANTS.APP.EVENT.DB_MODEL_INITIALIZED, parser.result);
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
