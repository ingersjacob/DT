import { t } from '../../core/i18n';
import type { EntityDialog } from '../../dialogs/entity-dialog';
import { Button, SelectList } from '../controls';

/** Which prepositions the entity's term can be followed by, and how they are combined. */
export function SyntaxTab({ tab }: { tab: NonNullable<EntityDialog['syntaxTab']> }) {
    if (tab.isSyntaxAdded()) {
        return (
            <>
                <h3 className="h5">{t('DIRECTIVE_ENTITY_SYNTAX_CURRENT_SYNTAX_LABEL')}</h3>
                <div className="d-flex justify-content-between align-items-start gap-3">
                    <span>{tab.entity.getSyntaxDescription()}</span>
                    <Button kind="danger" onClick={tab.onRemoveSyntaxPressed}>
                        {t('COMMON_DELETE_BUTTON')}
                    </Button>
                </div>
            </>
        );
    }

    const isForNounOrAdjective = tab.isPhrasesListForNounAndAdjShow();
    return (
        <>
            {tab.isVerbPhrasesShown() && (
                <>
                    <h3 className="h5">{t('DIRECTIVE_ENTITY_SYNTAX_SELECT_PHRASE_LABEL')}</h3>
                    <div className="scroll-list mb-3">
                        <SelectList<any>
                            elements={tab.verbPhrases}
                            presentation={tab.verPhrasePresentation}
                            isActive={tab.isVerbPhraseSelected}
                            onSelect={tab.onVerbPhraseSelected}
                        />
                    </div>
                </>
            )}
            {(isForNounOrAdjective || tab.isPhrasesListForVerbShown()) && (
                <>
                    <h3 className="h5">
                        {t('DIRECTIVE_ENTITY_SYNTAX_SELECT_COMPLEMENTAL_FORMS_LABEL', {
                            selected: tab.selections.length,
                            alternatives: isForNounOrAdjective ? 4 : tab.alternatives,
                        })}
                    </h3>
                    <div className="scroll-list mb-3">
                        <SelectList<any>
                            elements={tab.list}
                            presentation={tab.presentation}
                            isActive={tab.isSelected}
                            onSelect={tab.onElementSelected}
                        />
                    </div>
                </>
            )}
            {tab.isPhraseCombinationsShown() && (
                <>
                    <h3 className="h5">{t('DIRECTIVE_ENTITY_SYNTAX_SELECT_PHRASE_LABEL')}</h3>
                    <div className="scroll-list mb-3">
                        <SelectList<any>
                            elements={tab.syntaxPhrases}
                            presentation={tab.presentation}
                            isActive={tab.isPhraseSelected}
                            onSelect={tab.onPhraseSelected}
                        />
                    </div>
                </>
            )}
            <Button kind="success" block disabled={!!tab.isAddPhraseButtonDisabled()} onClick={tab.onAddPhrase}>
                {t('COMMON_ADD_BUTTON')}
            </Button>
        </>
    );
}
