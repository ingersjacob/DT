(function () {
    'use strict';

    var module = angular.module('customizerApp');
    module.controller('DefineColumnController', DefineColumnController);

    DefineColumnController.$inject = ['$scope', '$uibModalInstance', 'CONSTANTS', 'data'];

    function DefineColumnController($scope, $uibModalInstance, CONSTANTS, data) {

        $scope.data = data || {};
        $scope.data.types = CONSTANTS.DB.UI_TYPES;

        $scope.model = handleColumn($scope.data.column);

        $scope.settings = {};

        $scope.settings.numberOfDecimalsDisabled = numberOfDecimalDisabled($scope.model.type);

        $scope.actions = {};

        $scope.actions.selectType = function (type) {
            $scope.model.type = type;
            $scope.model.numberOfDecimals = '';
            $scope.settings.numberOfDecimalsDisabled = numberOfDecimalDisabled(type);
        };

        $scope.handlers = {};

        $scope.handlers.confirm = function () {
            $uibModalInstance.close(angular.copy($scope.model));
        };

        $scope.handlers.cancel = function () {
            $uibModalInstance.close();
        };

        function numberOfDecimalDisabled(type) {
            return type !== CONSTANTS.DB.TYPE.DECIMAL.toUpperCase() && type !== CONSTANTS.DB.TYPE.FLOAT.toUpperCase()
        }

        function handleColumn(column) {
            var localColumnModel = angular.copy(column);
            if (column.length.indexOf && column.length.indexOf(',') > -1) {
                var split = column.length.split(',');
                localColumnModel.length = +split[0];
                localColumnModel.numberOfDecimals = +split[1];
            }
            localColumnModel.length = +localColumnModel.length;
            return localColumnModel;
        }

    }

})();