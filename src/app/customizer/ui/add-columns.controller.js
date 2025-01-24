(function () {
    'use strict';

    var module = angular.module('customizerApp');
    module.controller('AddColumnsController', AddColumnsController);

    AddColumnsController.$inject = ['$rootScope', '$scope', '$uibModal', '$uibModalInstance', 'CONSTANTS', 'data', 'Column'];

    function AddColumnsController($rootScope, $scope, $uibModal, $uibModalInstance, CONSTANTS, data, Column) {

        var self = this;
        self.updated = [];

        data = data || {};

        $scope.model = {};

        $scope.model.creators = initCreators(data);
        $scope.model.tables = initTables(data);

        $scope.model.table = $scope.model.tables[0];
        $scope.model.creator = $scope.model.table.creator;
        $scope.model.columnName = '';

        $scope.actions = {};

        $scope.actions.selectCreator = function (creator) {
            $scope.model.creator = creator;
            $scope.model.tables = filterTablesByCreator(creator);
            $scope.model.table = $scope.model.tables[0];
        };

        $scope.actions.selectTable = function (table) {
            $scope.model.table = table;
        };

        $scope.actions.addColumn = function () {
            if (!$scope.model.table.columns) {
                $scope.model.table.columns = [];
            }
            $scope.model.table.columns.push(new Column($scope.model.columnName, CONSTANTS.DB.TYPE.VARCHAR.toUpperCase(), 128));
            $scope.model.columnName = '';
        };

        $scope.handlers = {};

        $scope.handlers.columnPresentation = function (column) {
            return column.name;
        };

        $scope.handlers.openDefineColumn = function (column) {
            var columnName = column.name;
            var modalInstance = $uibModal.open({
                animation: $scope.animationsEnabled,
                templateUrl: 'app/customizer/ui/define-column.template.html',
                controller: 'DefineColumnController',
                resolve: {
                    data: {
                        table: $scope.model.table.name,
                        creator: $scope.model.table.creator,
                        column: column
                    }
                }
            });

            modalInstance.result.then(function (column) {
                if (!column) return;

                if (!self.updated[$scope.model.table.name]) {
                    self.updated[$scope.model.table.name] = {};
                }
                column.length = column.numberOfDecimals ? column.length + ',' + column.numberOfDecimals : column.length;
                self.updated[$scope.model.table.name][columnName] = column;
            });
        };

        $scope.settings = {};

        $scope.settings.isDisabledAddButton = function () {
            return !$scope.model.columnName || _.find($scope.model.table.columns, function(column) {
                return $scope.model.columnName === column.name;
            });
        };

        $scope.form = {};

        $scope.form.confirm = function () {
            self.confirm();
        };

        $scope.form.cancel = function () {
            self.cancel();
        };

        self.confirm = function () {

            _.forEach(data.tables, function (table) {
                if (self.updated[table.name]) {
                    _.forEach(table.columns, function (column) {
                        var uc = self.updated[table.name][column.name];
                        if (uc) {
                            column.name = uc.name;
                            column.type = uc.type;
                            column.length = uc.length;
                        }
                    });
                }
            });

            $rootScope.$broadcast(CONSTANTS.APP.EVENT.DB_TABLE_UPDATED, data.tables);
            $uibModalInstance.close();
        };

        self.cancel = function () {
            $uibModalInstance.close();
        };

        function initCreators(data) {
            var creators = [];
            if (data.tables && data.tables.length > 0) {
                creators = _.map(data.tables, function (table) {
                    return table.creator;
                });
                creators = _.uniq(creators);
            }
            return creators;
        }

        function initTables(data) {
            var tables = [];
            if (data.tables && data.tables.length > 0) {
                var creator = data.tables[0].creator;
                tables = filterTablesByCreator(creator);
            }
            return tables;
        }

        function filterTablesByCreator(creator) {
            return _.filter(data.tables, function (table) {
                return table.creator == creator;
            })
        }

    }


})();