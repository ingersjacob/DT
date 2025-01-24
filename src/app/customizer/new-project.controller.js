(function() {
    'use strict';


    angular.module('customizerApp')
        .controller('NewProjectController', function($rootScope, $scope, $log, $uibModalInstance, ModelManager, UtilsService, CONSTANTS) {

            var vm = this;

            $scope.vm = vm;

            vm.sql = 'CREATE TABLE awesometable ()';

            $scope.parse = function() {
                
            };

            $scope.cancel = function() {
                $uibModalInstance.dismiss('cancel');
            };
        });
})();