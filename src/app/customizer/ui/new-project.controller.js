(function() {
    'use strict';

    angular.module('customizerApp')
        .controller('NewProjectController', function($rootScope, $scope, $uibModalInstance, SQLLexer, SQLParser, ModelManager, CONSTANTS) {

        var vm = this;         

        vm.sql = 'CREATE TABLE A(aColOne varchar(255), aColTwo int);' +
                 'CREATE TABLE B(bColOne varchar(255), bColTwo int);' +
                 'CREATE TABLE C(cColOne varchar(255), cColTwo int);';

            $scope.vm = vm;



            vm.onOkPressed = function() {
                var sqlLexer = new SQLLexer(vm.sql);
                sqlLexer.process();
                var tokens = sqlLexer.result;
                var sqlParser = new SQLParser(tokens);
                sqlParser.process();

                var dbModel = sqlParser.result;

                
                $uibModalInstance.close();
                $rootScope.$broadcast(CONSTANTS.APP.EVENT.DB_MODEL_INITIALIZED, dbModel);
                
            };

            vm.onCancelPressed = function() {
                $uibModalInstance.close();
            };
        });
})();