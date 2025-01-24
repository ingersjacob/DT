(function() {
    'use strict';


    describe('CustomizerController test', function() {
        var sut;
        var ModelManagerPointer;
        var table;
        var $uibModalInstance;


        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_$controller_, ModelManager) {
                var $scope = {};
                var entity = {
                    'name': 'STAFF',
                    'columns': [
                        { 'name': 'column1' },
                        { 'name': 'column2' },
                        { 'name': 'column3' }
                    ]
                };
                table = {
                    entity : entity
                };

                $uibModalInstance = {
                    close: function() {}
                };
                spyOn($uibModalInstance, 'close');
                ModelManagerPointer = ModelManager;

                ModelManagerPointer.setSelectedTable(table);
                sut = _$controller_('HideColumnsController', { $scope: $scope, $uibModalInstance: $uibModalInstance, ModelManager: ModelManagerPointer });
            });
        });



        it('HideColumnsController should copy current selected table', function() {

            sut.table.name = 'test';
            expect(ModelManagerPointer.getSelectedTable()).not.toEqual(sut.table);

        });
        it('HideColumnsController should return right values if column is hedden', function() {
            var column = {};
            sut.toggleColumnHidden(column);
            expect(sut.isHidden(column)).toBeTruthy();
            sut.toggleColumnHidden(column);
            expect(sut.isHidden(column)).toBeFalsy();

        });
        it('HideColumnsController should return right values if column is excluded', function() {
            var column = {};
            sut.toggleColumnExcluded(column);
            expect(sut.isExcluded(column)).toBeTruthy();
            sut.toggleColumnExcluded(column);
            expect(sut.isExcluded(column)).toBeFalsy();

        });
        it('HideColumnsController should copy current selected table', function() {

            sut.table.name = 'test';
            sut.table.columns[0].hidden = true;
            sut.onResetHiddenColumnsPressed();
            expect(ModelManagerPointer.getSelectedTable().entity.columns[0].hidden).toEqual(sut.table.columns[0].hidden);

        });
        it('HideColumnsController should toggle columns hidden field', function() {
            var column = {};
            sut.toggleColumnHidden(column);
            expect(column.hidden).toBeTruthy();
            sut.toggleColumnHidden(column);
            expect(column.hidden).toBeFalsy();
        });
        it('HideColumnsController should reset state if excluded columns if onResetExcludedColumnsPressed called', function() {

            sut.table.name = 'test';
            sut.table.columns[0].excluded = true;
            sut.onResetExcludedColumnsPressed();
            expect(ModelManagerPointer.getSelectedTable().entity.columns[0].excluded).toEqual(sut.table.columns[0].excluded);

        });

        it('HideColumnsController should clear all columns from hidden state', function() {

            var table = {
                'name': 'STAFF',
                'columns': [
                    { 'name': 'column1', 'hidden': true },
                    { 'name': 'column2', 'hidden': false },
                    { 'name': 'column3', 'hidden': true }
                ]
            }

            var etalone = {
                'name': 'STAFF',
                'columns': [
                    { 'name': 'column1', 'hidden': false },
                    { 'name': 'column2', 'hidden': false },
                    { 'name': 'column3', 'hidden': false }
                ]
            }

            sut.table = table;
            sut.onClearHiddenColumnsPressed();
            expect(sut.table).toEqual(etalone);

        });
        it('HideColumnsController should clear all columns from excluded state', function() {

            var table = {
                'name': 'STAFF',
                'columns': [
                    { 'name': 'column1', 'excluded': true, 'hidden': true },
                    { 'name': 'column2', 'excluded': false },
                    { 'name': 'column3', 'excluded': true }
                ]
            }

            var etalone = {
                'name': 'STAFF',
                'columns': [
                    { 'name': 'column1', 'excluded': false, 'hidden': true },
                    { 'name': 'column2', 'excluded': false },
                    { 'name': 'column3', 'excluded': false }
                ]
            }

            sut.table = table;
            sut.onClearExcludedColumnsPressed();
            expect(sut.table).toEqual(etalone);

        });

        it('HideColumnsController.onOkPressed should apply changes on table to the real object', function() {
            sut.table.name = 'test';
            sut.onOkPressed();
            expect(ModelManagerPointer.getSelectedTable().entity).toEqual(sut.table);
            expect($uibModalInstance.close).toHaveBeenCalledWith();
        });
        it('HideColumnsController.onCancelPressed should close the model dialogue', function() {
            sut.onCancelPressed();
            expect($uibModalInstance.close).toHaveBeenCalled();
        });

    });
})();