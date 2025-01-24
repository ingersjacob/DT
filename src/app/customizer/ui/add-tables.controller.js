(function () {
    'use strict';

    angular.module('customizerApp')
        .controller('AddTablesController', ['$rootScope', '$scope', '$uibModalInstance', 'Table', 'CONSTANTS', 'data', AddTablesController]);


    function AddTablesController($rootScope, $scope, $uibModalInstance, Table, CONSTANTS, data) {

        var self = this;

        self.temp = {};

        $scope.data = {};

        $scope.data.tables = data.tables || [];

        $scope.data.presentation = function (table) {
            return (table.creator ? table.creator + '.' : '') + table.name;
        };

        $scope.model = {};
        $scope.model.selected = null;
        $scope.model.selections = null;

        $scope.settings = {};

        $scope.settings.isDisabledAddButton = function () {
            return !$scope.model.selected || !$scope.model.selected.name || !$scope.model.selected.creator || _.find($scope.data.tables, function(table) {
                return $scope.model.selected.name === table.name && $scope.model.selected.creator === table.creator;
            });
        };

        $scope.handlers = {};

        $scope.handlers.onAddTablePressed = function () {
            var newTable = new Table($scope.model.selected.name, [], $scope.model.selected.creator);
            $scope.data.tables.push(newTable);
            $scope.model.selected.name = '';
            $scope.model.selected.creator = '';
        };

        $scope.handlers.selectTable = function (table) {
            if ($scope.model.selected === table) {
                $scope.model.selected = null;
                self.temp.tablesExceptSelected = [];
                return;
            }
            $scope.model.selected = table;
            self.temp.tablesExceptSelected = _.filter(data.tables, function (t) {
                return t !== table;
            });
        };

        $scope.handlers.removeTable = function (table) {
            if ($scope.model.selected === table) {
                $scope.model.selected = {};
            }
            _.remove($scope.data.tables, function(selected) {
                return selected === table;
            });
        };

        $scope.handlers.selectionRule = function (item) {
          return item == $scope.model.selected;
        };

        $scope.form = {};

        $scope.form.confirm = function () {
            $scope.model.selected = null;
            $rootScope.$broadcast(CONSTANTS.APP.EVENT.DB_TABLE_ADDED, $scope.data.tables);
            $uibModalInstance.close();
        };

        $scope.form.cancel = function () {
            $scope.model.selected = null;
            $uibModalInstance.close();
        };

        function init() {
            $scope.model.selected = null;
            $scope.model.selections = null;
        }

        init();

        $scope.$watch('model.selected', function (newVal) {
            if (newVal) {
                var exist = _.find(self.temp.tablesExceptSelected, function (t) {
                    return t.name === newVal.name && t.creator === newVal.creator;
                });
               $scope.form.hasError = !!exist;
            }

        }, true)

    }


})();