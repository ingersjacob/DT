(function() {
    'use strict';

    angular.module('customizerApp')
        .controller('SaveAsController', ['$rootScope', '$scope', 'ModelManager', 'UtilsService',  '$uibModalInstance', 'CONSTANTS', SaveAs])


    function SaveAs($rootScope, $scope, ModelManager, UtilsService, $uibModalInstance, CONSTANTS) {

        var vm = this;
        $scope.vm = vm;

        vm.filename = angular.isDefined(ModelManager.getFileName()) ? ModelManager.getFileName() : CONSTANTS.APP.DEFAULT_FILE_NAME;

        vm.onSavePressed = function() {
            ModelManager.setFileName(vm.filename);
            UtilsService.saveToFile(vm.filename);
            $uibModalInstance.close();
        };

        vm.onCancelPressed = function() {
            $uibModalInstance.close();
        };



    };
})();