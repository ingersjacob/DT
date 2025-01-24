(function() {
    'use strict';

    angular.module('customizerApp')
        .controller('DefineDependencyController', ['$rootScope', '$scope', '$log', '$uibModalInstance', 'ModelManager',
            'UtilsService', 'CONSTANTS', 'LANGUAGE', 'DefineTableDependencyEvent', 'defineTableDependencyEvent', DefineDependencyController
        ])

    /**
     *      Controller för the dialogue that used to define connection between two db columns 
     *           
     *      @object - from which column connection starts. Instance of DBTableModelDrawableEntity.
     *      @subject - to which column connection leads. Instance of DBTableModelDrawableEntity.
     *      @connection - existing connection. Used to prefill the dialogue with existing connection.Instance of DBTableDrawableLink.
     */
    function DefineDependencyController($rootScope, $scope, $log, $uibModalInstance, ModelManager,
        UtilsService, CONSTANTS, LANGUAGE, DefineTableDependencyEvent, defineTableDependencyEvent) {

        var vm = this;

        //just save original objects
        vm.object = defineTableDependencyEvent.object;
        vm.subject = defineTableDependencyEvent.subject;

        vm.objectTable = defineTableDependencyEvent.object;
        vm.subjectTable = defineTableDependencyEvent.subject;

        vm.objectColumn = defineTableDependencyEvent.from;
        vm.subjectColumn = defineTableDependencyEvent.to;

        vm.isExistingLink = angular.isDefined(defineTableDependencyEvent.from) && angular.isDefined(defineTableDependencyEvent.to);

        vm.objectColumns = vm.object.columns;
        vm.subjectColumns = vm.subject.columns;

        vm.type = defineTableDependencyEvent.type ? defineTableDependencyEvent.type : LANGUAGE.DEPENDENCY.SUBSET;

        vm.isJoin = defineTableDependencyEvent.isJoin;
        vm.isInclusion = defineTableDependencyEvent.isInclusion;

        $scope.vm = vm;

        vm.onDeletePressed = function() {
            var ev = new DefineTableDependencyEvent(vm.objectTable, vm.subjectTable, vm.objectColumn, vm.subjectColumn);
            $uibModalInstance.close();
            $rootScope.$broadcast(CONSTANTS.APP.EVENT.CONNECTION_REMOVED, ev);
        };

        vm.onOkPressed = function() {
            var ev = new DefineTableDependencyEvent(vm.objectTable, vm.subjectTable, vm.objectColumn, vm.subjectColumn, vm.isJoin, vm.isInclusion, vm.type);
            $uibModalInstance.close();
            $rootScope.$broadcast(CONSTANTS.APP.EVENT.COLUMNS_CONNECTED, ev);
        };

        vm.onObjectTableSelected = function(table) {
            vm.objectTable = table;
            vm.objectColumns = table.columns;
            vm.objectColumn = undefined;
            vm.subjectColumns = vm.subjectTable.columns;
        };

        vm.onSubjectTableSelected = function(table) {
            vm.subjectTable = table;
            vm.subjectColumns = table.columns;
            vm.subjectColumn = undefined;
            vm.objectColumns = vm.objectTable.columns;
        };

        vm.onObjectColumnSelected = function(column) {
            vm.objectColumn = column;
            vm.subjectColumns = UtilsService.filterCompatibleColumnsByType(column.type, vm.subjectTable.columns);
        };

        vm.onSubjectColumnSelected = function(column) {
            vm.subjectColumn = column;
            vm.objectColumns = UtilsService.filterCompatibleColumnsByType(column.type, vm.objectTable.columns);
        };

        vm.onCancelPressed = function() {
            $uibModalInstance.close();
        };

        vm.isOkButtonEnabled = function() {
            return vm.objectColumn && vm.subjectColumn && (vm.isJoin || vm.isInclusion);

        };
    };
})();