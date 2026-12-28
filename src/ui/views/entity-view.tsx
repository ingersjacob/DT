import { useState } from 'react';
import { t, type TextKey } from '../../core/i18n';
import { run } from '../../core/runtime';
import type { EntityDialog, EntityTab } from '../../dialogs/entity-dialog';
import { Button, TextArea, TextInput } from '../controls';
import { DoneIcon } from '../icons';
import { ClassTab } from './entity-class-view';
import { Step } from './entity-step';
import { SyntaxTab } from './entity-syntax-view';
import { TermTab } from './entity-terms-view';

const STEPS: { tab: EntityTab; label: TextKey; short: TextKey }[] = [
    { tab: 'summary', label: 'UI_ADD_ENTITY_SUMMARY_LABEL', short: 'ENTITY_SUMMARY_SHORT' },
    { tab: 'name', label: 'UI_ADD_ENTITY_NAME_LABEL', short: 'ENTITY_NAME_SHORT' },
    { tab: 'class', label: 'UI_ADD_ENTITY_CLASS_LABEL', short: 'ENTITY_CLASS_SHORT' },
    { tab: 'term', label: 'UI_ADD_ENTITY_TERM_LABEL', short: 'ENTITY_TERM_SHORT' },
    { tab: 'syntax', label: 'UI_ADD_ENTITY_SYNTAX_LABEL', short: 'ENTITY_SYNTAX_SHORT' },
    { tab: 'sql', label: 'UI_ADD_ENTITY_SQL_LABEL', short: 'ENTITY_SQL_SHORT' },
];

/** What is filled in for a step, or an empty text. */
function describe(dialog: EntityDialog, tab: EntityTab): string {
    const { entity } = dialog;
    switch (tab) {
        case 'name':
            return entity.name ?? '';
        case 'class': {
            const classes = entity.classifications.map((classification: any) => dialog.classificationParentName(classification));
            const parts =
                entity.constituents.length > 0
                    ? [`${t('DIRECTIVE_ENTITY_SUMMARY_CONSISTS_OF_LABEL')} ${entity.constituents.join(', ')}`]
                    : [];
            return [...classes, ...parts].join(', ');
        }
        case 'term':
            return entity.terms.map((term: any) => term.name).join(', ');
        case 'syntax':
            return entity.getSyntaxDescription() ?? '';
        case 'sql':
            return entity.sql ?? '';
        default:
            return '';
    }
}

function goTo(dialog: EntityDialog, tab: EntityTab) {
    dialog.selectTab(tab);
    const { classTab, entity } = dialog;
    const hasClass = entity.classifications.length > 0 || entity.constituents.length > 0;
    // The first time there is only one thing to do, so the classes are shown at once.
    if (
        dialog.selected === 'class' &&
        !hasClass &&
        !classTab.isComposite() &&
        !classTab.isClassificationControlTabActive('any')
    ) {
        classTab.onAddClassification();
        classTab.treedataExpanded = [classTab.treedata[0]];
    }
}

/** The step before (-1) or after (1) the current one that can be opened. */
function findStep(dialog: EntityDialog, direction: 1 | -1): EntityTab | undefined {
    const steps: EntityTab[] = STEPS.map(({ tab }) => tab).filter((tab) => tab !== 'summary');
    const ordered = direction === 1 ? steps : steps.toReversed();
    return ordered.slice(ordered.indexOf(dialog.selected) + 1).find((tab) => !dialog.isTabDisabled(tab));
}

export function EntityView({ dialog }: { dialog: EntityDialog }) {
    // An existing entity opens with the summary.
    const [isNew] = useState(() => dialog.selected === 'name');
    const { entity, selected } = dialog;
    const isVerb = entity.terms.length > 0 && entity.isVerb();
    const previous = selected === 'summary' ? undefined : findStep(dialog, -1);
    const next = selected === 'summary' ? undefined : findStep(dialog, 1);

    return (
        <>
            <h2 className="h4 entity-title mb-0">{entity.name || t('ENTITY_NEW_TITLE')}</h2>
            <div className="entity-steps">
                <div className="step-list" role="tablist" aria-label={t('ENTITY_STEPS_LABEL')} aria-orientation="vertical">
                    {STEPS.map(({ tab, label, short }, index) => (
                        <StepButton
                            key={tab}
                            label={t(label)}
                            short={t(short)}
                            number={index || undefined}
                            isDone={describe(dialog, tab) !== ''}
                            isActive={selected === tab}
                            disabled={dialog.isTabDisabled(tab)}
                            hint={tab === 'syntax' && dialog.isTabDisabled(tab) ? t('ENTITY_SYNTAX_LOCKED') : undefined}
                            onSelect={() => goTo(dialog, tab)}
                        />
                    ))}
                </div>
                <div className="step-content">
                    {selected === 'summary' && <Summary dialog={dialog} />}
                    {/* The other steps stay in place while hidden, so what was typed is still there when you come back. */}
                    <div hidden={selected !== 'name'}>
                        <Step question="ENTITY_NAME_QUESTION" text="ENTITY_NAME_TEXT">
                            <NameFields dialog={dialog} />
                        </Step>
                    </div>
                    <div hidden={selected !== 'class'}>
                        <Step question="ENTITY_CLASS_QUESTION" text="ENTITY_CLASS_TEXT" example={t('ENTITY_CLASS_EXAMPLE')}>
                            <ClassTab tab={dialog.classTab} />
                        </Step>
                    </div>
                    <div hidden={selected !== 'term'}>
                        <Step question="ENTITY_TERM_QUESTION" text="ENTITY_TERM_TEXT" example={t('ENTITY_TERM_EXAMPLE')}>
                            <TermTab tab={dialog.termTab} />
                        </Step>
                    </div>
                    {dialog.syntaxTab && (
                        <Step
                            question="ENTITY_SYNTAX_QUESTION"
                            text={isVerb ? 'ENTITY_SYNTAX_VERB_TEXT' : 'ENTITY_SYNTAX_TEXT'}
                            example={isVerb ? t('ENTITY_SYNTAX_VERB_EXAMPLE') : undefined}
                        >
                            <SyntaxTab tab={dialog.syntaxTab} />
                        </Step>
                    )}
                    <div hidden={selected !== 'sql'}>
                        <Step
                            question="ENTITY_SQL_QUESTION"
                            text="ENTITY_SQL_TEXT"
                            example="SELECT X1.CITY FROM SHOP.CUSTOMERS X1"
                        >
                            <SqlFields dialog={dialog} />
                        </Step>
                    </div>
                </div>
            </div>
            <div className="d-flex gap-2 mt-3">
                <span className="me-auto">
                    <Button onClick={() => dialog.onRemovePressed()}>
                        {t(isNew ? 'ENTITY_DISCARD_BUTTON' : 'COMMON_DELETE_BUTTON')}
                    </Button>
                </span>
                {previous && <Button onClick={() => goTo(dialog, previous)}>{t('ENTITY_BACK_BUTTON')}</Button>}
                {next && <Button onClick={() => goTo(dialog, next)}>{t('ENTITY_NEXT_BUTTON')}</Button>}
                <Button kind="primary" disabled={dialog.hasNoName()} onClick={() => dialog.onOkPressed()}>
                    {t('COMMON_OK_BUTTON')}
                </Button>
            </div>
        </>
    );
}

interface StepButtonProps {
    label: string;
    short: string;
    number?: number;
    isDone: boolean;
    isActive: boolean;
    disabled: boolean;
    hint?: string;
    onSelect: () => void;
}

const StepButton = ({ label, short, number, isDone, isActive, disabled, hint, onSelect }: StepButtonProps) => (
    <button
        type="button"
        role="tab"
        aria-label={label}
        aria-selected={isActive}
        disabled={disabled}
        title={hint}
        onClick={() => run(onSelect)}
    >
        <span className={`step-mark ${isDone ? 'step-done' : ''}`} aria-hidden="true">
            {isDone ? <DoneIcon /> : (number ?? '≡')}
        </span>
        <span>
            <strong>{label}</strong>
            <small>{short}</small>
        </span>
    </button>
);

const Summary = ({ dialog }: { dialog: EntityDialog }) => (
    <Step question="ENTITY_SUMMARY_QUESTION">
        {STEPS.filter(({ tab }) => tab !== 'summary').map(({ tab, label }) => (
            <div key={tab} className="summary-row">
                <strong>{t(label)}</strong>
                <span>{describe(dialog, tab) || <em className="text-secondary">{t('ENTITY_NOTHING_YET')}</em>}</span>
                <button
                    type="button"
                    className="btn btn-outline-dark"
                    aria-label={t('ENTITY_EDIT_BUTTON', { step: t(label) })}
                    disabled={dialog.isTabDisabled(tab)}
                    onClick={() => run(() => goTo(dialog, tab))}
                >
                    {t('ENTITY_EDIT')}
                </button>
            </div>
        ))}
    </Step>
);

const NameFields = ({ dialog: { nameTab } }: { dialog: EntityDialog }) => (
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

function SqlFields({ dialog }: { dialog: EntityDialog }) {
    const { entity } = dialog;
    const [checkedSql, setCheckedSql] = useState(entity.sql);
    const isChanged = (entity.sql ?? '') !== (checkedSql ?? '');
    return (
        <>
            <TextArea aria-label={t('DIRECTIVE_ENTITY_SQL_TITLE')} value={entity.sql} onChange={(sql) => (entity.sql = sql)} />
            <div className="d-flex gap-3 align-items-center mt-2">
                <Button
                    disabled={entity.sql == null}
                    onClick={() => {
                        dialog.onSaveSql();
                        setCheckedSql(entity.sql);
                    }}
                >
                    {t('ENTITY_SQL_BUTTON')}
                </Button>
                {isChanged && <span className="text-danger small">{t('ENTITY_SQL_UNSAVED')}</span>}
            </div>
        </>
    );
}
