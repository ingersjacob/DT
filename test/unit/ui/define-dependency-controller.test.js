(function() {
    'use strict';


    describe('DefineDependencyController test', function() {
        var sut;
        var sutExistingConnection;
        var CONSTANTS;
        var LANGUAGE;
        var ModelManagerPointer;
        var $uibModalInstance;
        var object;
        var subject;
        var $rootScope;
        var UtilsService;
        var connection;
        var dtdeExistingLink;

        var ModelManager;

        var DefineTableDependencyEvent;

        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_$rootScope_, _$controller_, ModelManager, _CONSTANTS_, _UtilsService_, _LANGUAGE_, _DefineTableDependencyEvent_, _Column_, _Table_) {
                DefineTableDependencyEvent = _DefineTableDependencyEvent_; 
                UtilsService = _UtilsService_;
                CONSTANTS = _CONSTANTS_;
                ModelManagerPointer = ModelManager;
                LANGUAGE = _LANGUAGE_;
                $rootScope = _$rootScope_;
                var $scope = {
                };

                var col1 = new _Column_('objCol1', 'int');
                var col2 = new _Column_('objCol2');
                var col3 = new _Column_('objCol3');                

                var col4 = new _Column_('objCol4', 'varchar');
                var col5 = new _Column_('objCol5');
                var col6 = new _Column_('objCol6');

                object = new _Table_('obj', [col1, col2, col3]);                
                subject = new _Table_('subj', [col4, col5, col6]);                


                var connection = {
                    object : object,
                    subject : subject
                };

                $uibModalInstance = {
                    close: function() {}
                };

                spyOn($uibModalInstance, 'close');
                spyOn($rootScope, '$broadcast');
                spyOn(UtilsService, 'filterCompatibleColumnsByType');


                ModelManagerPointer = ModelManager;

                var dtde = new _DefineTableDependencyEvent_(object, subject);
                dtdeExistingLink = new _DefineTableDependencyEvent_(object, subject, col1, col5, true, true, 'some type');


                sut = _$controller_('DefineDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    ModelManager: ModelManagerPointer,
                    UtilsService: UtilsService,
                    defineTableDependencyEvent : dtde
                });                
                sutExistingConnection = _$controller_('DefineDependencyController', {
                    $rootScope: $rootScope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    ModelManager: ModelManagerPointer,
                    defineTableDependencyEvent : dtdeExistingLink,
                    UtilsService: UtilsService
                });
            });
        });
        it('DefineDependencyController should copy the state of incomming event', function() {
            expect(sutExistingConnection.objectTable).toEqual(dtdeExistingLink.object);
            expect(sutExistingConnection.subjectTable).toEqual(dtdeExistingLink.subject);
            expect(sutExistingConnection.objectColumn).toEqual(dtdeExistingLink.from);
            expect(sutExistingConnection.subjectColumn).toEqual(dtdeExistingLink.to);
            expect(sutExistingConnection.isJoin).toEqual(dtdeExistingLink.isJoin);
            expect(sutExistingConnection.isInclusion).toEqual(dtdeExistingLink.isInclusion);
            expect(sutExistingConnection.type).toEqual(dtdeExistingLink.type);
            expect(sutExistingConnection.isExistingLink).toBeTruthy();

            expect(sut.isExistingLink).toBeFalsy();

        });          
        it('DefineDependencyController filter subject columns depending on obects column', function() {
            sut.onObjectColumnSelected(object.columns[0]);
            expect(UtilsService.filterCompatibleColumnsByType).toHaveBeenCalledWith('int', subject.columns);
        });        
        it('DefineDependencyController should switch object columns to subject if onObjectTableSelected called', function() {
            sut.objectColumn = {};
            sut.subjectColumns = {};
            sut.onObjectTableSelected(subject);
            expect(sut.objectTable.columns  === subject.columns).toBeTruthy();
            expect(sut.objectColumn).not.toBeDefined();
            expect(sut.subjectColumns).toEqual(sut.subjectTable.columns); //reset subject columns

        });        
        it('DefineDependencyController should switch subject columns to subject if onSubjectTableSelected called', function() {
            sut.subjectColumn = {};
            sut.objectColumns = {};
            sut.onSubjectTableSelected(object);
            expect(sut.subjectTable.columns  === object.columns).toBeTruthy();
            expect(sut.subjectColumn).not.toBeDefined();
            expect(sut.objectColumns).toEqual(sut.objectTable.columns); //reset subject columns

        });
        it('DefineDependencyController should save subject and object ', function() {
            expect(sut.object).toEqual(object);
            expect(sut.subject).toEqual(subject);

        });
        it('DefineDependencyController should set selected column on onObjectColumnSelected called ', function() {
            var selected = {};
            sut.onObjectColumnSelected(selected);
            expect(sut.objectColumn).toEqual(selected);
        });
        it('DefineDependencyController should set selected column on onSubjectColumnSelected called ', function() {
            var selected = {};
            sut.onSubjectColumnSelected(selected);
            expect(sut.subjectColumn).toEqual(selected);
        });        
        it('DefineDependencyController must disable OK button in some states ', function() {
            expect(sut.isOkButtonEnabled()).toBeFalsy();

            sut.objectColumn = {};
            sut.subjectColumn = undefined;

            expect(sut.isOkButtonEnabled()).toBeFalsy();

            sut.objectColumn = undefined;
            sut.subjectColumn = {};

            expect(sut.isOkButtonEnabled()).toBeFalsy();

            sut.objectColumn = {};
            sut.subjectColumn = {};
            sut.isJoin = true;

            expect(sut.isOkButtonEnabled()).toBeTruthy();

        });
        xit('DefineDependencyController.isToRemoveLink shows if a link must be removed', function() {

            expect(sut.isToRemoveLink()).toBeFalsy();

            sut.isJoin = false;
            sut.isInclusion = false;

            expect(sut.isToRemoveLink()).toBeFalsy();

            sutExistingConnection.isJoin = false;
            sutExistingConnection.isInclusion = false;

            expect(sutExistingConnection.isToRemoveLink()).toBeTruthy();

        });
        it('DefineDependencyController.onOkPressed should broadcast event with selected objects', function() {

            var object = {};
            var subject = {};
            var from = {};
            var to = {};

            var ev = new DefineTableDependencyEvent(object, subject, from, to, true, false, LANGUAGE.DEPENDENCY.SUBSET);

            sut.objectTable = object;
            sut.subjectTable = subject;
            sut.objectColumn = from;
            sut.subjectColumn = to;
            sut.type = LANGUAGE.DEPENDENCY.SUBSET;
            sut.isJoin = true;
            sut.isInclusion = false;

            sut.onOkPressed();
            expect($rootScope.$broadcast).toHaveBeenCalledWith(CONSTANTS.APP.EVENT.COLUMNS_CONNECTED, ev);
            expect($uibModalInstance.close).toHaveBeenCalled();
        });         
        it('DefineDependencyController.onOkPressed should broadcast update event with selected values', function() {

            var object = {};
            var subject = {};
            var from = {};
            var to = {};

            var ev = new DefineTableDependencyEvent(object, subject, from, to, true, false, LANGUAGE.DEPENDENCY.SUBSET);

            sut.objectTable = object;
            sut.subjectTable = subject;
            sut.objectColumn = from;
            sut.subjectColumn = to;
            sut.type = LANGUAGE.DEPENDENCY.SUBSET;
            sut.isJoin = true;
            sut.isInclusion = false;
            sut.isExistingLink = false;

            sut.onOkPressed();
            expect($rootScope.$broadcast).toHaveBeenCalledWith(CONSTANTS.APP.EVENT.COLUMNS_CONNECTED, ev);
            expect($uibModalInstance.close).toHaveBeenCalled();
        });        

        it('DefineDependencyController.onDeletePressed should broadcast event with link to remove.', function() {

            var object = {};
            var subject = {};
            var from = {};
            var to = {};

            var ev = new DefineTableDependencyEvent(object, subject, from, to);

            sut.objectTable = object;
            sut.subjectTable = subject;
            sut.objectColumn = from;
            sut.subjectColumn = to;
            sut.type = LANGUAGE.DEPENDENCY.SUBSET;
            sut.isJoin = true;
            sut.isInclusion = false;

            sut.onDeletePressed();
            expect($rootScope.$broadcast).toHaveBeenCalledWith(CONSTANTS.APP.EVENT.CONNECTION_REMOVED, ev);
            expect($uibModalInstance.close).toHaveBeenCalled();
        });
        it('DefineDependencyController.onCancelPressed should close the model dialogue', function() {
            sut.onCancelPressed();
            expect($uibModalInstance.close).toHaveBeenCalled();
        });
    });
})();