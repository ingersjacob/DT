import { t } from '../../core/i18n';
import { guard } from '../../core/runtime';
import type { NewProjectDialog, OpenFileDialog, SaveAsDialog } from '../../dialogs/project-dialogs';
import { Button, TextArea, TextInput } from '../controls';
import { DialogButtons, DialogTitle } from '../dialog-frame';

interface ConfirmDialog {
    title: string;
    message: string;
    ok: () => void;
    cancel: () => void;
}

export const ConfirmView = ({ dialog }: { dialog: ConfirmDialog }) => (
    <>
        <DialogTitle>{dialog.title}</DialogTitle>
        <p>{dialog.message}</p>
        <DialogButtons>
            <Button kind="primary" onClick={dialog.ok}>
                {t('COMMON_OK_BUTTON')}
            </Button>
            <Button onClick={dialog.cancel}>{t('COMMON_CANCEL_BUTTON')}</Button>
        </DialogButtons>
    </>
);

export const NewProjectView = ({ dialog }: { dialog: NewProjectDialog }) => (
    <>
        <DialogTitle>{t('UI_NEW_PROJECT_TITLE')}</DialogTitle>
        <p>{t('UI_NEW_PROJECT_TEXT')}</p>
        <TextArea aria-label="SQL" value={dialog.sql} onChange={(sql) => (dialog.sql = sql)} />
        <p className="mt-3 mb-0">{t('UI_CLOSES_PROJECT')}</p>
        <DialogButtons>
            <Button kind="primary" onClick={() => dialog.onOkPressed()}>
                {t('COMMON_OK_BUTTON')}
            </Button>
            <Button onClick={() => dialog.onCancelPressed()}>{t('COMMON_CANCEL_BUTTON')}</Button>
        </DialogButtons>
    </>
);

export const OpenFileView = ({ dialog }: { dialog: OpenFileDialog }) => (
    <>
        <DialogTitle>{t('UI_OPEN_FILE_TITLE')}</DialogTitle>
        <p>{t('UI_CLOSES_PROJECT')}</p>
        <DialogButtons>
            <label className="btn btn-primary">
                {t('UI_OPEN_FILE_BROWSE_LABEL')}
                <input
                    type="file"
                    className="visually-hidden"
                    onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) {
                            guard(() => dialog.readFile(file));
                        }
                    }}
                />
            </label>
            <Button onClick={() => dialog.cancel()}>{t('COMMON_CLOSE_BUTTON')}</Button>
        </DialogButtons>
    </>
);

export const SaveAsView = ({ dialog }: { dialog: SaveAsDialog }) => (
    <>
        <label className="form-label" htmlFor="filename">
            {t('UI_SAVE_AS_SELECT_LABEL')}
        </label>
        <TextInput
            id="filename"
            placeholder={t('UI_SAVE_AS_ENTER_PLACEHOLDER')}
            value={dialog.filename}
            onChange={(filename) => (dialog.filename = filename)}
        />
        <DialogButtons>
            <Button kind="primary" onClick={() => dialog.onSavePressed()}>
                {t('COMMON_SAVE_BUTTON')}
            </Button>
            <Button onClick={() => dialog.onCancelPressed()}>{t('COMMON_CANCEL_BUTTON')}</Button>
        </DialogButtons>
    </>
);
