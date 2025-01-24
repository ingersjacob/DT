(function() {
    'use strict';

    angular.module('customizerApp')
        .controller('DefineEntityDependencyController', ['$scope', '$rootScope', '$translate', '$log', '$uibModalInstance', 'toastr', 'ModelManager',
            'UtilsService', 'CONSTANTS', 'LANGUAGE', 'defineEntityDependencyEvent', 'RelationshipService', DefineEntityDependencyController
        ])

    /**
     *      Controller for the dialogue that used to define connection between two entities
     *
     *      @object - from which entity connection starts. Instance of DBTableModelDrawableEntity.
     *      @subject - to which entity connection leads. Instance of DBTableModelDrawableEntity.
     */
    function DefineEntityDependencyController($scope, $rootScope, $translate, $log, $uibModalInstance, toastr, ModelManager,
        UtilsService, CONSTANTS, LANGUAGE, defineEntityDependencyEvent, RelationshipService) {

        var vm = this;

        vm.translations = {};

        $translate(['UI_DEFINE_ENTITY_DEPENDENCY_VARIATIONS_WARNING_MESSAGE']).then(function (translations) {
            vm.translations = translations;
        });

        //just save original objects
        vm.object = defineEntityDependencyEvent.object;
        vm.subject = defineEntityDependencyEvent.subject;

        var relationships = ModelManager.findRelationshipsForConnection(vm.object, vm.subject);
        vm.isCancelEnabled = relationships && relationships.length  > 0;

        vm.selections = [];

        $log.info('Defining relationships for object ' + vm.object.name + ' and subject : ' + vm.subject.name);

        vm.list = undefined;
        vm.relationships = undefined;
        $scope.vm = vm;

        function initBlocks() {
            vm.list = RelationshipService.initBlocks(vm.object, vm.subject);
            $log.info('initializing list : ' + vm.list);
            vm.relationships = vm.list.toJS();
            if (vm.relationships && vm.relationships.length === 0) {
                toastr.error(vm.translations['UI_DEFINE_ENTITY_DEPENDENCY_VARIATIONS_WARNING_MESSAGE'], 'warning');
                vm.isOkButtonDisabled = true;
            }
        }

        function initSelections() {
            var connectionRelationships = ModelManager.findRelationshipsForConnection(vm.object, vm.subject);
            for(var rIndex = 0; rIndex < vm.relationships.length; rIndex++) {
                for (var cIndex = 0; cIndex < connectionRelationships.length; cIndex++) {
                    if (connectionRelationships[cIndex].selections) {
                        for (var sIndex = 0; sIndex < connectionRelationships[cIndex].selections.length; sIndex++) {
                            if (vm.relationships[rIndex].text === connectionRelationships[cIndex].selections[sIndex].text) {
                                vm.relationships[rIndex].selected = true;
                                vm.selections.push(vm.relationships[rIndex]);
                            }
                        }
                    }
                }
            }
        }

        vm.isSelected = function(element) {
             var res = _.find(vm.selections, function(e) {
                return angular.equals(element.text, e.text) && angular.equals(element.id, e.id);
            });

            return angular.isDefined(res);
        };

        vm.onCancelPressed = function() {
             $uibModalInstance.close();
        };

        vm.onDeletePressed = function () {
            $rootScope.$broadcast(CONSTANTS.APP.EVENT.CONNECTION_REMOVED, { object: vm.object, subject: vm.subject });
            $uibModalInstance.close();
        };

        vm.onOkPressed = function() {
            $rootScope.$broadcast(CONSTANTS.APP.EVENT.CONNECTION_UPDATED, { object: vm.object, subject: vm.subject, selections: processSelections(vm.selections) });
            $uibModalInstance.close();
        };

        vm.onElementSelected = function(element) {
            if (angular.isDefined(element.selected) && element.selected) {
                 element.selected = false;
                 _.remove(vm.selections, function(e) {
                  return element.text === e.text && element.id === e.id;
                });
            } else {
                 element.selected = true; 
                 vm.selections.push(element);  
            }
        };

        function processSelections(selections) {
            var processedSelections = [];
            for(var index = 0; index < selections.length; index++) {
                var selection = {};
                selection.text = selections[index].text;
                selection.a05 = selections[index].a05;
                selection.type = selections[index].type;
                selection.swap = selections[index].swap;
                selection.prepositions = selections[index].prepositions;
                processedSelections.push(selection);
            }
            return processedSelections;
        }

        initBlocks();
        initSelections();

    }
})();
