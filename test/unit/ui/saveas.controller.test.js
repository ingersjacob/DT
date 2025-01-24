(function() {
    'use strict';


    describe('SaveAs controller test', function() {
        var sut;
        var ModelManager;
        var UtilsService;
        var $uibModalInstance;
        var CONSTANTS;


        var ModelManager;

        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_$controller_, _ModelManager_, _UtilsService_, _CONSTANTS_) {
                ModelManager = ModelManager;
                CONSTANTS = _CONSTANTS_;
                UtilsService = _UtilsService_;

                var $scope = {};

                $uibModalInstance = {
                    close : function() {}
                };

                spyOn($uibModalInstance, 'close');
                spyOn(UtilsService, 'saveToFile');

                ModelManager = _ModelManager_;

                sut = _$controller_('SaveAsController', { $rootScope: $scope, $scope : $scope, $uibModalInstance : $uibModalInstance , 
                    ModelManager: ModelManager, CONSTANTS : CONSTANTS, UtilsService : UtilsService});
            });
        });
       

        it('SaveAs must save Unititled file if no name to file given', function() {
            sut.onSavePressed();

            expect(UtilsService.saveToFile).toHaveBeenCalledWith(CONSTANTS.APP.DEFAULT_FILE_NAME);
            expect($uibModalInstance.close).toHaveBeenCalled();
            expect(ModelManager.getFileName()).toEqual(CONSTANTS.APP.DEFAULT_FILE_NAME);
        });         
        it('SaveAs must save file with given name', function() {
            sut.filename = 'somefile'
            sut.onSavePressed();

            expect(UtilsService.saveToFile).toHaveBeenCalledWith(sut.filename);
            expect($uibModalInstance.close).toHaveBeenCalled();
            expect(ModelManager.getFileName()).toEqual(sut.filename);
            
            
        });         
        it('SaveAs must close dialogue if cancel pressed', function() {

            sut.onCancelPressed();
            expect($uibModalInstance.close).toHaveBeenCalled();

        });         
        it('SaveAs if no name was given, the default name applied', function() {
            expect(sut.filename).toEqual(CONSTANTS.APP.DEFAULT_FILE_NAME);
        });        
    });
})();