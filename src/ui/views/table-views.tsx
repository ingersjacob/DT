import { useState } from 'react';
import { CONSTANTS } from '../../core/data/constants';
import { t } from '../../core/i18n';
import * as _ from '../../core/lib/collections';
import type { Column } from '../../core/model/column';
import type {
    AddColumnsDialog,
    AddTablesDialog,
    DefineColumnDialog,
    DefineColumnInformationDialog,
} from '../../dialogs/table-dialogs';
import { Button, Check, Dropdown, Field, NumberInput, RadioGroup, SelectList, TextInput } from '../controls';
import { DialogButtons, DialogTitle } from '../dialog-frame';

const MAX_NAME_LENGTH = 254;
/** 0 to 255. */
const LENGTH_PATTERN = /^([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])$/;
const PICKER = 'btn btn-outline-secondary';

export const AddTablesView = ({ dialog }: { dialog: AddTablesDialog }) => (
    <>
        <DialogTitle>{t('UI_ADD_TABLES_TITLE')}</DialogTitle>
        <Field label={t('UI_ADD_TABLES_CREATOR_LABEL')}>
            <TextInput
                aria-label={t('UI_ADD_TABLES_CREATOR_LABEL')}
                placeholder={t('UI_ADD_TABLES_CREATOR_PLACEHOLDER')}
                maxLength={MAX_NAME_LENGTH}
                value={dialog.selected?.creator}
                onChange={(creator) => dialog.setFields({ creator })}
            />
        </Field>
        <Field label={t('UI_ADD_TABLES_TABLE_NAME_LABEL')}>
            <div className="d-flex gap-2">
                <TextInput
                    aria-label={t('UI_ADD_TABLES_TABLE_NAME_LABEL')}
                    placeholder={t('UI_ADD_TABLES_TABLE_NAME_PLACEHOLDER')}
                    maxLength={MAX_NAME_LENGTH}
                    invalid={dialog.hasError}
                    value={dialog.selected?.name}
                    onChange={(name) => dialog.setFields({ name })}
                />
                <Button disabled={dialog.isAddDisabled()} onClick={() => dialog.onAddTablePressed()}>
                    {t('COMMON_ADD_BUTTON')}
                </Button>
            </div>
            {dialog.hasError && <div className="text-danger small">{t('UI_ADD_TABLES_TABLE_NAME_ERROR_MESSAGE')}</div>}
        </Field>
        <Field label={t('UI_ADD_TABLES_TABLES_DEFINED_LABEL')}>
            <div className="scroll-list scroll-list-tall">
                <SelectList
                    elements={dialog.tables}
                    presentation={(table) => dialog.presentation(table)}
                    isActive={(table) => table === dialog.selected}
                    onSelect={(table) => dialog.selectTable(table)}
                    onRemove={(table) => dialog.removeTable(table)}
                />
            </div>
        </Field>
        <DialogButtons>
            <Button kind="primary" disabled={dialog.hasError} onClick={() => dialog.confirm()}>
                {t('COMMON_CONFIRM_BUTTON')}
            </Button>
            <Button onClick={() => dialog.cancel()}>{t('COMMON_CANCEL_BUTTON')}</Button>
        </DialogButtons>
    </>
);

export const AddColumnsView = ({ dialog }: { dialog: AddColumnsDialog }) => (
    <>
        <DialogTitle>{t('UI_ADD_COLUMNS_TITLE')}</DialogTitle>
        <Field label={t('UI_ADD_COLUMNS_CREATOR_LABEL')}>
            <Dropdown
                className={PICKER}
                aria-label={t('UI_ADD_COLUMNS_CREATOR_LABEL')}
                label={dialog.creator}
                items={dialog.creators.map((creator) => ({
                    label: creator || '-',
                    onSelect: () => dialog.selectCreator(creator),
                }))}
            />
        </Field>
        <Field label={t('UI_ADD_COLUMNS_TABLE_NAME_LABEL')}>
            <Dropdown
                className={PICKER}
                aria-label={t('UI_ADD_COLUMNS_TABLE_NAME_LABEL')}
                label={dialog.table.name}
                items={dialog.tables.map((table) => ({ label: table.name, onSelect: () => dialog.selectTable(table) }))}
            />
        </Field>
        <Field label={t('UI_ADD_COLUMNS_COLUMNS_LABEL')}>
            <div className="d-flex gap-2">
                <TextInput
                    aria-label={t('UI_ADD_COLUMNS_COLUMNS_LABEL')}
                    maxLength={MAX_NAME_LENGTH}
                    value={dialog.columnName}
                    onChange={(name) => (dialog.columnName = name)}
                />
                <Button disabled={dialog.isAddDisabled()} onClick={() => dialog.addColumn()}>
                    {t('COMMON_ADD_BUTTON')}
                </Button>
            </div>
        </Field>
        <Field label={t('UI_ADD_COLUMNS_COLUMNS_DEFINED_LABEL')}>
            <div className="scroll-list scroll-list-tall">
                <p className="form-text mt-0">{t('UI_ADD_COLUMNS_HELP_MESSAGE')}</p>
                <SelectList<Column>
                    elements={dialog.table.columns}
                    presentation={(column) => column.name}
                    selectable={false}
                    onDoubleClick={(column) => dialog.openDefineColumn(column)}
                    onRemove={(column) => _.remove(dialog.table.columns, (other) => other === column)}
                />
            </div>
        </Field>
        <DialogButtons>
            <Button kind="primary" onClick={() => dialog.confirm()}>
                {t('COMMON_CONFIRM_BUTTON')}
            </Button>
            <Button onClick={() => dialog.cancel()}>{t('COMMON_CANCEL_BUTTON')}</Button>
        </DialogButtons>
    </>
);

export function DefineColumnView({ dialog }: { dialog: DefineColumnDialog }) {
    const [lengthValid, setLengthValid] = useState(true);
    const [decimalsValid, setDecimalsValid] = useState(true);
    return (
        <>
            <DialogTitle>{t('UI_DEFINE_COLUMN_TITLE')}</DialogTitle>
            <Field label={t('UI_DEFINE_COLUMN_CREATOR_LABEL')}>
                <input className="form-control" disabled value={dialog.creator ?? ''} />
            </Field>
            <Field label={t('UI_DEFINE_COLUMN_TABLE_LABEL')}>
                <input className="form-control" disabled value={dialog.table} />
            </Field>
            <Field label={t('UI_DEFINE_COLUMN_COLUMN_LABEL')}>
                <input className="form-control" disabled value={dialog.column.name} />
            </Field>
            <Field label={t('UI_DEFINE_COLUMN_DATA_TYPE_LABEL')}>
                <Dropdown
                    className={PICKER}
                    aria-label={t('UI_DEFINE_COLUMN_DATA_TYPE_LABEL')}
                    label={dialog.model.type}
                    items={dialog.types.map((type) => ({ label: type, onSelect: () => dialog.selectType(type) }))}
                />
            </Field>
            <Field label={t('UI_DEFINE_COLUMN_DATA_LENGTH_LABEL')}>
                <NumberInput
                    aria-label={t('UI_DEFINE_COLUMN_DATA_LENGTH_LABEL')}
                    pattern={LENGTH_PATTERN}
                    value={dialog.model.length}
                    onChange={(length) => (dialog.model.length = length)}
                    onValidChange={setLengthValid}
                />
            </Field>
            <Field label={t('UI_DEFINE_COLUMN_NUMBER_OF_DECIMALS_LABEL')}>
                <NumberInput
                    aria-label={t('UI_DEFINE_COLUMN_NUMBER_OF_DECIMALS_LABEL')}
                    disabled={dialog.numberOfDecimalsDisabled}
                    value={dialog.model.numberOfDecimals}
                    onChange={(decimals) => (dialog.model.numberOfDecimals = decimals)}
                    onValidChange={setDecimalsValid}
                />
            </Field>
            <DialogButtons>
                <Button kind="primary" disabled={!lengthValid || !decimalsValid} onClick={() => dialog.confirm()}>
                    {t('COMMON_CONFIRM_BUTTON')}
                </Button>
                <Button onClick={() => dialog.cancel()}>{t('COMMON_CANCEL_BUTTON')}</Button>
            </DialogButtons>
        </>
    );
}

export function DefineColumnInformationView({ dialog }: { dialog: DefineColumnInformationDialog }) {
    const { column } = dialog;
    const caseDisabled = !dialog.convertCaseToModel || dialog.convertDisabled;
    return (
        <>
            <DialogTitle>{t('UI_DEFINE_COLUMN_INF_TITLE')}</DialogTitle>
            <TextInput
                aria-label={t('UI_DEFINE_COLUMN_INF_TITLE')}
                placeholder={t('UI_DEFINE_COLUMN_INF_TABLE_NAME_PLACEHOLDER')}
                value={column.name}
                onChange={(name) => (column.name = name)}
            />
            <div className="mt-3">
                <Check
                    type="checkbox"
                    label={t('UI_DEFINE_COLUMN_INF_KEY_LABEL')}
                    checked={!!column.isKey}
                    onChange={(isKey) => (column.isKey = isKey)}
                />
                <Check
                    type="checkbox"
                    label={t('UI_DEFINE_COLUMN_INF_CONVERT_CASE_LABEL')}
                    checked={dialog.convertCaseToModel}
                    disabled={dialog.convertDisabled}
                    onChange={(convert) => {
                        dialog.convertCaseToModel = convert;
                        dialog.onConvertCaseToChanged();
                    }}
                />
                <div className="ms-4">
                    <RadioGroup
                        value={column.caseConversion}
                        onChange={(conversion) => (column.caseConversion = conversion)}
                        options={[
                            {
                                value: CONSTANTS.DB.CONVERT_TO_UPPER,
                                label: t('UI_DEFINE_COLUMN_INF_UPPER_LABEL'),
                                disabled: caseDisabled,
                            },
                            {
                                value: CONSTANTS.DB.CONVERT_TO_INITIAL_UPPER,
                                label: t('UI_DEFINE_COLUMN_INF_UPPER_INITIAL_LABEL'),
                                disabled: caseDisabled,
                            },
                            {
                                value: CONSTANTS.DB.CONVERT_TO_LOWER,
                                label: t('UI_DEFINE_COLUMN_INF_LOWER_LABEL'),
                                disabled: caseDisabled,
                            },
                        ]}
                    />
                </div>
                <Check
                    type="checkbox"
                    label={t('UI_DEFINE_COLUMN_INF_EXCLUDED_LABEL')}
                    checked={!!column.excluded}
                    onChange={(excluded) => dialog.onExcludedChosen(excluded)}
                />
            </div>
            <DialogButtons>
                <Button kind="primary" onClick={() => dialog.onOkPressed()}>
                    {t('COMMON_OK_BUTTON')}
                </Button>
                <Button onClick={() => dialog.onCancelPressed()}>{t('COMMON_CANCEL_BUTTON')}</Button>
            </DialogButtons>
        </>
    );
}
