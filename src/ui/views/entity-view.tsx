import { t, type TextKey } from '../../core/i18n';
import * as _ from '../../core/lib/collections';
import type { EntityDialog, EntityTab } from '../../dialogs/entity-dialog';
import { Button, TextArea, TextInput } from '../controls';
import { DialogButtons } from '../dialog-frame';
import { Tabs } from '../tabs';
import { ClassTab } from './entity-class-view';
import { SyntaxTab } from './entity-syntax-view';
import { TermTab } from './entity-terms-view';

const TABS: { tab: EntityTab; label: TextKey }[] = [
    { tab: 'summary', label: 'UI_ADD_ENTITY_SUMMARY_LABEL' },
    { tab: 'name', label: 'UI_ADD_ENTITY_NAME_LABEL' },
    { tab: 'class', label: 'UI_ADD_ENTITY_CLASS_LABEL' },
    { tab: 'term', label: 'UI_ADD_ENTITY_TERM_LABEL' },
    { tab: 'syntax', label: 'UI_ADD_ENTITY_SYNTAX_LABEL' },
    { tab: 'sql', label: 'UI_ADD_ENTITY_SQL_LABEL' },
];

export const EntityView = ({ dialog }: { dialog: EntityDialog }) => (
    <>
        <h2 className="h5 entity-title">{dialog.entity.name}</h2>
        <Tabs
            tabs={TABS.map(({ tab, label }) => ({
                label: t(label),
                isActive: dialog.selected === tab,
                disabled: dialog.isTabDisabled(tab),
                onSelect: () => dialog.selectTab(tab),
            }))}
        />
        <div className="py-3">
            {dialog.selected === 'summary' && <SummaryTab dialog={dialog} />}
            {/* The other tabs stay in place while hidden, so what was typed is still there when you come back. */}
            <div hidden={dialog.selected !== 'name'}>
                <NameTab dialog={dialog} />
            </div>
            <div hidden={dialog.selected !== 'class'}>
                <ClassTab tab={dialog.classTab} />
            </div>
            <div hidden={dialog.selected !== 'term'}>
                <TermTab tab={dialog.termTab} />
            </div>
            {dialog.syntaxTab && <SyntaxTab tab={dialog.syntaxTab} />}
            <div hidden={dialog.selected !== 'sql'}>
                <SqlTab dialog={dialog} />
            </div>
        </div>
        <DialogButtons>
            <Button kind="primary" disabled={dialog.hasNoName()} onClick={() => dialog.onOkPressed()}>
                {t('COMMON_OK_BUTTON')}
            </Button>
            <Button kind="danger" onClick={() => dialog.onRemovePressed()}>
                {t('COMMON_DELETE_BUTTON')}
            </Button>
        </DialogButtons>
    </>
);

const SummaryRow = ({ label, children }: { label: TextKey; children: React.ReactNode }) => (
    <div className="row mb-3">
        <div className="col-sm-4 lead">{t(label)}</div>
        <div className="col-sm-8 text-break">{children}</div>
    </div>
);

function SummaryTab({ dialog }: { dialog: EntityDialog }) {
    const { entity } = dialog;
    return (
        <>
            <SummaryRow label="DIRECTIVE_ENTITY_SUMMARY_DEFINED_CLASSIFICATION_LABEL">
                <div className="scroll-list">
                    <ul className="list-group">
                        {_.map(entity.classifications, (classification, index) => (
                            <li key={index} className="list-group-item">
                                {dialog.classificationParentName(classification)}
                            </li>
                        ))}
                        {entity.constituents.length > 0 && (
                            <li className="list-unstyled m-2">{t('DIRECTIVE_ENTITY_SUMMARY_CONSISTS_OF_LABEL')}</li>
                        )}
                        {_.map(entity.constituents, (constituent) => (
                            <li key={constituent} className="list-group-item">
                                {constituent}
                            </li>
                        ))}
                    </ul>
                </div>
            </SummaryRow>
            <SummaryRow label="DIRECTIVE_ENTITY_SUMMARY_DEFINED_TERMS_LABEL">
                <div className="scroll-list">
                    <ul className="list-group">
                        {_.map(entity.terms, (term, index) => (
                            <li key={index} className="list-group-item">
                                {term.name}
                            </li>
                        ))}
                    </ul>
                </div>
            </SummaryRow>
            <SummaryRow label="DIRECTIVE_ENTITY_SUMMARY_DEFINED_SYNTAX_LABEL">{entity.getSyntaxDescription()}</SummaryRow>
            <SummaryRow label="DIRECTIVE_ENTITY_SUMMARY_DEFINED_SQL_LABEL">{entity.sql}</SummaryRow>
        </>
    );
}

const NameTab = ({ dialog: { nameTab } }: { dialog: EntityDialog }) => (
    <>
        <label className="form-label" htmlFor="entity-name">
            {t('DIRECTIVE_ENTITY_NAME_NAME_LABEL')}
        </label>
        <TextInput
            id="entity-name"
            placeholder={t('DIRECTIVE_ENTITY_NAME_NAME_PLACEHOLDER')}
            maxLength={25}
            value={nameTab.name}
            onChange={(name) => {
                nameTab.name = name;
                nameTab.onNameChanged();
            }}
        />
        {nameTab.isNameExists && (
            <div className="alert alert-danger mt-3" role="alert">
                {t('DIRECTIVE_ENTITY_NAME_EXIST_MESSAGE')}
            </div>
        )}
    </>
);

const SqlTab = ({ dialog }: { dialog: EntityDialog }) => (
    <>
        <h3 className="h5">{t('DIRECTIVE_ENTITY_SQL_TITLE')}</h3>
        <TextArea aria-label="SQL" value={dialog.entity.sql} onChange={(sql) => (dialog.entity.sql = sql)} />
        <div className="mt-2">
            <Button disabled={dialog.entity.sql == null} onClick={() => dialog.onSaveSql()}>
                {t('COMMON_SAVE_BUTTON')}
            </Button>
        </div>
    </>
);
