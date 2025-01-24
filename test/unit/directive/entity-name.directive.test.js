(function() {
    'use strict';

    describe('entity name test', function() {
        var $compile,
            $rootScope;
        var $newEntityScope;
        var sut;
        var directive;
        var element;
        var elementNew;
        var entity;
        var newEntity;
        var ModelManager;
        var LANGUAGE;


        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_$compile_, _$rootScope_, _ModelManager_, _LANGUAGE_) {
                $compile = _$compile_;
                $rootScope = _$rootScope_;
                $newEntityScope = _$rootScope_.$new();
                ModelManager = _ModelManager_;
                LANGUAGE = _LANGUAGE_;

                entity = {
                    entity : {
                        name : 'some entity'
                    }
                };

                newEntity = {};

                ModelManager.setLanguageModel([entity]);

                $rootScope.entity = entity;
                $newEntityScope.entity = newEntity;
                element = $compile(' <entity-name entity="entity" />')($rootScope);
                elementNew = $compile(' <entity-name entity="entity" />')($newEntityScope);
                $rootScope.$digest();
                $newEntityScope.$digest();
            });
        });

        it('Directive should set entity to directive', function() {
            expect(entity.name).toEqual(element.isolateScope().name);
            expect(elementNew.isolateScope().name).toBeUndefined();
        });        

        it('Directive should check entity for name duplicates on name changed and set name to the entity', function() {
            element.isolateScope().name = 'namechanged';
            element.isolateScope().onNameChanged();
            expect(entity.name).toEqual(element.isolateScope().name);
        });

        it('Directive should check entity for name duplicates on name changed and NOT set name to the entity if such name exists', function() {
            element.isolateScope().name = entity.entity.name;
            element.isolateScope().onNameChanged();
            expect(element.isolateScope().isNameExists).toEqual(true);
            expect(entity.name).not.toEqual(element.isolateScope().name);
        });

        it('Directive should check entity for name duplicates on name changed and NOT set name to the entity if the name the same as one of the basic classes', function() {
            var classNameList = [LANGUAGE.EN.CLASSES[0].name, LANGUAGE.EN.CLASSES[0].children[0].name];
            for(var i = 0; i < classNameList.length; i++) {
                element.isolateScope().name = classNameList[i];
                element.isolateScope().onNameChanged();
                expect(element.isolateScope().isNameExists).toEqual(true);
                expect(entity.name).not.toEqual(element.isolateScope().name);
            }
        });

        it('Directive should check entity for name duplicates with case insensitive on name changed and NOT set name to the entity if such name exists', function() {
            element.isolateScope().name = entity.entity.name.toUpperCase();
            element.isolateScope().onNameChanged();
            expect(element.isolateScope().isNameExists).toEqual(true);
            expect(entity.entity.name).not.toEqual(element.isolateScope().name);

            element.isolateScope().name = LANGUAGE.EN.CLASSES[0].children[0].name.substr(0, 1).toUpperCase() + LANGUAGE.EN.CLASSES[0].children[0].name.substr(1);
            element.isolateScope().onNameChanged();
            expect(element.isolateScope().isNameExists).toEqual(true);
            expect(entity.entity.name).not.toEqual(element.isolateScope().name);
        });

        it('Directive should check entity for name duplicates on name changed and NOT set name to the entity if the name the same as one of the forbidden names', function() {
            var forbiddenNames = ['unit_of_measure_age'];
            for(var i = 0; i < forbiddenNames.length; i++) {
                element.isolateScope().name = forbiddenNames[i];
                element.isolateScope().onNameChanged();
                expect(element.isolateScope().isNameExists).toEqual(true);
                expect(entity.entity.name).not.toEqual(element.isolateScope().name);
            }
        });

    });
})();