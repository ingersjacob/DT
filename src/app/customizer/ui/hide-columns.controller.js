(function() {
    'use strict';

    angular.module('customizerApp')
        .controller('HideColumnsController', ['$rootScope', '$scope', '$log', '$uibModalInstance', 'ModelManager', 
            'UtilsService', 'CONSTANTS', HideColumnsController
        ])


    function HideColumnsController($rootScope, $scope, $log, $uibModalInstance, ModelManager, UtilsService, CONSTANTS) {

        var vm = this;

        vm.table = angular.copy(ModelManager.getSelectedTable().entity);

        $scope.vm = vm;

        vm.onOkPressed = function() {
            var selectedTable = ModelManager.getSelectedTable().entity;
            UtilsService.shallowCopyTableObjects(vm.table, selectedTable);
            $uibModalInstance.close();
            $rootScope.$broadcast(CONSTANTS.APP.EVENT.DB_MODEL_CHANGED, {table : vm.table});
            
        };

        vm.onCancelPressed = function() {
            $uibModalInstance.close();
        };
       
        vm.toggleColumnHidden = function(column) {
            column.hidden = !column.hidden;
        };        
        vm.toggleColumnExcluded = function(column) {
            column.excluded = !column.excluded;
        };        
        vm.isHidden = function(column) {
            return column.hidden;
        };        
        vm.isExcluded = function(column) {
            return column.excluded;
        };

        vm.onResetHiddenColumnsPressed = function() {
            UtilsService.shallowCopyTableColumnsHiddenObjects(ModelManager.getSelectedTable().entity, vm.table);
        };        
        vm.onClearHiddenColumnsPressed = function() {
            _.forEach(vm.table.columns, function(column) {
                column.hidden = false;
            });
        };        
        vm.onResetExcludedColumnsPressed = function() {
            UtilsService.shallowCopyTableColumnsExcludedObjects(ModelManager.getSelectedTable().entity, vm.table);
        };        
        vm.onClearExcludedColumnsPressed = function() {
            _.forEach(vm.table.columns, function(column) {
                column.excluded = false;
            });
        };

    };


})();