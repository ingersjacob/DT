import { LANGUAGE } from '../../core/data/language';
import { t, type TextKey } from '../../core/i18n';
import * as _ from '../../core/lib/collections';
import type { EntityDialog } from '../../dialogs/entity-dialog';
import type { GrammarForm } from '../../dialogs/entity-terms';
import { Button, Check, Field, RadioGroup, SelectList, TextInput } from '../controls';

const WORD_TYPES: [string, TextKey][] = [
    [LANGUAGE.WORD_TYPE.NOUN, 'DIRECTIVE_ENTITY_TERMS_NOUN_LABEL'],
    [LANGUAGE.WORD_TYPE.VERB, 'DIRECTIVE_ENTITY_TERMS_VERB_LABEL'],
    [LANGUAGE.WORD_TYPE.ADJECTIVE, 'DIRECTIVE_ENTITY_TERMS_ADJECTIVE_LABEL'],
    [LANGUAGE.WORD_TYPE.PROPER_NAME, 'DIRECTIVE_ENTITY_TERMS_PROPER_NAME_LABEL'],
];

const COMPOUND_TYPES: [string, TextKey][] = [
    [LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN, 'DIRECTIVE_ENTITY_TERMS_ADJECTIVE_NOUN_LABEL'],
    [LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NOUN, 'DIRECTIVE_ENTITY_TERMS_NOUN_NOUN_LABEL'],
    [LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NAME, 'DIRECTIVE_ENTITY_TERMS_ADJECTIVE_NAME_LABEL'],
    [LANGUAGE.COMPOUND_TERM_TYPE.NAME_NOUN, 'DIRECTIVE_ENTITY_TERMS_NAME_NOUN_LABEL'],
    [LANGUAGE.COMPOUND_TERM_TYPE.NOUN_NAME, 'DIRECTIVE_ENTITY_TERMS_NOUN_NAME_LABEL'],
    [LANGUAGE.COMPOUND_TERM_TYPE.ADJECTIVE_NOUN_NOUN, 'DIRECTIVE_ENTITY_TERMS_ADJECTIVE_NOUN_NOUN_LABEL'],
    [LANGUAGE.COMPOUND_TERM_TYPE.SINGLE_NOUN, 'DIRECTIVE_ENTITY_TERMS_SINGLE_NOUN_LABEL'],
];

/** The words used for the entity, with their grammar. */
export const TermTab = ({ tab }: { tab: EntityDialog['termTab'] }) => (
    <>
        <Field label={t('DIRECTIVE_ENTITY_TERMS_TERM_LABEL')}>
            <div className="d-flex gap-2">
                <TextInput
                    aria-label={t('DIRECTIVE_ENTITY_TERMS_TERM_LABEL')}
                    placeholder={t('DIRECTIVE_ENTITY_TERMS_TERM_LABEL')}
                    value={tab.name}
                    onChange={(name) => (tab.name = name)}
                />
                <Button disabled={tab.isAddButtonDisabled()} onClick={tab.onAddTermPressed}>
                    {t('COMMON_ADD_BUTTON')}
                </Button>
            </div>
        </Field>
        <Field label={t('DIRECTIVE_ENTITY_TERMS_CATEGORY_LABEL')}>
            <RadioGroup
                value={tab.type}
                onChange={(type) => (tab.type = type)}
                options={WORD_TYPES.map(([value, label]) => ({
                    value,
                    label: t(label),
                    disabled: tab.isCategoryRadioDisabled(),
                }))}
            />
        </Field>
        {tab.compound.isTypeVisible && (
            <Field label={t('DIRECTIVE_ENTITY_TERMS_CATEGORY_LABEL')}>
                <RadioGroup
                    value={tab.compound.type}
                    onChange={(type) => {
                        tab.compound.type = type;
                        tab.onCompoundTermType(type);
                    }}
                    options={COMPOUND_TYPES.map(([value, label]) => ({
                        value,
                        label: t(label),
                        disabled: !!tab.isCompoundTermTypeDisabled(value),
                    }))}
                />
            </Field>
        )}

        {tab.compoundForms.map((form: GrammarForm | null, index: number) => form && <GrammarFields key={index} form={form} />)}
        {tab.termForm && <GrammarFields form={tab.termForm} />}

        {(tab.term || tab.compound.terms.length > 0) && (
            <Button kind="success" block disabled={!tab.isAddTermGrammarEnabled()} onClick={tab.onAddTermGrammarPressed}>
                {t('DIRECTIVE_ENTITY_TERMS_ADD_TERM_GRAMMAR_BUTTON')}
            </Button>
        )}

        {tab.isCurrentTermsShown() && (
            <>
                <h3 className="h5 mt-3">{t('DIRECTIVE_ENTITY_TERMS_DEFINED_TERMS_LABEL')}</h3>
                <div className="d-flex gap-2 align-items-start">
                    <div className="scroll-list flex-grow-1">
                        <SelectList<any>
                            elements={tab.entity.terms}
                            presentation={tab.termPresentation}
                            isActive={tab.termIsActive}
                            onSelect={tab.termSelect}
                            onRemove={(term) => _.remove(tab.entity.terms, (other) => other === term)}
                        />
                    </div>
                    <Button disabled={!tab.isPrimaryButtonEnabled()} onClick={tab.onPrimaryButtonPressed}>
                        {t('DIRECTIVE_ENTITY_TERMS_PRIMARY_BUTTON')}
                    </Button>
                </div>
            </>
        )}
    </>
);

const NOUN_FIELDS: [string, TextKey, TextKey][] = [
    ['singular', 'DIRECTIVE_NOUN_SINGULAR_LABEL', 'DIRECTIVE_NOUN_SINGULAR_PLACEHOLDER'],
    ['plural', 'DIRECTIVE_NOUN_PLURAL_LABEL', 'DIRECTIVE_NOUN_PLURAL_PLACEHOLDER'],
];

const VERB_FIELDS: [string, TextKey, TextKey][] = [
    ['todo', 'DIRECTIVE_VERB_TO_LABEL', 'DIRECTIVE_VERB_TO_PLACEHOLDER'],
    ['nowdoes', 'DIRECTIVE_VERB_NOW_LABEL', 'DIRECTIVE_VERB_NOW_PLACEHOLDER'],
    ['yesterdaydid', 'DIRECTIVE_VERB_YESTERDAY_LABEL', 'DIRECTIVE_VERB_YESTERDAY_PLACEHOLDER'],
    ['hasdone', 'DIRECTIVE_VERB_HAS_LABEL', 'DIRECTIVE_VERB_HAS_PLACEHOLDER'],
    ['isdoing', 'DIRECTIVE_VERB_IS_LABEL', 'DIRECTIVE_VERB_IS_PLACEHOLDER'],
];

const ADJECTIVE_FIELDS: [string, TextKey, TextKey][] = [
    ['positive', 'DIRECTIVE_ADJECTIVE_POSITIVE_LABEL', 'DIRECTIVE_ADJECTIVE_POSITIVE_PLACEHOLDER'],
    ['comparative', 'DIRECTIVE_ADJECTIVE_COMPARATIVE_LABEL', 'DIRECTIVE_ADJECTIVE_COMPARATIVE_PLACEHOLDER'],
    ['superlative', 'DIRECTIVE_ADJECTIVE_SUPERLATIVE_LABEL', 'DIRECTIVE_ADJECTIVE_SUPERLATIVE_PLACEHOLDER'],
];

const PRONOUNS: [string, TextKey][] = [
    ['he', 'DIRECTIVE_NOUN_HE_LABEL'],
    ['she', 'DIRECTIVE_NOUN_SHE_LABEL'],
    ['it', 'DIRECTIVE_NOUN_IT_LABEL'],
];

const FIELDS = { noun: NOUN_FIELDS, verb: VERB_FIELDS, adj: ADJECTIVE_FIELDS };

function GrammarFields({ form: { type, form } }: { form: GrammarForm }) {
    const { grammar } = form;
    return (
        <fieldset className="mb-3">
            <h3 className="h5">{t('DIRECTIVE_ENTITY_TERMS_TITLE')}</h3>
            {FIELDS[type].map(([field, label, placeholder]) => (
                <Field key={field} label={t(label)}>
                    <TextInput
                        aria-label={t(label)}
                        placeholder={t(placeholder)}
                        value={grammar[field]}
                        onChange={(text) => (grammar[field] = text)}
                    />
                </Field>
            ))}
            {type === 'noun' && (
                <>
                    <h3 className="h5">{t('DIRECTIVE_NOUN_REFER_MESSAGE', form.translateValues)}</h3>
                    {PRONOUNS.map(([pronoun, label]) => (
                        <Check
                            key={pronoun}
                            type="checkbox"
                            label={t(label)}
                            checked={!!grammar[pronoun]}
                            disabled={!grammar.singular}
                            onChange={(checked) => (grammar[pronoun] = checked)}
                        />
                    ))}
                </>
            )}
        </fieldset>
    );
}
