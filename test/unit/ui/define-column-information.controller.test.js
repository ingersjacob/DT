(function() {
    'use strict';


    describe('DefineColumnInformationController test', function() {
        var sut;
        var ModelManagerPointer;
        var column;
        var $uibModalInstance;
        var CONSTANTS;
        


        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_$controller_, ModelManager, _CONSTANTS_) {
                
                CONSTANTS = _CONSTANTS_;
                var $scope = {};
                column = { 'name': 'column1', 'type': 'type' };
                $uibModalInstance = {
                    close : function() {}
                };
                spyOn($uibModalInstance, 'close');
                
                ModelManagerPointer = ModelManager;

                ModelManagerPointer.setSelectedColumn(column);
                sut = _$controller_('DefineColumnInformationController', { $scope: $scope, 
                    $uibModalInstance : $uibModalInstance , 
                    ModelManager: ModelManagerPointer,
                    column: column});
            });
        });
       

        it('DefineColumnInformationController should have convertCaseTo according to the column state', function() {
            

            expect(sut.convertCaseToModel).toBeFalsy();
        });

        it('DefineColumnInformationController should have own copy of the column', function() {
            sut.column.excluded = true;
            expect(ModelManagerPointer.getSelectedColumn()).not.toEqual(sut.column);
        });

        it('DefineColumnInformationController.onCancelPressed should close the model dialogue', function() {
            sut.onCancelPressed();
            expect($uibModalInstance.close).toHaveBeenCalled();
        });        
        it('DefineColumnInformationController.onCancelPressed should close the model dialogue', function() {
            sut.onCancelPressed();
            expect($uibModalInstance.close).toHaveBeenCalled();
        });
        it('DefineColumnInformationController.onOkPressed should apply changes on table to the real object', function() {
            sut.column.name = 'test';
            sut.onOkPressed();
            expect(ModelManagerPointer.getSelectedColumn()).toEqual(sut.column);
            expect($uibModalInstance.close).toHaveBeenCalledWith();
        }); 

        xit('DefineColumnInformationController must convert name of the column to uppercase if onUpperChosen called', function() {
            sut.onUpperChosen();
            expect(sut.column.name).toEqual('COLUMN1');
        });          
        xit('DefineColumnInformationController must convert name of the column to lowercase if onLowerChosen called', function() {
            sut.columnName = 'TEST';
            sut.onLowerChosen();
            expect(sut.column.name).toEqual('test');
        });         
        xit('DefineColumnInformationController must convert name of the column to upper initial if onUpperInitialChosen called', function() {
            sut.columnName = 'TEST mest';
            sut.onUpperInitialChosen();
            expect(sut.column.name).toEqual('Test Mest');
        });         
        it('DefineColumnInformationController must change excluded property if onExcludedChosen called', function() {
            sut.onExcludedChosen(true);
            expect(sut.column.excluded).toBeTruthy();            
            sut.onExcludedChosen(false);
            expect(sut.column.excluded).toBeFalsy();
        });         

        xit('DefineColumnInformationController must switch case strategy to default if onConvertCaseToChanged called ', function() {
            sut.column.caseConversion = CONSTANTS.DB.CONVERT_TO_LOWER;
            sut.convertCaseToModel = false;
            sut.onConvertCaseToChanged();
            expect(sut.column.caseConversion).toEqual(CONSTANTS.DB.CONVERT_TO_DEFAULT);
            expect(sut.column.name).toEqual('column1');
        });


    });
})();