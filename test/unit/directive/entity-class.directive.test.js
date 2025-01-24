(function() {
    'use strict';

    describe('entityClass test', function() {
        var $compile,
            $rootScope,
            $nounScope,
            $adjScope,
            $verbScope;
        var sutNoun;
        var sutVerb;
        var sutAdj;
        var directive;
        var entityNoun;
        var entityAdj;
        var entityVerb;

        var LANGUAGE,
            Entity;

        var languageModel1;
        var languageModel2;
        var languageModel3;

        var ModelManagerMock;
        var UtilsService;

        var Classification;


        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_$compile_, _$rootScope_, _LANGUAGE_, _Entity_, _Classification_, ModelManager, _UtilsService_, $templateCache) {

                $templateCache.put('app/customizer/directive/entity-class.template.html', null);

                Entity = _Entity_;
                UtilsService = _UtilsService_;
                Classification = _Classification_;
                $compile = _$compile_;
                $rootScope = _$rootScope_;
                $nounScope = $rootScope.$new();
                $adjScope = $rootScope.$new();
                $verbScope = $rootScope.$new();

                languageModel1 = new Entity('languageModel1');
                languageModel2 = new Entity('languageModel2');
                languageModel3 = new Entity('languageModel3');

                languageModel1.sql = 'sql';
                languageModel2.sql = 'sql';
                languageModel3.sql = 'sql';

                ModelManager.addToLanguageModel({ entity: languageModel1 });
                ModelManager.addToLanguageModel({ entity: languageModel2 });
                ModelManager.addToLanguageModel({ entity: languageModel3 });
                ModelManagerMock = ModelManager;

                LANGUAGE = _LANGUAGE_;

                spyOn(UtilsService, 'error');
                spyOn(UtilsService, 'confirmDialog').and.returnValue({result: { then: angular.noop}});

                entityNoun = new Entity('nounEntity');
                entityVerb = new Entity('verbEntity');
                entityAdj = new Entity('adjEntity');



                $nounScope.entity = entityNoun;
                $verbScope.entity = entityVerb;
                $adjScope.entity = entityAdj;


                sutNoun = $compile(' <entity-class entity="entity" />')($nounScope);
                sutVerb = $compile(' <entity-class entity="entity" />')($verbScope);
                sutAdj = $compile(' <entity-class entity="entity" />')($adjScope);


                $rootScope.$digest();

            });
        });

        it('entityClass has subclass by default ', function() {
            expect(sutNoun.isolateScope().classificationType).toEqual('subclass');
        });

        it('entityClass must define if intersect is selected', function() {
            var s1 = new Entity('s1');
            var s2 = new Entity('s2');

            sutNoun.isolateScope().intersects = [];
            sutNoun.isolateScope().intersects.push(s1);
            sutNoun.isolateScope().intersects.push(s2);

            sutNoun.isolateScope().selectIntersect(s1);

            expect(sutNoun.isolateScope().isIntersectSelected(s1)).toBeTruthy();
            expect(sutNoun.isolateScope().isIntersectSelected(s2)).toBeFalsy();
        });
        it('entityClass must enable units of measure for quantified property children', function() {
            sutNoun.isolateScope().activeControlTab = true;
            sutNoun.isolateScope().selectedTreeNode = LANGUAGE.EN.CLASSES[0].children[9].children[0].children[0];
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled()).toBeTruthy();
            sutNoun.isolateScope().selectedTreeNode = LANGUAGE.EN.CLASSES[0].children[9].children[0].children[1];
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled()).toBeTruthy();
            sutNoun.isolateScope().selectedTreeNode = LANGUAGE.EN.CLASSES[0].children[9].children[0].children[2];
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled()).toBeTruthy();
            sutNoun.isolateScope().selectedTreeNode = LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3];
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled()).toBeTruthy();
            sutNoun.isolateScope().selectedTreeNode = LANGUAGE.EN.CLASSES[0].children[9].children[0].children[4];
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled()).toBeTruthy();
            sutNoun.isolateScope().selectedTreeNode = LANGUAGE.EN.CLASSES[0].children[9].children[0].children[5];
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled()).toBeTruthy();
            sutNoun.isolateScope().selectedTreeNode = LANGUAGE.EN.CLASSES[0].children[9].children[0].children[6];
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled()).toBeTruthy();
            sutNoun.isolateScope().selectedTreeNode = LANGUAGE.EN.CLASSES[0].children[9].children[0].children[7];
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled()).toBeTruthy();
            sutNoun.isolateScope().selectedTreeNode = LANGUAGE.EN.CLASSES[0].children[9].children[0].children[8];
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled()).toBeTruthy();
            sutNoun.isolateScope().selectedTreeNode = LANGUAGE.EN.CLASSES[0].children[9].children[0].children[9];
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled()).toBeTruthy();
            sutNoun.isolateScope().selectedTreeNode = LANGUAGE.EN.CLASSES[0].children[9].children[0].children[10];
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled()).toBeTruthy();
            sutNoun.isolateScope().selectedTreeNode = LANGUAGE.EN.CLASSES[0].children[9].children[0].children[11];
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled()).toBeTruthy();
            sutNoun.isolateScope().selectedTreeNode = LANGUAGE.EN.CLASSES[0].children[9].children[8];
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled(LANGUAGE.EN.CLASSES[0].children[8])).toBeFalsy();
            sutNoun.isolateScope().selectedTreeNode = undefined;
            expect(sutNoun.isolateScope().isUnitOfMeasureEnabled()).toBeFalsy();
        });
        it('entityClass must set unit of measure on entity ', function() {
            var u1 = {
                name: 'u1'
            };

            sutNoun.isolateScope().selectUnitOfMeasure(u1);
            sutNoun.isolateScope().onConfirmUOMChanges();
            expect(sutNoun.isolateScope().entity.unitOfMeasure).toEqual({name: 'u1',scaleFactor: '1.0'});
        });

        it('entityClass must define if unit of measure is selected', function() {

            sutNoun.isolateScope().selectedUOM = { name: 'a', scaleFactor: 100 };


            expect(sutNoun.isolateScope().isUnitOfMeasureSelected({ name: 'a', scaleFactor: 100 })).toBeTruthy();
            expect(sutNoun.isolateScope().isUnitOfMeasureSelected({ name: 'ab' })).toBeFalsy();
        });
        it('entityClass must add intersect to the disjoint array on √ selection and remove on the second ', function() {

            var s1 = new Entity('s1');
            var s2 = new Entity('s2');
            var s3 = new Entity('s3');

            sutNoun.isolateScope().intersects = [];
            sutNoun.isolateScope().intersects.push(s1);
            sutNoun.isolateScope().intersects.push(s2);
            sutNoun.isolateScope().intersects.push(s3);

            sutNoun.isolateScope().selectIntersect(s1);
            sutNoun.isolateScope().onConfirmIntersectsChanges();

            expect(sutNoun.isolateScope().entity.disjoints[0].name).toEqual(s1.name);
            expect(sutNoun.isolateScope().entity.disjoints.length).toEqual(1);

            sutNoun.isolateScope().selectIntersect(s1);
            sutNoun.isolateScope().onConfirmIntersectsChanges();

            expect(sutNoun.isolateScope().entity.disjoints.length).toEqual(0);
        });
        it('entityClass should add classification on add button click', function() {

            sutNoun.isolateScope().selectedTreeNode = null;
            sutNoun.isolateScope().entity.classifications = [];

            sutNoun.isolateScope().onAddClassification();

            expect(sutNoun.isolateScope().selectedTreeNode).toEqual(sutNoun.isolateScope().treedata[0]);
            expect(sutNoun.isolateScope().previousSelectedTreeNode).toBeNull();
            expect(sutNoun.isolateScope().isClassificationControlTabActive('tree')).toBeTruthy();

        });
        it('entityClass should select langulae model and track latest selected', function() {
            sutNoun.isolateScope().onConstituentCandidateSelected(languageModel3.name);
            sutNoun.isolateScope().onConstituentCandidateSelected(languageModel1.name);

            expect(sutNoun.isolateScope().selectedConstituents.length).toEqual(2);
            expect(sutNoun.isolateScope().selectedConstituents[0]).toEqual(languageModel3.name);
            expect(sutNoun.isolateScope().selectedConstituents[1]).toEqual(languageModel1.name);
        });
        it('entityClass should deselect langulae model and track latest selected', function() {
            sutNoun.isolateScope().onConstituentCandidateSelected(languageModel3.name);
            sutNoun.isolateScope().onConstituentCandidateSelected(languageModel1.name);
            sutNoun.isolateScope().onConstituentCandidateSelected(languageModel3.name);
            sutNoun.isolateScope().onConstituentCandidateSelected(languageModel2.name);
            sutNoun.isolateScope().onConstituentCandidateSelected(languageModel3.name);

            expect(sutNoun.isolateScope().selectedConstituents.length).toEqual(3);

            expect(sutNoun.isolateScope().selectedConstituents[0]).toEqual(languageModel1.name);
            expect(sutNoun.isolateScope().selectedConstituents[1]).toEqual(languageModel2.name);
            expect(sutNoun.isolateScope().selectedConstituents[2]).toEqual(languageModel3.name);

        });

        it('entityClass should define if model elements were selected', function() {
            sutNoun.isolateScope().onConstituentCandidateSelected(languageModel3.name);
            sutNoun.isolateScope().onConstituentCandidateSelected(languageModel1.name);
            sutNoun.isolateScope().onConstituentCandidateSelected(languageModel3.name);
            sutNoun.isolateScope().onConstituentCandidateSelected(languageModel2.name);

            expect(sutNoun.isolateScope().isConstituentCandidateSelected(languageModel1.name)).toBeTruthy();
            expect(sutNoun.isolateScope().isConstituentCandidateSelected(languageModel2.name)).toBeTruthy();
            expect(sutNoun.isolateScope().isConstituentCandidateSelected(languageModel3.name)).toBeFalsy();

        });
        it('entityClass should not add already added element', function() {
            sutNoun.isolateScope().entity.classifications = [];
            sutNoun.isolateScope().onAddClassification();
            sutNoun.isolateScope().onConfirmClassificationChanges();
            sutNoun.isolateScope().onAddClassification();
            sutNoun.isolateScope().onConfirmClassificationChanges();
            expect(sutNoun.isolateScope().entity.classifications.length).toEqual(1);
            expect(UtilsService.error).toHaveBeenCalled();

        });
        it('entityClass should add classification if parent is defined classification', function() {
            var treeDataLength = sutNoun.isolateScope().treedata[0].children.length;
            sutNoun.isolateScope().entity.name = 'some_thing1';
            sutNoun.isolateScope().entity.classifications = [];
            sutNoun.isolateScope().onAddClassification();
            sutNoun.isolateScope().onConfirmClassificationChanges();
            expect(sutNoun.isolateScope().treedata[0].children.length).toEqual(treeDataLength + 1);
            expect(sutNoun.isolateScope().entity.classifications.length).toEqual(1);
            var addedEntityIndex = sutNoun.isolateScope().treedata[0].children.length - 1;
            sutNoun.isolateScope().onAddClassification();
            sutNoun.isolateScope().selectedTreeNode = sutNoun.isolateScope().treedata[0].children[addedEntityIndex];
            expect(sutNoun.isolateScope().selectedTreeNode).toEqual(sutNoun.isolateScope().entity.classifications[0]);
            sutNoun.isolateScope().entity = entityVerb;
            sutNoun.isolateScope().entity.classifications = [];
            sutNoun.isolateScope().entity.name = 'some_thing2';
            expect(sutNoun.isolateScope().treedata[0].children[addedEntityIndex].children.length).toEqual(0);
            sutNoun.isolateScope().onConfirmClassificationChanges();
            expect(sutNoun.isolateScope().treedata[0].children.length).toEqual(treeDataLength + 1);
            expect(sutNoun.isolateScope().treedata[0].children[addedEntityIndex].children.length).toEqual(1);
        });
        it('entityClass should add classification with same name but with different type', function() {
            var treeDataLength = sutNoun.isolateScope().treedata[0].children.length;
            sutNoun.isolateScope().classificationType = 'subtype';
            sutNoun.isolateScope().entity.name = 'some_subtype';
            sutNoun.isolateScope().entity.classifications = [];
            sutNoun.isolateScope().onAddClassification();
            sutNoun.isolateScope().onConfirmClassificationChanges();
            expect(sutNoun.isolateScope().treedata[0].children.length).toEqual(treeDataLength + 1);
            expect(sutNoun.isolateScope().entity.classifications.length).toEqual(1);
            sutNoun.isolateScope().entity.name = 'some_instance';
            sutNoun.isolateScope().classificationType = 'instance';
            sutNoun.isolateScope().onAddClassification();
            sutNoun.isolateScope().onConfirmClassificationChanges();
            expect(sutNoun.isolateScope().treedata[0].children.length).toEqual(treeDataLength + 2);
            expect(sutNoun.isolateScope().entity.classifications.length).toEqual(2);
        });
        it('entityClass directive shoud know which state it is in', function() {
            sutNoun.isolateScope().classificationType = LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
            expect(sutNoun.isolateScope().isSubclass()).toBeTruthy();
            sutNoun.isolateScope().classificationType = LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE;
            expect(sutNoun.isolateScope().isInstance()).toBeTruthy();
            sutNoun.isolateScope().classificationType = LANGUAGE.ENTITY_CLASSIFICATION.COMPOSITE;
            expect(sutNoun.isolateScope().isComposite()).toBeTruthy();
        });
        it('entityClass should not be able to add element to it self', function() {
            sutNoun.isolateScope().entity.classifications = [];
            sutNoun.isolateScope().onAddClassification();
            sutNoun.isolateScope().onConfirmClassificationChanges();

            sutNoun.isolateScope().selectedTreeNode = sutNoun.isolateScope().entity.classifications[0];
            sutNoun.isolateScope().previousSelectedTreeNode = sutNoun.isolateScope().treedata[0];
            sutNoun.isolateScope().onConfirmClassificationChanges();
            expect(sutNoun.isolateScope().entity.classifications.length).toEqual(1);
            expect(UtilsService.error).toHaveBeenCalled();
        });

        it('entityClass should collect all model entities to show on the page for composite element', function() {
            expect(sutNoun.isolateScope().consistOfCandidates.length).toEqual(3);
            expect(sutNoun.isolateScope().consistOfCandidates[0]).toEqual(languageModel1.name);
            expect(sutNoun.isolateScope().consistOfCandidates[1]).toEqual(languageModel2.name);
            expect(sutNoun.isolateScope().consistOfCandidates[2]).toEqual(languageModel3.name);
        });

        it('entityClass must fill up subclass cache on initSubclassCacheMap called', function() {
            var e0 = new Entity('e0');
            var e1 = new Entity('e1');
            var e2 = new Entity('e2');
            var e3 = new Entity('e3');

            var parentClassification = new Classification(e0, {}, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);

            var childClassification1 = new Classification(e1, parentClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var childClassification2 = new Classification(e2, parentClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);
            var childClassification3 = new Classification(e3, parentClassification, LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE);
            var childClassification4 = new Classification(sutNoun.isolateScope().entity, parentClassification, LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS);


            parentClassification.children.push(childClassification1);
            parentClassification.children.push(childClassification2);
            parentClassification.children.push(childClassification3);
            parentClassification.children.push(childClassification4);

            sutNoun.isolateScope().initIntersectsList();

            expect(sutNoun.isolateScope().intersects.length).toEqual(2);
            expect(sutNoun.isolateScope().intersects[0]).toEqual(e1);
            expect(sutNoun.isolateScope().intersects[1]).toEqual(e2);

        });

        it('entityClass should remove added element on removeSelectedClassification called', function() {
            sutNoun.isolateScope().entity.classifications = [];
            sutNoun.isolateScope().onAddClassification();
            sutNoun.isolateScope().onConfirmClassificationChanges();

            var classification = sutNoun.isolateScope().entity.classifications[0];
            expect(sutNoun.isolateScope().entity.classifications.length).toEqual(1);

            sutNoun.isolateScope().selectedClassification = classification;
            sutNoun.isolateScope().onRemoveSelectedClassification();

            expect(sutNoun.isolateScope().entity.classifications.length).toEqual(0);
        });

        describe('Tests on change classification', function () {


              it('it should show error if we try add subclass of the same entity', function () {
                sutNoun.isolateScope().entity.classifications = [];
                sutNoun.isolateScope().onAddClassification();
                sutNoun.isolateScope().onConfirmClassificationChanges();
                expect(sutNoun.isolateScope().selectedTreeNode).toEqual(sutNoun.isolateScope().treedata[0]);
                sutNoun.isolateScope().selectClassification(sutNoun.isolateScope().entity.classifications[0]);
                sutNoun.isolateScope().onConfirmClassificationChanges();
                expect(sutNoun.isolateScope().UtilsService.error).toHaveBeenCalled();
                expect(sutNoun.isolateScope().selectedClassification).toEqual(sutNoun.isolateScope().entity.classifications[0]);
              });

              it('it should open confirm dialog if current subtype related with disjoints', function () {
                sutNoun.isolateScope().entity.classifications = [];
                sutNoun.isolateScope().onAddClassification();
                sutNoun.isolateScope().onConfirmClassificationChanges();
                sutNoun.isolateScope().selectClassification(sutNoun.isolateScope().entity.classifications[0]);
                sutNoun.isolateScope().entity.disjoints = [];
                sutNoun.isolateScope().entity.disjoints.push(sutNoun.isolateScope().entity.classifications[0]);
                sutNoun.isolateScope().selectedTreeNode = sutNoun.isolateScope().treedata[0].children[0];
                sutNoun.isolateScope().onConfirmClassificationChanges();
                expect(sutNoun.isolateScope().entity.classifications.length).toEqual(1);
                expect(sutNoun.isolateScope().UtilsService.confirmDialog).toHaveBeenCalled();
              });

              it('it should open confirm dialog if current subtype related with uom and unit of measure added to entity', function () {
                sutNoun.isolateScope().entity.classifications = [];
                sutNoun.isolateScope().onAddClassification();
                sutNoun.isolateScope().selectedTreeNode = sutNoun.isolateScope().treedata[0].children[9].children[0].children[0];
                sutNoun.isolateScope().entity.unitOfMeasure = {name: 'meter', scaleFactor: '100'};
                sutNoun.isolateScope().onConfirmClassificationChanges();
                sutNoun.isolateScope().selectClassification(sutNoun.isolateScope().entity.classifications[0]);
                sutNoun.isolateScope().selectedTreeNode = sutNoun.isolateScope().treedata[0].children[9].children[0];
                sutNoun.isolateScope().onConfirmClassificationChanges();
                expect(sutNoun.isolateScope().entity.classifications.length).toEqual(1);
                expect(sutNoun.isolateScope().UtilsService.confirmDialog).toHaveBeenCalled();
              });

              it('it should change classification if all condition valid', function () {
                sutNoun.isolateScope().entity.classifications = [];
                sutNoun.isolateScope().onAddClassification();
                sutNoun.isolateScope().onConfirmClassificationChanges();
                sutNoun.isolateScope().selectClassification(sutNoun.isolateScope().entity.classifications[0]);
                sutNoun.isolateScope().selectedTreeNode = sutNoun.isolateScope().treedata[0].children[9].children[0].children[0];
                sutNoun.isolateScope().onConfirmClassificationChanges();
                expect(sutNoun.isolateScope().entity.classifications.length).toEqual(1);
                expect(sutNoun.isolateScope().selectedTreeNode.name).toEqual(sutNoun.isolateScope().entity.classifications[0].parent.name);
                sutNoun.isolateScope().onAddClassification();
                sutNoun.isolateScope().selectedTreeNode = sutNoun.isolateScope().treedata[0].children[9].children[0];
                sutNoun.isolateScope().onConfirmClassificationChanges();
                expect(sutNoun.isolateScope().entity.classifications.length).toEqual(2);
              })
        });

      it('onRemoveSelectedClassification selected classification should be removed from defined classification', function () {
        sutNoun.isolateScope().onAddClassification();
        sutNoun.isolateScope().onConfirmClassificationChanges();
        expect(sutNoun.isolateScope().entity.classifications.length > 0).toBeTruthy();
        sutNoun.isolateScope().selectClassification(sutNoun.isolateScope().entity.classifications[0]);
        sutNoun.isolateScope().onRemoveSelectedClassification();
        expect(sutNoun.isolateScope().entity.classifications.length > 0).toBeFalsy();
      });

      it('onRemoveSelectedClassification confirm dialog should be invoked if selected classification is related with unit of measure property', function () {
        sutNoun.isolateScope().onAddClassification();
        sutNoun.isolateScope().selectedTreeNode = sutNoun.isolateScope().treedata[0].children[9].children[0].children[0];
        sutNoun.isolateScope().entity.unitOfMeasure = {name: 'age', scaleFactor: '100'};
        sutNoun.isolateScope().onConfirmClassificationChanges();
        expect(sutNoun.isolateScope().entity.classifications.length > 0).toBeTruthy();
        sutNoun.isolateScope().selectClassification(sutNoun.isolateScope().entity.classifications[0]);
        sutNoun.isolateScope().onRemoveSelectedClassification();
        expect(sutNoun.isolateScope().UtilsService.confirmDialog).toHaveBeenCalled();
        expect(sutNoun.isolateScope().entity.classifications.length > 0).toBeTruthy();
      });

      it('onRemoveSelectedClassification confirm dialog should be invoked if selected classification is related with added disjoints', function () {
        sutNoun.isolateScope().onAddClassification();
        sutNoun.isolateScope().onConfirmClassificationChanges();
        sutNoun.isolateScope().entity.disjoints = [];
        sutNoun.isolateScope().entity.disjoints.push(sutNoun.isolateScope().entity.classifications[0]);
        expect(sutNoun.isolateScope().entity.classifications.length == 1).toBeTruthy();
        sutNoun.isolateScope().selectClassification(sutNoun.isolateScope().entity.classifications[0]);
        sutNoun.isolateScope().onRemoveSelectedClassification();
        expect(sutNoun.isolateScope().UtilsService.confirmDialog).toHaveBeenCalled();
        expect(sutNoun.isolateScope().entity.classifications.length == 1).toBeTruthy();
      });

    });
})();
