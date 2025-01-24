(function() {
    'use strict';


    describe('NewProjectController test', function() {
        var sut;
        var ModelManagerPointer;
        var $uibModalInstance;
        var sqlLexer;
        var sqlParser;
        var dbModel;


        var ModelManager;

        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_$controller_, _SQLLexer_, _SQLParser_, ModelManager) {
                ModelManagerPointer = ModelManager;
                var $scope = {};
                dbModel = {hello : 'hello'};

                $uibModalInstance = {
                    close : function() {}
                };

                spyOn($uibModalInstance, 'close');


                ModelManagerPointer = ModelManager;

                _SQLParser_.prototype.process = function () {
                    this.result = dbModel;
                    return dbModel;
                }

                sut = _$controller_('NewProjectController', { $scope: $scope, $uibModalInstance : $uibModalInstance , 
                    ModelManager: ModelManagerPointer, SQLLexer : _SQLLexer_ });
            
                sqlLexer = sut.sqlLexer;
                sqlParser = sut.sqlParser;
            });
        });
       

        it('NewProjectController should close dialogie on cancel pressed', function() {
            sut.onCancelPressed();
            expect($uibModalInstance.close).toHaveBeenCalled();

        });        
        it('NewProjectController should process sql on ok pressed', function() {
            sut.onOkPressed();
            expect($uibModalInstance.close).toHaveBeenCalled();
        });


    });
})();