import { run } from '../core/runtime';
import { t } from '../core/i18n';
import type { Watches } from '../core/runtime';
import { LANGUAGE } from '../core/data/language';
import { Classification } from '../core/model/classification';
import { modelManager } from '../core/services/model-manager';
import { utilsService } from '../core/services/utils';
import * as _ from '../core/lib/collections';
import { copy, equals, isDefined } from '../core/lib/objects';

export function createEntityClass(entity: any, watches: Watches) {
    const scope: any = { entity };

    /**
     * Classification type
     * @type {string}
     */
    scope.classificationType = LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;

    /**
     * Lookup map UnitOfMeasure to Classification
     */
    scope.UOMMap = modelManager.mapUOMtoProperty(LANGUAGE.EN.CLASSES[0].children[11].children);

    const consistOfCandidates = utilsService.filterCandidatesForComposits(scope.entity);

    /**
     * Entities that are good enough to be constituent e.g. that have sql and are not composite
     * entities themselfs
     */
    scope.consistOfCandidates = _.map(consistOfCandidates, (item: any) => {
        return item.name;
    });

    /**
     * Selected constituents
     * @type {*}
     */
    scope.selectedConstituents = copy(scope.entity.constituents);

    /**
     * Selected candidates to be constituents
     */
    scope.selectedCandidates = utilsService.intersectEntitiesByName(scope.consistOfCandidates, scope.entity.constituents);

    /**
     * Data of classification tree
     * @type {Array}
     */
    scope.treedata = LANGUAGE.EN.CLASSES;

    /**
     * Treecontrol directive options
     * FIXME default values doesn't work in tree control directive
     */
    scope.treeOptions = {
        equality: (a: any, b: any) => {
            if (!a || !b) return false;
            a = utilsService.shallowCopy(a);
            a['children'] = [];
            b = utilsService.shallowCopy(b);
            b['children'] = [];
            return equals(a, b);
        },
    };

    /** Nodes that are open in the tree. */
    scope.treedataExpanded = [];

    /** Selects a node in the tree, or clears the selection when it was already selected. */
    scope.selectTreeNode = (node: any) => {
        scope.selectedTreeNode = scope.treeOptions.equality(node, scope.selectedTreeNode) ? undefined : node;
    };

    /**
     * Selected tree node object
     * @type {null|object}
     */
    scope.selectedTreeNode = null;

    /**
     * Previous selected tree node object
     * @type {null|object}
     */
    scope.previousSelectedTreeNode = null;

    /**
     * Selects intersects for intersects tab
     * @type {Array}
     */
    scope.selectedIntersects = copy(scope.entity.getDisjoints());

    /**
     * All intersects for current entity
     * @type {Array}
     */
    scope.intersects = [];

    /**
     * Selected unit of measure
     * @type {null| {name:string, scaleFactor:string}}
     */
    scope.selectedUOM = copy(scope.entity.unitOfMeasure);

    /**
     * Selected object from defined classification list
     * @type {null|object}
     */
    scope.selectedClassification = null;

    /**
     * Flag of selection composite object
     * @type {boolean}
     */
    scope.isCompositeEntitySelected = false;

    /**
     * Property of active classification control tab
     * @type {null|string}
     */
    scope.activeControlTab = null;

    /**
     * Property of active composite view
     * @type {boolean}
     */
    scope.compositeActive = false;

    /**
     * Handler of click on "Remove" button
     */
    scope.onRemoveSelectedClassification = () => {
        if (scope.isComposite()) {
            scope.compositeActive = false;
            scope.isCompositeEntitySelected = false;
            scope.entity.constituents = [];
            _.forEach(scope.selectedConstituents, (item: any) => {
                const candidate = _.find(consistOfCandidates, (entity: any) => {
                    return item === entity.name;
                });
                _.remove(candidate.constituentIn, (constituentIn: any) => {
                    return constituentIn === scope.entity.name;
                });
            });
            return;
        }

        const relatedDisjoints = getRelatedDisjoints(scope.selectedClassification, scope.entity.getDisjoints()),
            isRelatedDisjointsExist = relatedDisjoints && relatedDisjoints.length > 0,
            selectedClassificationParentName = utilsService.getNameFromClassification(scope.selectedClassification.parent),
            isUnitOfMeasureDefined =
                isSubclassOfQuantifiedProperty(selectedClassificationParentName) && scope.entity.unitOfMeasure;

        if (isRelatedDisjointsExist && isUnitOfMeasureDefined) {
            openConfirmRemoveDialog(t('DIRECTIVE_ENTITY_CLASS_DISJOINT_AND_UOM_REMOVE_CONFIRM'), () => {
                _.forEach(relatedDisjoints, (d: any) => {
                    scope.entity.removeDisjoint(d);
                });
                scope.entity.unitOfMeasure = null;
                scope.selectedUOM = null;
            });
            return;
        }

        if (isRelatedDisjointsExist) {
            openConfirmRemoveDialog(t('DIRECTIVE_ENTITY_CLASS_DISJOINT_REMOVE_CONFIRM'), () => {
                _.forEach(relatedDisjoints, (d: any) => {
                    scope.entity.removeDisjoint(d);
                });
            });
            return;
        }

        if (isUnitOfMeasureDefined) {
            openConfirmRemoveDialog(t('DIRECTIVE_ENTITY_CLASS_UOM_REMOVE_CONFIRM'), () => {
                scope.entity.unitOfMeasure = null;
            });
            return;
        }

        removeClassification(scope.selectedClassification);
        scope.selectedClassification = null;
        scope.activeControlTab = null;
    };

    /**
     * Handler of click on 'Add' button
     *
     * Open composite list if current class is composite
     * In common case opened hierarchy tree of classes
     *
     */
    scope.onAddClassification = () => {
        if (scope.isComposite()) {
            scope.compositeActive = true;
            return;
        }
        scope.selectedTreeNode = scope.treedata[0];
        scope.previousSelectedTreeNode = null;
        scope.selectedClassification = null;
        scope.onClassificationControlTab('tree');
    };

    /**
     * Handler of click on 'Confirm classification' button
     */
    scope.onConfirmClassificationChanges = () => {
        //if add mode else if update mode
        if (!scope.previousSelectedTreeNode) {
            scope.confirmAddClassification();
        } else {
            scope.confirmClassificationChanges();
        }
    };

    /**
     * Check disabling confirm classification button
     * @returns {boolean}
     */
    scope.isConfirmClassificationDisabled = () => {
        return !!scope.previousSelectedTreeNode && scope.previousSelectedTreeNode === scope.selectedTreeNode;
    };

    /**
     * Handler of click on 'Confirm intersects' button
     */
    scope.onConfirmIntersectsChanges = () => {
        const dises = scope.entity.getDisjoints();

        //add new
        _.forEach(scope.selectedIntersects, (intersect: any) => {
            const exist = _.find(dises, (e: any) => {
                return e.name === intersect.name;
            });
            if (!exist) {
                scope.entity.addDisjoint(intersect);
            }
        });

        //remove old
        const arrForRemove: any[] = [];
        _.forEach(dises, (dis: any) => {
            const exist = _.find(scope.selectedIntersects, (e: any) => {
                return e.name === dis.name;
            });
            if (!exist) {
                arrForRemove.push(dis);
            }
        });

        _.forEach(arrForRemove, (dis: any) => {
            scope.entity.removeDisjoint(dis);
        });
    };

    /**
     * Check disabling confirm intersects button
     * @returns {boolean}
     */
    scope.isConfirmIntersectsDisabled = () => {
        const disjoints = scope.entity.getDisjoints();

        if (scope.selectedIntersects.length != disjoints.length) {
            return false;
        }

        let equal = true;
        _.forEach(scope.selectedIntersects, (selected: any) => {
            const exist = disjoints.indexOf(selected) !== -1;
            if (!exist) {
                equal = false;
                return false;
            }
        });
        return equal;
    };

    /**
     * Handler of click on 'Confirm unit of measure' button
     */
    scope.onConfirmUOMChanges = () => {
        scope.entity.unitOfMeasure = copy(scope.selectedUOM);
    };

    /**
     * Check disabling confirm uom button
     * @returns {boolean}
     */
    scope.isConfirmUOMDisabled = () => {
        return equals(scope.selectedUOM, scope.entity.unitOfMeasure);
    };

    /**
     * Confirm add classification
     */
    scope.confirmAddClassification = () => {
        const success = createClassification(scope.selectedTreeNode);
        if (success) {
            scope.activeControlTab = null;
        }
    };

    /**
     * Confirm classification changes
     */
    scope.confirmClassificationChanges = () => {
        if (!validationNewClassification(scope.selectedTreeNode)) {
            //scope.activeControlTab = null;
            revertSelectedTreeNode(scope.previousSelectedTreeNode);
            return;
        }

        const relatedDisjoints = getRelatedDisjoints(scope.selectedClassification, scope.entity.getDisjoints()),
            isRelatedDisjointsExist = relatedDisjoints && relatedDisjoints.length > 0,
            selectedClassificationName = utilsService.getNameFromClassification(scope.previousSelectedTreeNode),
            isUnitOfMeasureDefined = isSubclassOfQuantifiedProperty(selectedClassificationName) && scope.entity.unitOfMeasure;

        if (isRelatedDisjointsExist && isUnitOfMeasureDefined) {
            openConfirmChangesClassification(
                t('DIRECTIVE_ENTITY_CLASS_DISJOINT_AND_UOM_REMOVE_CONFIRM'),
                scope.selectedTreeNode,
                scope.previousSelectedTreeNode,
                () => {
                    _.forEach(relatedDisjoints, (d: any) => {
                        scope.entity.removeDisjoint(d);
                    });
                    scope.entity.unitOfMeasure = null;
                },
            );
            return;
        }

        if (isRelatedDisjointsExist) {
            openConfirmChangesClassification(
                t('DIRECTIVE_ENTITY_CLASS_DISJOINT_REMOVE_CONFIRM'),
                scope.selectedTreeNode,
                scope.previousSelectedTreeNode,
                () => {
                    _.forEach(relatedDisjoints, (d: any) => {
                        scope.entity.removeDisjoint(d);
                    });
                },
            );
            return;
        }

        if (isUnitOfMeasureDefined) {
            openConfirmChangesClassification(
                t('DIRECTIVE_ENTITY_CLASS_UOM_REMOVE_CONFIRM'),
                scope.selectedTreeNode,
                scope.previousSelectedTreeNode,
                () => {
                    scope.entity.unitOfMeasure = null;
                },
            );
            return;
        }

        changeClassification(scope.selectedTreeNode, scope.selectedClassification);
        scope.activeControlTab = null;
        scope.previousSelectedTreeNode = null;
        scope.selectedClassification = null;
    };

    /**
     * Handler of selection added classification
     * @param {Classification} classification Classification object
     */
    scope.selectClassification = (classification: any) => {
        scope.classificationType = classification.type;
        scope.compositeActive = false;
        scope.isCompositeEntitySelected = false;
        if (scope.selectedClassification === classification) {
            scope.selectedClassification = null;
            scope.activeControlTab = null;
            return;
        }
        scope.selectedClassification = classification;
        scope.selectedTreeNode = classification.parent;
        scope.previousSelectedTreeNode = classification.parent;
        scope.openSelectedNode();
        scope.onClassificationControlTab('tree');
    };

    /**
     * Handler of click on composite element
     */
    scope.selectCompositeClassification = () => {
        scope.classificationType = LANGUAGE.ENTITY_CLASSIFICATION.COMPOSITE;
        scope.isCompositeEntitySelected = !scope.isCompositeEntitySelected;
        scope.compositeActive = scope.isCompositeEntitySelected;
        scope.selectedClassification = null;
    };

    /**
     * Handler of click on tabs
     * @param {string} tab Name of tab
     * @returns {boolean}
     */
    scope.onClassificationControlTab = (tab: any) => {
        switch (tab) {
            case 'tree': {
                scope.activeControlTab = 'tree';
                break;
            }
            case 'intersects': {
                scope.activeControlTab = 'intersects';
                break;
            }
            case 'uom': {
                scope.activeControlTab = 'uom';
                break;
            }
            default:
                console.error('Tab with name ' + tab + 'does not exist');
        }

        return true;
    };

    /**
     * Function check if intersect selected
     * @param {{}} intersect Intersect object
     */
    scope.isIntersectSelected = (intersect: any) => {
        return _.find(scope.selectedIntersects, (disjoint: any) => {
            return intersect.name === disjoint.name;
        });
    };

    /**
     * Handler of selection intersects
     * @param {{}} intersect Intersect object
     */
    scope.selectIntersect = (intersect: any) => {
        const index = _.findIndex(scope.selectedIntersects, (i: any) => {
            return intersect.name == i.name;
        });
        if (index > -1) {
            scope.selectedIntersects.splice(index, 1);
        } else {
            scope.selectedIntersects.push(intersect);
        }
    };

    /**
     * Check if selected classification type is not for consist of
     * @returns {boolean}
     */
    scope.isClassificationMode = () => {
        return scope.isSubclass() || scope.isInstance();
    };

    /**
     * Check if selected classification type is for consist of
     * @returns {boolean}
     */
    scope.isCompositeMode = () => {
        return scope.isComposite();
    };

    /**
     * Check if selected classification is subclass
     */
    scope.isSubclass = () => {
        return scope.classificationType === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
    };

    /**
     * Check if selected classification is instance
     */
    scope.isInstance = () => {
        return scope.classificationType === LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE;
    };

    /**
     * Check if selected classification is composite
     */
    scope.isComposite = () => {
        return scope.classificationType === LANGUAGE.ENTITY_CLASSIFICATION.COMPOSITE;
    };

    /**
     * Check on active classification control tab by key
     * @param {string} tab Name of tab or 'any' key
     * @returns {boolean}
     */
    scope.isClassificationControlTabActive = (tab: any) => {
        if (tab === 'any') {
            return (
                scope.activeControlTab === 'tree' || scope.activeControlTab === 'intersects' || scope.activeControlTab === 'uom'
            );
        }
        return tab === scope.activeControlTab;
    };

    /**
     * Check on hierarchy tab disabling
     * @returns {boolean}
     */
    scope.isHierarchyTabDisabled = () => {
        return !scope.selectedTreeNode;
    };

    /**
     * Check on intersects tab disabling
     * @returns {boolean}
     */
    scope.isIntersectsTabDisabled = () => {
        return !scope.intersects || scope.intersects.length === 0;
    };

    /**
     * Classification type radio buttons enabled only for new classification
     * @returns {boolean}
     */
    scope.isClassificationTypeDisabled = () => {
        return !!scope.selectedClassification || scope.isCompositeEntitySelected;
    };

    /**
     * ConsistOf type radio button disabled if candidates less then 2
     * @returns {boolean}
     */
    scope.isConsistOfTypeDisabled = () => {
        return scope.consistOfCandidates.length < 2;
    };

    /**
     * Presentation of classification name
     * @param {{}} el Classification object
     * @returns {string}
     */
    scope.presentationClassification = (el: any) => {
        return (
            (el.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS
                ? t('DIRECTIVE_ENTITY_CLASS_IS_SUBCLASS_OF_LABEL')
                : t('DIRECTIVE_ENTITY_CLASS_IS_INSTANCE_OF_LABEL')) + utilsService.getNameFromClassification(el.parent)
        );
    };

    /**
     * Rule for check on selected classification
     * @param {{}} classification Classification object
     * @returns {boolean}
     */
    scope.isClassificationSelected = (classification: any) => {
        return scope.selectedClassification === classification;
    };

    /**
     * Presentation of composite name
     * @returns {string}
     */
    scope.presentationComposite = () => {
        return scope.entity.constituents.join(' ');
    };

    /**
     * Expand parent tree nodes and select current node
     */
    scope.openSelectedNode = () => {
        const expanded: any[] = [];

        function findNode(node: any, name: any): any {
            if (node.name === name) {
                return node;
            }

            if (node.children && node.children.length > 0) {
                expanded.push(node);
                for (let i = 0; i < node.children.length; i++) {
                    const selection = findNode(node.children[i], name);
                    if (selection) {
                        return selection;
                    }
                }
            }
        }

        if (scope.selectedClassification) {
            scope.selectedTreeNode = findNode(scope.treedata[0], scope.selectedClassification.parent.name);
            scope.treedataExpanded = expanded;
        } else {
            scope.selectedTreeNode = scope.treedata[0];
        }
    };

    /**
     * Function check selection in list
     * @param {{}} unit UnitOfMeasure object from list
     * @returns {boolean}
     */
    scope.isUnitOfMeasureSelected = (unit: any) => {
        return scope.selectedUOM && equals(scope.selectedUOM.name, unit.name);
    };

    /**
     * Handler of selection unit of measure in list
     * @param {{}} unit Selected UnitOfMeasure object
     */
    scope.selectUnitOfMeasure = (unit: any) => {
        scope.selectedUOM = {};
        scope.selectedUOM.name = unit.name;
        scope.selectedUOM.scaleFactor = '1.0';
    };

    /**
     * Check on unit of measures available
     * @returns {boolean}
     */
    scope.isUnitOfMeasureEnabled = () => {
        return (
            scope.activeControlTab &&
            scope.selectedTreeNode &&
            scope.selectedTreeNode.name &&
            isSubclassOfQuantifiedProperty(scope.selectedTreeNode.name)
        );
    };

    /**
     * TODO move
     * Check on subclass of quantified property
     * @param {{}} classificationName Classification name
     * @returns {boolean}
     */
    function isSubclassOfQuantifiedProperty(classificationName: any) {
        return (
            LANGUAGE.EN.CLASSES[0].children[9].children[0].children[0].name === classificationName ||
            LANGUAGE.EN.CLASSES[0].children[9].children[0].children[1].name === classificationName ||
            LANGUAGE.EN.CLASSES[0].children[9].children[0].children[2].name === classificationName ||
            LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3].name === classificationName ||
            LANGUAGE.EN.CLASSES[0].children[9].children[0].children[4].name === classificationName ||
            LANGUAGE.EN.CLASSES[0].children[9].children[0].children[5].name === classificationName ||
            LANGUAGE.EN.CLASSES[0].children[9].children[0].children[6].name === classificationName ||
            LANGUAGE.EN.CLASSES[0].children[9].children[0].children[7].name === classificationName ||
            LANGUAGE.EN.CLASSES[0].children[9].children[0].children[8].name === classificationName ||
            LANGUAGE.EN.CLASSES[0].children[9].children[0].children[9].name === classificationName ||
            LANGUAGE.EN.CLASSES[0].children[9].children[0].children[10].name === classificationName ||
            LANGUAGE.EN.CLASSES[0].children[9].children[0].children[11].name === classificationName
        );
    }

    scope.initIntersectsList = () => {
        const subclasses = scope.entity.getParentClassifications().toWhichIsSubclass;

        _.forEach(subclasses, (subclass: any) => {
            scope.intersects = subclass.fetchChildEntitiesExcep && subclass.fetchChildEntitiesExcep(scope.entity);
        });
    };

    scope.initIntersectsList();

    /**
     * TODO move
     * Function for open confirm dialog to remove classification
     * @param {string} message Message in dialog
     * @param {=function} additionalSubmit Callback if positive result
     */
    function openConfirmRemoveDialog(message: any, additionalSubmit: any) {
        utilsService.confirmDialog(t('DIRECTIVE_ENTITY_CLASS_CONFIRM_CHANGES_MESSAGE'), message).then((confirmed) =>
            run(() => {
                if (confirmed) {
                    additionalSubmit?.();
                    // Known issue: the classification itself stays until Delete is pressed again (see KNOWN_ISSUES.md).
                }
            }),
        );
    }

    /**
     * Function open confirm dialog and handle response
     * if ok then change classification with remove all related data
     * else revert selection
     * if dismiss dialog then just revert
     * @param {string} message Message for confirm dialog
     * @param {{}} newClassificationNode New classification object
     * @param {{}} oldClassificationNode Previous classification object
     * @param {function} additionalConfirm Callback for positive result
     */
    function openConfirmChangesClassification(
        message: any,
        newClassificationNode: any,
        oldClassificationNode: any,
        additionalConfirm: any,
    ) {
        utilsService.confirmDialog(t('DIRECTIVE_ENTITY_CLASS_CONFIRM_CHANGES_MESSAGE'), message).then((confirmed) =>
            run(() => {
                if (confirmed) {
                    changeClassification(newClassificationNode, scope.selectedClassification);
                    additionalConfirm?.();
                    scope.activeControlTab = null;
                    scope.previousSelectedTreeNode = null;
                    scope.selectedClassification = null;
                } else {
                    revertSelectedTreeNode(oldClassificationNode);
                }
            }),
        );
    }

    /**
     * TODO move
     * Function check if subtype classification is related with disjoints of current entity
     * @param {{}} classification Classification object
     * @param {[]} disjoints Array of disjoints
     * @returns {boolean}
     */
    function getRelatedDisjoints(classification: any, disjoints: any) {
        if (!disjoints) {
            return false;
        }
        return _.forEach(disjoints, (disjoint: any) => {
            return equals(disjoint.parent, classification.parent);
        });
    }

    /**
     * Function create new classification
     * and init intersect list by updated classifications list
     * @param parentClassificationNode
     * @returns {null|Classification}
     */
    function createClassification(parentClassificationNode: any) {
        if (!validationNewClassification(parentClassificationNode)) {
            return null;
        }
        //add classification to entity
        const classification = new Classification(
            scope.entity,
            parentClassificationNode,
            scope.classificationType,
            scope.entity.name,
        );
        modelManager.addEntityToTree(scope.treedata[0], classification);
        scope.initIntersectsList();
        return classification;
    }

    /**
     * Remove classification from list
     * @param {Classification} classification Classification object
     */
    function removeClassification(classification: any) {
        _.remove(classification.getParent().children, (c: any) => {
            return c === classification;
        });

        _.remove(scope.entity.classifications, (c: any) => {
            return c === classification;
        });
    }

    /**
     * TODO move
     * Function change current classification
     * @param {{}|Classification} newClassificationTreeNode Classification tree node
     * @param {Classification} previousClassification Previous classification object
     */
    function changeClassification(newClassificationTreeNode: any, previousClassification: any) {
        removeClassification(previousClassification);
        createClassification(newClassificationTreeNode);
    }

    /**
     * TODO move
     * Validation of new selected classification
     * @param {{}|Classification} parentClassificationNode
     * @returns {boolean}
     */
    function validationNewClassification(parentClassificationNode: any) {
        if (scope.entity.isClassifiedAs(scope.classificationType, parentClassificationNode)) {
            utilsService.error(t('DIRECTIVE_ENTITY_CLASS_TWICE_ERROR_MESSAGE'));
            return false;
        }

        const elementName = utilsService.getNameFromClassification(parentClassificationNode);

        if (elementName === scope.entity.name) {
            utilsService.error(t('DIRECTIVE_ENTITY_CLASS_SAME_ERROR_MESSAGE'));
            return false;
        }
        return true;
    }

    /**
     * TODO move
     * Function revert selected tree node to previous value
     * @param {{}} node previous value
     */
    function revertSelectedTreeNode(node: any) {
        scope.selectedTreeNode = node;
    }

    /**
     *
     * @returns {boolean}
     */
    scope.isAddConstituentsDisabled = () => {
        return scope.selectedConstituents.length < 2;
    };

    scope.onConfirmConstituents = () => {
        scope.entity.constituents = scope.selectedConstituents.slice();
        _.forEach(scope.selectedConstituents, (item: any) => {
            const candidate = _.find(consistOfCandidates, (entity: any) => {
                return item === entity.name;
            });
            candidate.constituentIn.push(scope.entity.name);
        });
        //TODO: if sql exist => confirm dialog
        scope.entity.sql = '';
        scope.compositeActive = false;
    };

    /**
     * TODO
     * @param element
     * @returns {boolean}
     */
    scope.isConstituentCandidateSelected = (element: any) => {
        return isDefined(
            _.find(scope.selectedConstituents, (lm: any) => {
                return lm === element;
            }),
        );
    };

    /**
     * TODO
     * @param element
     */
    scope.onConstituentCandidateSelected = (element: any) => {
        //remove from selected here

        const result = _.remove(scope.selectedConstituents, (sm: any) => {
            return sm === element;
        });

        if (result.length > 0) {
            //some thing was removed
            return;
        }

        scope.selectedConstituents.push(element);
    };

    //close modify area if we change classification tab
    watches.watch(
        () => {
            return scope.classificationType;
        },
        (newValue: any, oldValue: any) => {
            if (newValue === oldValue) {
                return;
            }
            scope.activeControlTab = null;
        },
    );

    return scope;
}
