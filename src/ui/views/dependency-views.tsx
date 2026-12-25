import { LANGUAGE } from '../../core/data/language';
import { t } from '../../core/i18n';
import type { Column } from '../../core/model/column';
import type { DefineDependencyDialog, DefineEntityDependencyDialog } from '../../dialogs/dependency-dialogs';
import { Button, Check, Dropdown, RadioGroup, SelectList } from '../controls';
import { DialogButtons, DialogTitle } from '../dialog-frame';

interface EndProps {
    column?: Column;
    columns: Column[];
    table: string;
    disabled: boolean;
    onSelect: (column: Column) => void;
}

/** One end of the connection: a column to choose, and the table it is in. */
const ConnectionEnd = ({ column, columns, table, disabled, onSelect }: EndProps) => (
    <div className="connection-end">
        <span>{t('UI_DEFINE_DEPENDENCY_COLUMN_LABEL')}</span>
        <Dropdown
            className="btn btn-outline-secondary"
            label={column ? column.name : t('UI_DEFINE_DEPENDENCY_SELECT_COLUMN_LABEL')}
            disabled={disabled}
            items={columns.map((item) => ({ label: `${item.name} (${item.type})`, onSelect: () => onSelect(item) }))}
        />
        <span>{t('UI_DEFINE_DEPENDENCY_IN_TABLE_LABEL')}</span>
        <strong>{table}</strong>
    </div>
);

export const DefineDependencyView = ({ dialog }: { dialog: DefineDependencyDialog }) => (
    <>
        <Check
            type="checkbox"
            label={t('UI_DEFINE_DEPENDENCY_INCLUSION_LABEL')}
            checked={!!dialog.isInclusion}
            onChange={(isInclusion) => (dialog.isInclusion = isInclusion)}
        />
        <ConnectionEnd
            column={dialog.objectColumn}
            columns={dialog.objectColumns}
            table={dialog.objectTable.name}
            disabled={dialog.isExistingLink}
            onSelect={(column) => dialog.onObjectColumnSelected(column)}
        />
        <div className="boxed-is-a">
            <RadioGroup
                value={dialog.type}
                onChange={(type) => (dialog.type = type)}
                options={[
                    { value: LANGUAGE.DEPENDENCY.SUBSET, label: t('UI_DEFINE_DEPENDENCY_SUBSET_LABEL') },
                    { value: LANGUAGE.DEPENDENCY.SUPERSET, label: t('UI_DEFINE_DEPENDENCY_SUPERSET_LABEL') },
                ]}
            />
        </div>
        <ConnectionEnd
            column={dialog.subjectColumn}
            columns={dialog.subjectColumns}
            table={dialog.subjectTable.name}
            disabled={dialog.isExistingLink}
            onSelect={(column) => dialog.onSubjectColumnSelected(column)}
        />
        <Check
            type="checkbox"
            label={t('UI_DEFINE_DEPENDENCY_JOIN_LABEL')}
            checked={!!dialog.isJoin}
            onChange={(isJoin) => (dialog.isJoin = isJoin)}
        />
        <DialogButtons>
            <Button kind="primary" disabled={!dialog.isOkButtonEnabled()} onClick={() => dialog.onOkPressed()}>
                {t('COMMON_OK_BUTTON')}
            </Button>
            <Button kind="danger" disabled={!dialog.isExistingLink} onClick={() => dialog.onDeletePressed()}>
                {t('COMMON_DELETE_BUTTON')}
            </Button>
            <Button onClick={() => dialog.onCancelPressed()}>{t('COMMON_CANCEL_BUTTON')}</Button>
        </DialogButtons>
    </>
);

export const DefineEntityDependencyView = ({ dialog }: { dialog: DefineEntityDependencyDialog }) => (
    <>
        <DialogTitle>{t('UI_DEFINE_ENTITY_DEPENDENCY_TITLE')}</DialogTitle>
        <div className="scroll-list">
            <SelectList
                elements={dialog.relationships}
                presentation={(element) => element.text}
                isActive={(element) => dialog.isSelected(element)}
                onSelect={(element) => dialog.onElementSelected(element)}
            />
        </div>
        <DialogButtons>
            <Button kind="primary" disabled={dialog.isOkButtonDisabled} onClick={() => dialog.onOkPressed()}>
                {t('COMMON_OK_BUTTON')}
            </Button>
            <Button kind="danger" disabled={!dialog.isDeleteEnabled} onClick={() => dialog.onDeletePressed()}>
                {t('COMMON_DELETE_BUTTON')}
            </Button>
            <Button onClick={() => dialog.onCancelPressed()}>{t('COMMON_CANCEL_BUTTON')}</Button>
        </DialogButtons>
    </>
);
