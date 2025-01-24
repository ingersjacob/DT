(function() {
    'use strict';

    /**
     *
     */

    angular.module('customizerApp')

    .directive('entityClass', function resizer($window, $log, $sce, $translate, ModelManager, LANGUAGE, UtilsService, Classification, CONSTANTS) {

        function link(scope, element, attrs) {

          var vm = {},
              TRANSLATE_KEYS = [
              'DIRECTIVE_ENTITY_CLASS_DISJOINT_AND_UOM_REMOVE_CONFIRM',
              'DIRECTIVE_ENTITY_CLASS_UOM_REMOVE_CONFIRM',
              'DIRECTIVE_ENTITY_CLASS_DISJOINT_REMOVE_CONFIRM',
              'DIRECTIVE_ENTITY_CLASS_IS_SUBCLASS_OF_LABEL',
              'DIRECTIVE_ENTITY_CLASS_IS_INSTANCE_OF_LABEL',
              'DIRECTIVE_ENTITY_CLASS_CONFIRM_CHANGES_MESSAGE',
              'DIRECTIVE_ENTITY_CLASS_TWICE_ERROR_MESSAGE',
              'DIRECTIVE_ENTITY_CLASS_SAME_ERROR_MESSAGE'
          ];
          $translate(TRANSLATE_KEYS).then(function (translations) {
            vm.translations = translations;
          });

          scope.UtilsService = UtilsService;

          /**
           * Classification type
           * @type {string}
           */
          scope.classificationType = LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;

          /**
           * Lookup map UnitOfMeasure to Classification
           */
          scope.UOMMap = ModelManager.mapUOMtoProperty(LANGUAGE.EN.CLASSES[0].children[11].children);

          var consistOfCandidates = UtilsService.filterCandidatesForComposits(scope.entity);
          /**
           * Entities that are good enough to be constituent e.g. that have sql and are not composite
           * entities themselfs
           */
          scope.consistOfCandidates = _.map(consistOfCandidates,
              function (item) {
                return item.name;
              }
          );

          /**
           * Selected constituents
           * @type {*}
           */
          scope.selectedConstituents = angular.copy(scope.entity.constituents);

          /**
           * Selected candidates to be constituents
           */
          scope.selectedCandidates = UtilsService.intersectEntitiesByName(scope.consistOfCandidates, scope.entity.constituents);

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
            nodeChildren: 'children',
            dirSelectable: true,
            injectClasses: {
              ul: "",
              li: "",
              liSelected: "",
              iExpanded: "",
              iCollapsed: "",
              iLeaf: "",
              label: "",
              labelSelected: ""
            },
            equality: function (a, b) {
              if (!a || !b)
                return false;
              a = UtilsService.shallowCopy(a);
              a['children'] = [];
              b = UtilsService.shallowCopy(b);
              b['children'] = [];
              return angular.equals(a, b);
            },
            isLeaf: function (node) {
              return !node['children'] || node['children'].length === 0;
            },
            isSelectable: function () {
              return true;
            }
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
          scope.selectedIntersects = angular.copy(scope.entity.getDisjoints());

          /**
           * All intersects for current entity
           * @type {Array}
           */
          scope.intersects = [];

          /**
           * Selected unit of measure
           * @type {null| {name:string, scaleFactor:string}}
           */
          scope.selectedUOM = angular.copy(scope.entity.unitOfMeasure);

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
          scope.onRemoveSelectedClassification = function () {

            if (scope.isComposite()) {
              scope.compositeActive = false;
              scope.isCompositeEntitySelected = false;
              scope.entity.constituents = [];
              _.forEach(scope.selectedConstituents, function (item) {
                  var candidate = _.find(consistOfCandidates, function (entity) {
                      return item === entity.name;
                  });
                  _.remove(candidate.constituentIn, function(constituentIn) {
                      return constituentIn === scope.entity.name;
                  });
              });
              return;
            }

            var relatedDisjoints = getRelatedDisjoints(scope.selectedClassification, scope.entity.getDisjoints()),
                isRelatedDisjointsExist = relatedDisjoints && relatedDisjoints.length > 0,
                selectedClassificationParentName = UtilsService.getNameFromClassification(scope.selectedClassification.parent),
                isUnitOfMeasureDefined = isSubclassOfQuantifiedProperty(selectedClassificationParentName) && scope.entity.unitOfMeasure;

            if (isRelatedDisjointsExist && isUnitOfMeasureDefined) {
              openConfirmRemoveDialog(vm.translations['DIRECTIVE_ENTITY_CLASS_DISJOINT_AND_UOM_REMOVE_CONFIRM'], function () {
                _.forEach(relatedDisjoints, function (d) {
                  scope.entity.removeDisjoint(d);
                });
                scope.entity.unitOfMeasure = null;
                scope.selectedUOM = null;
              });
              return;
            }

            if (isRelatedDisjointsExist) {
              openConfirmRemoveDialog(vm.translations['DIRECTIVE_ENTITY_CLASS_DISJOINT_REMOVE_CONFIRM'], function () {
                _.forEach(relatedDisjoints, function (d) {
                  scope.entity.removeDisjoint(d);
                });
              });
              return;
            }

            if (isUnitOfMeasureDefined) {
              openConfirmRemoveDialog(vm.translations['DIRECTIVE_ENTITY_CLASS_UOM_REMOVE_CONFIRM'], function () {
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
          scope.onAddClassification = function() {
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
          scope.onConfirmClassificationChanges = function () {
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
          scope.isConfirmClassificationDisabled = function () {
            return !!scope.previousSelectedTreeNode && scope.previousSelectedTreeNode === scope.selectedTreeNode;
          };

          /**
           * Handler of click on 'Confirm intersects' button
           */
          scope.onConfirmIntersectsChanges = function () {
            var dises = scope.entity.getDisjoints();

            //add new
            _.forEach(scope.selectedIntersects, function (intersect) {
              var exist = _.find(dises, function (e) {
                return e.name === intersect.name;
              });
              if (!exist) {
                scope.entity.addDisjoint(intersect);
              }
            });

            //remove old
            var arrForRemove = [];
            _.forEach(dises, function (dis) {
              var exist = _.find(scope.selectedIntersects, function (e) {
                return e.name === dis.name;
              });
              if (!exist) {
                arrForRemove.push(dis);
              }
            });

            _.forEach(arrForRemove, function (dis) {
              scope.entity.removeDisjoint(dis);
            })
          };

          /**
           * Check disabling confirm intersects button
           * @returns {boolean}
           */
          scope.isConfirmIntersectsDisabled = function () {
            var disjoints = scope.entity.getDisjoints();

            if (scope.selectedIntersects.length != disjoints.length) {
              return false;
            }

            var equal = true;
            _.forEach(scope.selectedIntersects, function (selected) {
              var exist = disjoints.indexOf(selected) !== -1;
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
          scope.onConfirmUOMChanges = function () {
            scope.entity.unitOfMeasure = angular.copy(scope.selectedUOM);
          };

          /**
           * Check disabling confirm uom button
           * @returns {boolean}
           */
          scope.isConfirmUOMDisabled = function () {
            return angular.equals(scope.selectedUOM, scope.entity.unitOfMeasure);
          };

          /**
           * Confirm add classification
           */
          scope.confirmAddClassification = function () {
            var success = createClassification(scope.selectedTreeNode);
            if (success) {
              scope.activeControlTab = null;
            }
          };

          /**
           * Confirm classification changes
           */
          scope.confirmClassificationChanges = function () {

            if(!validationNewClassification(scope.selectedTreeNode)) {
              //scope.activeControlTab = null;
              revertSelectedTreeNode(scope.previousSelectedTreeNode);
              return;
            }

            var relatedDisjoints = getRelatedDisjoints(scope.selectedClassification, scope.entity.getDisjoints()),
                isRelatedDisjointsExist = relatedDisjoints && relatedDisjoints.length > 0,
                selectedClassificationName = UtilsService.getNameFromClassification(scope.previousSelectedTreeNode),
                isUnitOfMeasureDefined = isSubclassOfQuantifiedProperty(selectedClassificationName) && scope.entity.unitOfMeasure;

            if (isRelatedDisjointsExist && isUnitOfMeasureDefined) {
              openConfirmChangesClassification(vm.translations['DIRECTIVE_ENTITY_CLASS_DISJOINT_AND_UOM_REMOVE_CONFIRM'], scope.selectedTreeNode, scope.previousSelectedTreeNode, function () {
                _.forEach(relatedDisjoints, function (d) {
                  scope.entity.removeDisjoint(d);
                });
                scope.entity.unitOfMeasure = null;
              });
              return;
            }

            if (isRelatedDisjointsExist) {
              openConfirmChangesClassification(vm.translations['DIRECTIVE_ENTITY_CLASS_DISJOINT_REMOVE_CONFIRM'], scope.selectedTreeNode, scope.previousSelectedTreeNode, function () {
                _.forEach(relatedDisjoints, function (d) {
                  scope.entity.removeDisjoint(d);
                });
              });
              return;
            }

            if (isUnitOfMeasureDefined) {
              openConfirmChangesClassification(vm.translations['DIRECTIVE_ENTITY_CLASS_UOM_REMOVE_CONFIRM'], scope.selectedTreeNode, scope.previousSelectedTreeNode, function () {
                scope.entity.unitOfMeasure = null;
              });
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
          scope.selectClassification = function(classification) {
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
          scope.selectCompositeClassification = function () {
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
          scope.onClassificationControlTab = function (tab) {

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
          scope.isIntersectSelected = function(intersect) {
            return _.find(scope.selectedIntersects, function(disjoint) {
              return intersect.name === disjoint.name;
            });
          };

          /**
           * Handler of selection intersects
           * @param {{}} intersect Intersect object
           */
          scope.selectIntersect = function(intersect) {
            var index = _.findIndex(scope.selectedIntersects, function (i) {
                return intersect.name == i.name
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
          scope.isClassificationMode = function () {
            return scope.isSubclass() || scope.isInstance();
          };

          /**
           * Check if selected classification type is for consist of
           * @returns {boolean}
           */
          scope.isCompositeMode = function () {
            return scope.isComposite();
          };

          /**
           * Check if selected classification is subclass
           */
          scope.isSubclass = function() {
            return scope.classificationType === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
          };

          /**
           * Check if selected classification is instance
           */
          scope.isInstance = function() {
            return scope.classificationType === LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE;
          };

          /**
           * Check if selected classification is composite
           */
          scope.isComposite = function() {
            return scope.classificationType === LANGUAGE.ENTITY_CLASSIFICATION.COMPOSITE;
          };

          /**
           * Check on active classification control tab by key
           * @param {string} tab Name of tab or 'any' key
           * @returns {boolean}
           */
          scope.isClassificationControlTabActive = function (tab) {
              if (tab === 'any') {
                  return scope.activeControlTab === 'tree' || scope.activeControlTab === 'intersects' || scope.activeControlTab === 'uom';
              }
              return tab === scope.activeControlTab;
          };

          /**
           * Check on hierarchy tab disabling
           * @returns {boolean}
           */
          scope.isHierarchyTabDisabled = function () {
            return !scope.selectedTreeNode;
          };

          /**
           * Check on intersects tab disabling
           * @returns {boolean}
           */
          scope.isIntersectsTabDisabled = function () {
            return !scope.intersects || scope.intersects.length === 0;
          };

          /**
           * Classification type radio buttons enabled only for new classification
           * @returns {boolean}
           */
          scope.isClassificationTypeDisabled = function () {
              return !!scope.selectedClassification || scope.isCompositeEntitySelected;
          };

          /**
           * ConsistOf type radio button disabled if candidates less then 2
           * @returns {boolean}
           */
          scope.isConsistOfTypeDisabled = function () {
            return scope.consistOfCandidates.length < 2;
          };

          /**
           * Presentation of classification name
           * @param {{}} el Classification object
           * @returns {string}
           */
          scope.presentationClassification = function(el) {
            return (el.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS ? vm.translations['DIRECTIVE_ENTITY_CLASS_IS_SUBCLASS_OF_LABEL'] : vm.translations['DIRECTIVE_ENTITY_CLASS_IS_INSTANCE_OF_LABEL']) + UtilsService.getNameFromClassification(el.parent);
          };

          /**
           * Rule for check on selected classification
           * @param {{}} classification Classification object
           * @returns {boolean}
           */
          scope.isClassificationSelected = function(classification) {
            return scope.selectedClassification === classification;
          };

          /**
           * Presentation of composite name
           * @returns {string}
           */
          scope.presentationComposite = function() {
            return scope.entity.constituents.join(" ");
          };

          /**
           * Expand parent tree nodes and select current node
           */
          scope.openSelectedNode = function() {
            var expanded = [];

            function findNode(node, name) {
              if (node.name === name) {
                return node;
              }

              if (node.children && node.children.length > 0) {
                expanded.push(node);
                for (var i = 0; i < node.children.length; i++) {
                  var selection = findNode(node.children[i], name);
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
          scope.isUnitOfMeasureSelected = function(unit) {
            return scope.selectedUOM && angular.equals(scope.selectedUOM.name, unit.name);
          };

          /**
           * Handler of selection unit of measure in list
           * @param {{}} unit Selected UnitOfMeasure object
           */
          scope.selectUnitOfMeasure = function(unit) {
            scope.selectedUOM = {};
            scope.selectedUOM.name = unit.name;
            scope.selectedUOM.scaleFactor = '1.0';
          };

          /**
           * Check on unit of measures available
           * @returns {boolean}
           */
          scope.isUnitOfMeasureEnabled = function() {
            return scope.activeControlTab && scope.selectedTreeNode && scope.selectedTreeNode.name && isSubclassOfQuantifiedProperty(scope.selectedTreeNode.name);
          };

          /**
           * TODO move
           * Check on subclass of quantified property
           * @param {{}} classificationName Classification name
           * @returns {boolean}
           */
          function isSubclassOfQuantifiedProperty(classificationName) {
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
            LANGUAGE.EN.CLASSES[0].children[9].children[0].children[11].name === classificationName);
          }

          scope.initIntersectsList = function() {

            var subclasses = scope.entity.getParentClassifications().toWhichIsSubclass;

            _.forEach(subclasses, function(subclass) {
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
          function openConfirmRemoveDialog(message, additionalSubmit) {
            var modal = UtilsService.confirmDialog(vm.translations['DIRECTIVE_ENTITY_CLASS_CONFIRM_CHANGES_MESSAGE'], message);
            modal.result.then(function (confirm) {
              if (confirm) {
                additionalSubmit && additionalSubmit();
                scope.removeClassification(scope.selectedClassification);
                scope.selectedClassification = null;
                scope.activeControlTab = null;
              }
            });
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
          function openConfirmChangesClassification(message, newClassificationNode, oldClassificationNode, additionalConfirm) {
            var modal = UtilsService.confirmDialog(vm.translations['DIRECTIVE_ENTITY_CLASS_CONFIRM_CHANGES_MESSAGE'], message);
            modal.result.then(function (confirm) {
              if (confirm) {
                changeClassification(newClassificationNode, scope.selectedClassification);
                additionalConfirm && additionalConfirm();
                scope.activeControlTab = null;
                scope.previousSelectedTreeNode = null;
                scope.selectedClassification = null;
              } else {
                revertSelectedTreeNode(oldClassificationNode);
              }
            }, function () {
              revertSelectedTreeNode(oldClassificationNode);
            });
          }

          /**
           * TODO move
           * Function check if subtype classification is related with disjoints of current entity
           * @param {{}} classification Classification object
           * @param {[]} disjoints Array of disjoints
           * @returns {boolean}
           */
          function getRelatedDisjoints(classification, disjoints) {
            if (!disjoints) {
              return false;
            }
            return _.forEach(disjoints, function (disjoint) {
               return angular.equals(disjoint.parent, classification.parent);
            });
          }


          /**
           * Function create new classification
           * and init intersect list by updated classifications list
           * @param parentClassificationNode
           * @returns {null|Classification}
           */
          function createClassification(parentClassificationNode) {
            if (!validationNewClassification(parentClassificationNode)) {
              return null;
            }
            //add classification to entity
            var classification = new Classification(scope.entity, parentClassificationNode, scope.classificationType, scope.entity.name);
            ModelManager.addEntityToTree(scope.treedata[0], classification);
            scope.initIntersectsList();
            return classification;
          }

          /**
           * Remove classification from list
           * @param {Classification} classification Classification object
           */
          function removeClassification(classification) {
            _.remove(classification.getParent().children, function(c) {
              return c === classification;
            });

            _.remove(scope.entity.classifications, function(c) {
              return c === classification;
            });
          }

          /**
           * TODO move
           * Function change current classification
           * @param {{}|Classification} newClassificationTreeNode Classification tree node
           * @param {Classification} previousClassification Previous classification object
           */
          function changeClassification(newClassificationTreeNode, previousClassification) {
            removeClassification(previousClassification);
            createClassification(newClassificationTreeNode);
          }

          /**
           * TODO move
           * Validation of new selected classification
           * @param {{}|Classification} parentClassificationNode
           * @returns {boolean}
           */
          function validationNewClassification(parentClassificationNode) {
            if (scope.entity.isClassifiedAs(scope.classificationType, parentClassificationNode)) {
              UtilsService.error(vm.translations['DIRECTIVE_ENTITY_CLASS_TWICE_ERROR_MESSAGE']);
              return false;
            }

            var elementName = UtilsService.getNameFromClassification(parentClassificationNode);

            if (elementName === scope.entity.name) {
              UtilsService.error(vm.translations['DIRECTIVE_ENTITY_CLASS_SAME_ERROR_MESSAGE']);
              return false;
            }
            return true;
          }

          /**
           * TODO move
           * Function revert selected tree node to previous value
           * @param {{}} node previous value
           */
          function revertSelectedTreeNode(node) {
            scope.selectedTreeNode = node;
          }

          /**
           *
           * @returns {boolean}
           */
          scope.isAddConstituentsDisabled = function() {
            return (scope.selectedConstituents.length < 2);
          };

          /**
           * TODO
           */
          scope.onConfirmConstituents = function() {
            scope.entity.constituents = scope.selectedConstituents.slice();
            _.forEach(scope.selectedConstituents, function (item) {
                var candidate = _.find(consistOfCandidates, function (entity) {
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
          scope.isConstituentCandidateSelected = function(element) {
            return angular.isDefined(_.find(scope.selectedConstituents, function(lm) {
              return lm === element;
            }));
          };

          /**
           * TODO
           * @param element
           */
          scope.onConstituentCandidateSelected = function(element) {
            //remove from selected here

            var result = _.remove(scope.selectedConstituents, function(sm) {
              return sm === element;
            });

            if (result.length > 0) {
              //some thing was removed
              return;
            }

            scope.selectedConstituents.push(element);
          };

          //close modify area if we change classification tab
          scope.$watch('classificationType', function (newValue, oldValue) {
            if (newValue === oldValue) {
              return;
            }
            scope.activeControlTab = null;
          })
        }

        return {
            scope: {
                entity: '='
            },
            restrict: 'E',
            link: link,
            templateUrl: 'app/customizer/directive/entity-class.template.html'
        };
    });
})();
