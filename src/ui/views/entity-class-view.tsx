import { LANGUAGE } from '../../core/data/language';
import { t } from '../../core/i18n';
import * as _ from '../../core/lib/collections';
import type { EntityDialog } from '../../dialogs/entity-dialog';
import { ClassTree } from '../class-tree';
import { Button, RadioGroup, SelectList, TextInput } from '../controls';
import { Tabs } from '../tabs';
import { NotKept } from './entity-step';

type Props = { tab: EntityDialog['classTab'] };

/** Which classes the entity belongs to, which entities it excludes, its unit of measure and its parts. */
export function ClassTab({ tab }: Props) {
    const { classifications, constituents } = tab.entity;
    const isDefined = classifications.length > 0 || constituents.length > 0;
    const isChoosing = tab.isClassificationControlTabActive('any') || tab.compositeActive;
    const isEditing = !!tab.selectedClassification || tab.isCompositeEntitySelected;
    const hasMoreThanClass = !tab.isIntersectsTabDisabled() || !!tab.isUnitOfMeasureEnabled();

    return (
        <>
            {isDefined && (
                <>
                    <h4 className="h6">{t('DIRECTIVE_ENTITY_CLASS_DEFINED_CLASSIFICATION_LABEL')}</h4>
                    <SelectList<any>
                        elements={classifications}
                        presentation={tab.presentationClassification}
                        isActive={tab.isClassificationSelected}
                        onSelect={tab.selectClassification}
                    />
                    {constituents.length > 0 && (
                        <SelectList<string>
                            elements={[tab.presentationComposite()]}
                            presentation={(names) => `${t('DIRECTIVE_ENTITY_SUMMARY_CONSISTS_OF_LABEL')} ${names}`}
                            isActive={() => tab.isCompositeEntitySelected}
                            onSelect={tab.selectCompositeClassification}
                        />
                    )}
                    <div className="d-flex gap-2 my-3">
                        {isEditing && <Button onClick={tab.onRemoveSelectedClassification}>{t('COMMON_DELETE_BUTTON')}</Button>}
                        {(isEditing || !isChoosing) && !tab.isComposite() && (
                            <Button onClick={tab.onAddClassification}>{t('ENTITY_CLASS_ADD_ANOTHER')}</Button>
                        )}
                    </div>
                </>
            )}

            {!isEditing && (
                <RadioGroup
                    value={tab.classificationType}
                    onChange={(type) => (tab.classificationType = type)}
                    options={[
                        {
                            value: LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS,
                            label: t('DIRECTIVE_ENTITY_CLASS_SUBCLASS_LABEL'),
                            disabled: tab.isClassificationTypeDisabled(),
                        },
                        {
                            value: LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE,
                            label: t('DIRECTIVE_ENTITY_CLASS_INSTANCE_LABEL'),
                            disabled: tab.isClassificationTypeDisabled(),
                        },
                        {
                            value: LANGUAGE.ENTITY_CLASSIFICATION.COMPOSITE,
                            label: t('ENTITY_CLASS_COMPOSITE_LABEL'),
                            disabled: tab.isClassificationTypeDisabled() || tab.isConsistOfTypeDisabled(),
                        },
                    ]}
                />
            )}
            {tab.isInstance() && <p className="text-secondary mt-2 mb-0">{t('ENTITY_CLASS_INSTANCE_TEXT')}</p>}
            {tab.isComposite() && <p className="text-secondary mt-2 mb-0">{t('ENTITY_CLASS_COMPOSITE_TEXT')}</p>}

            {!isChoosing && !isEditing && (tab.isComposite() || !isDefined) && (
                <div className="mt-3">
                    <Button kind="primary" onClick={tab.onAddClassification}>
                        {t(tab.isComposite() ? 'ENTITY_CLASS_ADD_PARTS' : 'ENTITY_CLASS_ADD')}
                    </Button>
                </div>
            )}

            {tab.isClassificationMode() && isChoosing && hasMoreThanClass && (
                <div className="mt-3">
                    <Tabs
                        tabs={[
                            {
                                label: t('DIRECTIVE_ENTITY_CLASS_HIERARCHY_LABEL'),
                                isActive: tab.isClassificationControlTabActive('tree'),
                                disabled: tab.isHierarchyTabDisabled(),
                                onSelect: () => tab.onClassificationControlTab('tree'),
                            },
                            {
                                label: t('DIRECTIVE_ENTITY_CLASS_INTERSECT_LABEL'),
                                isActive: tab.isClassificationControlTabActive('intersects'),
                                disabled: tab.isIntersectsTabDisabled(),
                                onSelect: () => tab.onClassificationControlTab('intersects'),
                            },
                            {
                                label: t('DIRECTIVE_ENTITY_CLASS_UNITS_OF_MEASURE_LABEL'),
                                isActive: tab.isClassificationControlTabActive('uom'),
                                disabled: !tab.isUnitOfMeasureEnabled(),
                                onSelect: () => tab.onClassificationControlTab('uom'),
                            },
                        ]}
                    />
                </div>
            )}
            <div className="mt-3">
                {tab.isClassificationControlTabActive('tree') && <Hierarchy tab={tab} />}
                {tab.isClassificationControlTabActive('intersects') && <Intersects tab={tab} />}
                {tab.isClassificationControlTabActive('uom') && <UnitsOfMeasure tab={tab} />}
                {tab.compositeActive && <Constituents tab={tab} />}
            </div>
        </>
    );
}

const Hierarchy = ({ tab }: Props) => (
    <>
        <h4 className="h6">{t('DIRECTIVE_ENTITY_CLASS_SELECT_CLASS_LABEL')}</h4>
        <div className="scroll-list border rounded p-2 mb-2">
            <ClassTree
                nodes={tab.treedata}
                expanded={tab.treedataExpanded}
                isSelected={(node) => tab.treeOptions.equality(node, tab.selectedTreeNode)}
                onSelect={tab.selectTreeNode}
            />
        </div>
        <Button
            kind="primary"
            block
            disabled={tab.isConfirmClassificationDisabled()}
            onClick={tab.onConfirmClassificationChanges}
        >
            {t('DIRECTIVE_ENTITY_CLASS_CONFIRM_CLASSIFICATION_BUTTON')}
        </Button>
        <NotKept />
    </>
);

const Intersects = ({ tab }: Props) => (
    <>
        <h4 className="h6">{t('DIRECTIVE_ENTITY_CLASS_SELECT_DISJOINT_LABEL')}</h4>
        <p className="text-secondary">{t('ENTITY_CLASS_DISJOINT_TEXT')}</p>
        <div className="scroll-list border rounded p-2 mb-2">
            <SelectList<any>
                elements={tab.intersects}
                presentation={(intersect) => intersect.name}
                isActive={(intersect) => !!tab.isIntersectSelected(intersect)}
                onSelect={tab.selectIntersect}
            />
        </div>
        <Button kind="primary" block disabled={tab.isConfirmIntersectsDisabled()} onClick={tab.onConfirmIntersectsChanges}>
            {t('DIRECTIVE_ENTITY_CLASS_CONFIRM_INTERSECT_BUTTON')}
        </Button>
    </>
);

const UnitsOfMeasure = ({ tab }: Props) => (
    <>
        <h4 className="h6">{t('DIRECTIVE_ENTITY_CLASS_SELECT_MEASUREMENT_LABEL')}</h4>
        <div className="row mb-2">
            <div className="col-6">
                <div>{t('DIRECTIVE_ENTITY_CLASS_UNITS_OF_MEASURE_LABEL')}</div>
                <SelectList<any>
                    elements={tab.UOMMap[tab.selectedTreeNode?.name]}
                    presentation={(unit) => unit.displayName}
                    isActive={(unit) => !!tab.isUnitOfMeasureSelected(unit)}
                    onSelect={tab.selectUnitOfMeasure}
                />
            </div>
            <div className="col-6">
                <div>{t('DIRECTIVE_ENTITY_CLASS_SCALE_FACTOR_LABEL')}</div>
                <TextInput
                    aria-label={t('DIRECTIVE_ENTITY_CLASS_SCALE_FACTOR_LABEL')}
                    disabled={!tab.selectedUOM?.name}
                    value={tab.selectedUOM?.scaleFactor}
                    onChange={(scaleFactor) => (tab.selectedUOM.scaleFactor = scaleFactor)}
                />
            </div>
        </div>
        <Button kind="primary" block disabled={tab.isConfirmUOMDisabled()} onClick={tab.onConfirmUOMChanges}>
            {t('DIRECTIVE_ENTITY_CLASS_CONFIRM_UNIT_OF_MEASURE_BUTTON')}
        </Button>
    </>
);

/** Chooses the parts of a composite entity. The order in which they are selected is kept. */
const Constituents = ({ tab }: Props) => (
    <>
        <div className="row mb-2">
            <div className="col-6">
                <h4 className="h6">{t('DIRECTIVE_ENTITY_CLASS_SELECT_AT_LEAST_LABEL')}</h4>
                <div className="scroll-list border rounded p-2">
                    <SelectList<string>
                        elements={tab.consistOfCandidates}
                        selections={tab.selectedCandidates}
                        onSelect={tab.onConstituentCandidateSelected}
                    />
                </div>
            </div>
            <div className="col-6">
                <h4 className="h6">{t('DIRECTIVE_ENTITY_CLASS_ORDERED_SELECTION_LABEL')}</h4>
                <div className="scroll-list border rounded p-2">
                    <SelectList<string> elements={_.map(tab.selectedConstituents, (name) => name)} selectable={false} />
                </div>
            </div>
        </div>
        <Button kind="primary" block disabled={tab.isAddConstituentsDisabled()} onClick={tab.onConfirmConstituents}>
            {t('DIRECTIVE_ENTITY_CLASS_ADD_CONSTITUENTS_BUTTON')}
        </Button>
        <NotKept />
    </>
);
