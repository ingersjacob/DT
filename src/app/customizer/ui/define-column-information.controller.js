 (function() {
    'use strict';

    angular.module('customizerApp')
        .controller('DefineColumnInformationController', ['$rootScope', '$scope', '$log', '$uibModalInstance', 'ModelManager', 
            'UtilsService', 'CONSTANTS', 'column', DefineColumnInformationController
        ])


    function DefineColumnInformationController($rootScope, $scope, $log, $uibModalInstance, ModelManager, UtilsService, CONSTANTS, column) {

        var vm = this;

        vm.column = angular.copy(column);

        //vm.columnName = initColumnName(vm.column.name, vm.column.caseConversion);

        vm.column.caseConversion = vm.column.caseConversion || CONSTANTS.DB.CONVERT_TO_DEFAULT;
        vm.convertCaseToModel = vm.column.caseConversion !== CONSTANTS.DB.CONVERT_TO_DEFAULT;

        vm.convertDisabled = vm.column.type.toLowerCase() !== CONSTANTS.DB.TYPE.CHAR && vm.column.type.toLowerCase() !== CONSTANTS.DB.TYPE.VARCHAR;

        $scope.vm = vm;

        vm.onConvertCaseToChanged = function() {

            if (vm.convertCaseToModel) {
                vm.column.caseConversion = CONSTANTS.DB.CONVERT_TO_UPPER;
                //vm.onUpperChosen();
            } else {
                vm.column.caseConversion = CONSTANTS.DB.CONVERT_TO_DEFAULT;
            }

        };

        // vm.onUpperChosen = function() {
        //     vm.columnName = vm.columnName.toUpperCase();
        // };
        //
        // vm.onLowerChosen = function() {
        //     vm.columnName = vm.columnName.toLowerCase();
        // };
        //
        // vm.onUpperInitialChosen = function() {
        //     vm.columnName = upInitialLetter(vm.columnName);
        // };

        vm.onExcludedChosen = function(value) {
            vm.column.excluded = value;
            
        };

        vm.onOkPressed = function() {
            UtilsService.shallowCopyColumnObjects(vm.column, column);

            $uibModalInstance.close();
            $rootScope.$broadcast(CONSTANTS.APP.EVENT.DB_COLUMN_UPDATED, {column: column});
        };

        vm.onCancelPressed = function() {
            $uibModalInstance.close();
        };

        // function upInitialLetter(word) {
        //     var tokens = word.split(' ');
        //     var result = '';
        //     var len = tokens.length;
        //
        //     _.forEach(tokens, function(token , i) {
        //         var firstLetter = token.charAt(0).toUpperCase();
        //         result += firstLetter + token.toLowerCase().substring(1, token.length);
        //
        //         if (i - (len -1)) {
        //             result += ' '
        //         }
        //     });
        //
        //     return result;
        // }

        // function initColumnName(word, caseConversation) {
        //     switch (caseConversation) {
        //         case CONSTANTS.DB.CONVERT_TO_UPPER:
        //             return word.toUpperCase();
        //         case CONSTANTS.DB.CONVERT_TO_INITIAL_UPPER:
        //             return upInitialLetter(word);
        //         case CONSTANTS.DB.CONVERT_TO_LOWER:
        //             return word.toLowerCase();
        //         default:
        //             return word;
        //     }
        // }

    };


})();