(function() {
    'use strict';

    angular.module('customizerApp')
        .controller('AddEntityController', ['$rootScope', '$scope', '$log', '$uibModalInstance', 'ModelManager',
            'UtilsService', 'CONSTANTS', 'Entity', 'LANGUAGE', 'entity', 'ObjectUtilsService' , AddEntityController
        ])


    function AddEntityController($rootScope, $scope, $log, $uibModalInstance, ModelManager, UtilsService, CONSTANTS, Entity, LANGUAGE, entity, ObjectUtilsService) {

        var vm = this;
        $scope.vm = vm;

        vm.showTree = false;
        vm.classifications = [];
        vm.entity = entity || new Entity();
        vm.reservedEntity = null;
        vm.selected = 'summary';

        if (!entity) {
            vm.entity.type = LANGUAGE.WORD_TYPE.NOUN;
            vm.selected = 'name'
        }

        /**
        *   Will prepare all elements that was changed or created and fire an event.
        *   Will fire CONSTANTS.APP.EVENT.ENTITY_UPDATED if antity was updated or
        *   CONSTANTS.APP.EVENT.ENTITY_ADDED if it was created.
        */
        vm.onOkPressed = function() {
            ModelManager.setSelectedEntity(vm.entity);

            if (entity) {
                $rootScope.$broadcast(CONSTANTS.APP.EVENT.ENTITY_UPDATED);
            } else {
                $rootScope.$broadcast(CONSTANTS.APP.EVENT.ENTITY_ADDED);
            }

            $uibModalInstance.close();
        };

        vm.onRemovePressed = function() {

            if (angular.isDefined(vm.entity)) {
                ModelManager.removeRelationshipsForEntity(vm.entity);
                
                angular.copy(vm.entity, vm.reservedEntity);
                ModelManager.setSelectedEntity(vm.entity);
                ModelManager.removeEntityFromGlobalTree(vm.entity);
            } else {
                ModelManager.setSelectedEntity(vm.reservedEntity);
                ModelManager.removeEntityFromGlobalTree(vm.reservedEntity);
            }

            $rootScope.$broadcast(CONSTANTS.APP.EVENT.ENTITY_REMOVED);

            $uibModalInstance.close();
        };

        vm.isSyntaxDisabled = function () {
            return  (vm.isAddingNew() && ( vm.entityIsNotPrefilled() || vm.reservedEntity.terms.length == 0) )
            || (!vm.isAddingNew() && (angular.isUndefined(vm.entity.name) || vm.entity.terms.length == 0 || vm.entity.terms[0].type === LANGUAGE.WORD_TYPE.PROPER_NAME));
        };

        vm.isSQLDisabled = function () {
            return vm.entityIsNotPrefilled() || vm.entity.isComposite();
        };

        vm.isAddingNew = function() {
            return angular.isUndefined(vm.entity);
        };

        vm.isSummarySelected = function() {
            return vm.selected === 'summary';
        };
        vm.isNameSelected = function() {
            return vm.selected === 'name';
        };
        vm.isClassSelected = function() {
            return vm.selected === 'class';
        };
        vm.isTermSelected = function() {
            return vm.selected === 'term';
        };
        vm.isSyntaxSelected = function() {
            return vm.selected === 'syntax';
        };
        vm.isSQLSelected = function() {
            return vm.selected === 'sql';
        };
        vm.selectSummary = function() {
            if (vm.entityIsNotPrefilled()) {
                return;
            }
            return vm.selected = 'summary';
        };
        vm.selectName = function() {
            return vm.selected = 'name';
        };
        vm.selectClass = function() {
            if (vm.entityIsNotPrefilled()) {
                return;
            }
            return vm.selected = 'class';
        };
        vm.selectTerm = function() {
            if (vm.entityIsNotPrefilled()) {
                return;
            }
            return vm.selected = 'term';
        };
        vm.selectSyntax = function() {
            if (vm.isSyntaxDisabled()) {
                return;
            }
            return vm.selected = 'syntax';
        };
        vm.selectSQL = function() {
            if (vm.isSQLDisabled()) {
                return;
            }
            return vm.selected = 'sql';
        };
        vm.entityIsNotPrefilled = function() {
            return !!!(vm.entity.name);
        }
    };
})();