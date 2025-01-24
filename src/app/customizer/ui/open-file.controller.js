(function() {
    'use strict';

    angular.module('customizerApp')
        .controller('OpenFileController', ['$rootScope', '$scope', '$log', '$window', 'CONSTANTS', '$uibModalInstance', OpenFileController])


    function OpenFileController($rootScope, $scope, $log, $window, CONSTANTS, $uibModalInstance) {

        var vm = this;
        $scope.vm = vm;

        vm.content = "";

        var fileName;

        vm.readFile = function(filepath) {
        	var reader = new FileReader();
            reader.onload = function(e) {
                $uibModalInstance.close();
                $rootScope.$broadcast(CONSTANTS.APP.EVENT.FILE_READ, fileName, e.target.result);
            }; //end onload()
            fileName = filepath.files[0].name;
            reader.readAsText(filepath.files[0]);
            return true;
        };

        $scope.cancel = function () {
            $uibModalInstance.close();
        };

        $window.readFile = vm.readFile;

    };
})();