(function() {
    'use strict';


    describe('AddEntityController test', function() {
        var sut;
        var sutNoInstance;
        var ModelManagerPointer;
        var UtilsService;
        var column;
        var $uibModalInstance;
        var CONSTANTS;
        var $scopeNoInstance;
        var $scope;
        var entity;


        var LANGUAGE;
        var Entity;
        var ModelManager;



        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_$rootScope_, _$controller_,
                _CONSTANTS_, _LANGUAGE_, _ModelManager_, _Entity_, _UtilsService_) {
                UtilsService = _UtilsService_;


                ModelManager = _ModelManager_;
                LANGUAGE = _LANGUAGE_;
                Entity = _Entity_;
                CONSTANTS = _CONSTANTS_;

                $scopeNoInstance = _$rootScope_.$new();
                $scope = _$rootScope_.$new();
                $uibModalInstance = {
                    close: function() {}
                };

                spyOn($scope, '$broadcast');
                spyOn($scopeNoInstance, '$broadcast');
                spyOn($uibModalInstance, 'close');
                spyOn(ModelManager, 'addToLanguageModel');
                spyOn(ModelManager, 'setSelectedEntity');


                entity = new Entity('somename');

                sut = _$controller_('AddEntityController', {
                    $rootScope: $scope,
                    $scope: $scope,
                    $uibModalInstance: $uibModalInstance,
                    ModelManager: ModelManager,
                    entity: entity
                });
                sutNoInstance = _$controller_('AddEntityController', {
                    $rootScope: $scopeNoInstance,
                    $scope: $scopeNoInstance,
                    $uibModalInstance: $uibModalInstance,
                    ModelManager: ModelManager,
                    entity: undefined
                });
            });
        });


        it('Entity is prefilled when a name given to entity', function() {
            expect(sutNoInstance.entityIsNotPrefilled()).toBeTruthy();
            sutNoInstance.entity.name = 'name';
            expect(sutNoInstance.entityIsNotPrefilled()).toBeFalsy();
        });

        it('AddEntityController syntax must be enabled only if entity is prefilled and a term added to it', function() {
            expect(sutNoInstance.isSyntaxDisabled()).toBeTruthy();

            sutNoInstance.entity.name = 'name';
            expect(sutNoInstance.isSyntaxDisabled()).toBeTruthy();
            sutNoInstance.entity.name = undefined;

            sutNoInstance.entity.terms = [];
            sutNoInstance.entity.terms.push('');

            expect(sutNoInstance.isSyntaxDisabled()).toBeTruthy();

            sutNoInstance.entity.name = 'name';

            sutNoInstance.entity.terms = [];
            sutNoInstance.entity.terms.push({ type: LANGUAGE.WORD_TYPE.NOUN });

            expect(sutNoInstance.isSyntaxDisabled()).toBeFalsy();

            sutNoInstance.entity.name = 'name';

            sutNoInstance.entity.terms = [];
            sutNoInstance.entity.terms.push({ type: LANGUAGE.WORD_TYPE.PROPER_NAME });

            expect(sutNoInstance.isSyntaxDisabled()).toBeTruthy();


            expect(sut.isSyntaxDisabled()).toBeTruthy();

            sut.entity.name = 'name';
            expect(sut.isSyntaxDisabled()).toBeTruthy();
            sut.entity.name = undefined;

            sut.entity.terms = [];
            sut.entity.terms.push('');

            expect(sut.isSyntaxDisabled()).toBeTruthy();

            sut.entity.name = 'name';

            sut.entity.terms = [];
            sut.entity.terms.push('');

            expect(sut.isSyntaxDisabled()).toBeFalsy();




        });

        it('AddEntityController should not react if no entity name is given and selectClass or others clicked', function() {
            sutNoInstance.selectName();
            sutNoInstance.selectClass();
            expect(sutNoInstance.isNameSelected()).toBeTruthy();
            sutNoInstance.selectSyntax();
            expect(sutNoInstance.isNameSelected()).toBeTruthy();
        });

        it('AddEntityController should set reserved entity as current and add it to the model on OK pressed', function() {
            sutNoInstance.entity.field = 'changedvalue';
            sutNoInstance.onOkPressed();
            expect(sutNoInstance.entity).not.toEqual(entity);
            expect(ModelManager.setSelectedEntity).toHaveBeenCalledWith(sutNoInstance.entity);
            expect($scopeNoInstance.$broadcast).toHaveBeenCalledWith(CONSTANTS.APP.EVENT.ENTITY_ADDED);
            expect($uibModalInstance.close).toHaveBeenCalled();
        });
        it('AddEntityController should create a new Entity instance and set name view as defult if no instance provided', function() {
            expect(sutNoInstance.entity).toBeDefined();
            expect(sutNoInstance.entity).not.toEqual(entity);
            expect(sutNoInstance.entity.type).toEqual(LANGUAGE.WORD_TYPE.NOUN);
            expect(sutNoInstance.isNameSelected()).toBeTruthy();

        });
        it('AddEntityController should copy  Entity instance and set summary view as defult if  provided', function() {
            expect(sut.entity).toEqual(entity);
            expect(sut.isSummarySelected()).toBeTruthy();

        });
        it('AddEntityController SQL must be disabled if the entity is a composite', function() {
            expect(sutNoInstance.isSQLDisabled()).toBeTruthy();

            var entity1 = new Entity('entity1');
            var entity2 = new Entity('entity2');

            entity1.sql = 'sql';
            entity2.sql = 'sql';

            sutNoInstance.entity.name = 'entity-name';

            expect(sutNoInstance.isSQLDisabled()).toBeFalsy();

            sutNoInstance.entity.constituents = [entity1, entity2];

            expect(sutNoInstance.isSQLDisabled()).toBeTruthy();
        });

        it('AddEntityController should remove entity relationships if removed', function() {

            var connectedEntity = new Entity('connected');

            ModelManager.addRelationship(entity, connectedEntity);

            sut.onRemovePressed();

            expect(ModelManager.getRelationships().length).toEqual(0);



        });

    });
})();