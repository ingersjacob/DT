(function() {
    'use strict';


    describe('CustomizerController test', function() {
        var sut;
        var ModelManager;
        var $rootScope;
        var $scope;
        var $uibModal;
        var CONSTANTS;
        var LANGUAGE;
        var Term;
        var Entity;
        var ModelBuilder;
        var mb;
        var dbModel;

        var UtilsService;
        var DefineTableDependencyEvent;

        var nounProduct;
        var verb;
        var adjective;
        var nounClousure;
        var nounNoClass;
        var nounClassNoTerm;
        var nounClassProperNameTerm;

        var ConceptualModelDrawableEntity;

        //mocking d3, by some reason the global d3 will not be created
        window.d3 = {
            select: function() {
                return this;
            },
            append: function() {
                return this;
            },
            attr: function(attr) {
                return this;
            },
            scaleExtent: function() {
                return this;
            },
            zoom: function() {

                return this;
            },
            style: function() {
                return this;
            },
            transform: function() {
                return this;
            },
            classed: function() {
                return this;
            },
            call: function() {
                return this;
            },
            on: function() {
                return this;
            },
            data: function() {
                return this;
            },
            selectAll: function() {
                return this;
            },
            remove: function() {
                return this;
            },
            drag: function() {
                return this;
            },
            datum: function() {
                return this;
            },
            enter: function() {
                return this;
            },
            node: function() {
                return this;
            },
            getBBox: function() {
                return this;
            },
            text: function() {
                return this;
            },
            subject: function () {
                return this;
            },
            translate: [
                [0, 0]
            ],

            event: {
                x: 1,
                y: 1
            }
        };

        function createFixture() {
            nounProduct = new Entity('Product');
            verb = new Entity('verb', LANGUAGE.WORD_TYPE.VERB);
            adjective = new Entity('adjective', LANGUAGE.WORD_TYPE.ADJECTIVE);
            nounClousure = new Entity('Closure', LANGUAGE.WORD_TYPE.NOUN);
            nounNoClass = new Entity('nounNoClass', LANGUAGE.WORD_TYPE.NOUN);
            nounClassNoTerm = new Entity('nounClassNoTerm', LANGUAGE.WORD_TYPE.NOUN);
            nounClassProperNameTerm = new Entity('nounClassProperNameTerm');

            nounProduct.classifications.push({
                name: LANGUAGE.EN.CLASSES[0].name,
                type: LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS
            });

            nounClousure.classifications.push({
                name: LANGUAGE.EN.CLASSES[0].name,
                type: LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS
            });              
            verb.classifications.push({
                name: LANGUAGE.EN.CLASSES[0].name,
                type: LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS
            });              
            adjective.classifications.push({
                name: LANGUAGE.EN.CLASSES[0].name,
                type: LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS
            });            

            nounClassNoTerm.classifications.push({
                name: LANGUAGE.EN.CLASSES[0].name,
                type: LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS
            });            

            nounClassProperNameTerm.classifications.push({
                name: LANGUAGE.EN.CLASSES[0].name,
                type: LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS
            });            

            nounNoClass.classifications.push({
                name: LANGUAGE.EN.CLASSES[0].name,
                type: LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE
            });

            nounProduct.terms.push(new Term('term1', LANGUAGE.WORD_TYPE.NOUN));            

            nounClousure.terms.push(new Term('term2', LANGUAGE.WORD_TYPE.NOUN));            

            verb.terms.push(new Term('verb', LANGUAGE.WORD_TYPE.VERB));            

            adjective.terms.push(new Term('adjective', LANGUAGE.WORD_TYPE.ADJECTIVE));            

            nounClassProperNameTerm.terms.push(new Term('proper name', LANGUAGE.WORD_TYPE.PROPER_NAME));
        }

        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {"CUSTOMIZER_TITLE": 'Web Customizer'});
            });
            inject(function(_$rootScope_, _$controller_, _ModelManager_, _CONSTANTS_,
             _LANGUAGE_, _Entity_, _ModelBuilder_, _UtilsService_,
              _DefineTableDependencyEvent_, _$uibModal_, _Term_, _ConceptualModelDrawableEntity_) {
                DefineTableDependencyEvent = _DefineTableDependencyEvent_;
                ConceptualModelDrawableEntity = _ConceptualModelDrawableEntity_;
                mb = {
                    process: function() {},
                    result: {
                        db: 'db'

                    }
                };

                ModelBuilder = function() {
                    return mb;
                };

                Entity = _Entity_;
                CONSTANTS = _CONSTANTS_;
                Term = _Term_;
                $rootScope = _$rootScope_;
                $uibModal = _$uibModal_;
                ModelManager = _ModelManager_;
                UtilsService = _UtilsService_;
                LANGUAGE = _LANGUAGE_;

                $scope = $rootScope.$new();
                spyOn(mb, 'process');
                spyOn($uibModal, 'open');
                sut = _$controller_('CustomizerController', { $scope: $scope, $rootScope: $rootScope, ModelBuilder: ModelBuilder, UtilsService: UtilsService});
                sut.onInitialized();
                sut.darawDBModel = function() {
                    return 'db';
                };
                sut.translations = {"CUSTOMIZER_TITLE": 'Web Customizer', 'CUSTOMIZER_ENTITY_RELATIONSHIPS_CLASSIFIED_ERROR_MESSAGE':''};
                sut.dbContext = window.d3;
                sut.modelContext = window.d3;

                createFixture();
            });
        });

        it('Controller is in DB mode from the begining', function() {
            expect(sut.isDBMode()).toBeTruthy();
            expect(sut.isModelMode()).toBeFalsy();
        });

        it('Controller must call save as if no filename was given', function() {
            spyOn(sut, 'onFileSaveAsPressed');
            spyOn(UtilsService, 'saveToFile');


            sut.onFileSavePressed();
            expect(sut.onFileSaveAsPressed).toHaveBeenCalled();
            expect(UtilsService.saveToFile).not.toHaveBeenCalled();


        });

        it('Controller must save file with given name', function() {
            spyOn(sut, 'onFileSaveAsPressed');
            spyOn(UtilsService, 'saveToFile');

            var filename = 'somefile';

            ModelManager.setFileName(filename);

            sut.onFileSavePressed();
            expect(sut.onFileSaveAsPressed).not.toHaveBeenCalled();
            expect(UtilsService.saveToFile).toHaveBeenCalledWith(filename);

        });
        xit('Controller must zoom in or zoom out views', function() {
            sut.mode = CONSTANTS.APP.DB_MODE;
            sut.dbContext = [
                [window.d3]
            ]
            var attr = function() {
                return {
                    getBBox: function() {
                        return { width: 100, height: 100 }
                    }
                }
            }

            sut.dbContext.attr = attr;
            spyOn(sut.dbContext, 'attr');

            sut.zoomView(-1000);

            expect(sut.dbContext.attr).toHaveBeenCalledWith('transform', 'scale(' + sut.dbScaleFactor + ')');
            expect(sut.dbScaleFactor).toEqual(0.9)

            sut.zoomView(-0);

            expect(sut.dbContext.attr).toHaveBeenCalledWith('transform', 'scale(' + sut.dbScaleFactor + ')');
            expect(sut.dbScaleFactor).toEqual(0.9)


            sut.mode = CONSTANTS.APP.MODEL_MODE;
            sut.modelContext = [
                [window.d3]
            ]
            var attr = function() {
                return {
                    getBBox: function() {
                        return { width: 100, height: 100 }
                    }
                }
            }

            sut.modelContext.attr = attr;
            spyOn(sut.modelContext, 'attr');

            sut.zoomView(1999);

            expect(sut.modelContext.attr).toHaveBeenCalledWith('transform', 'scale(1.1)');
            expect(sut.modelScaleFactor).toEqual(1.1)

            sut.zoomView(0);

            expect(sut.modelContext.attr).toHaveBeenCalledWith('transform', 'scale(1.1)');
            expect(sut.modelScaleFactor).toEqual(1.1)

        });

        it('Controller should witch model mode to DB mode and back', function() {

            sut.switchToModelMode();
            expect(sut.isDBMode()).toBeFalsy();
            expect(sut.isModelMode()).toBeTruthy();

            sut.switchToDBMode();
            expect(sut.isDBMode()).toBeTruthy();
            expect(sut.isModelMode()).toBeFalsy();
        });
        it('Controller should add new created entity to the model', function() {
            var entity = new Entity('hello', 'noun');
            sut.addEntityToModel(entity);

            expect(ModelManager.getLanguageModel()[0].entity).toEqual(entity);

        });

        it('Controller must activate all entities if search string is empty', function() {
            sut.query = undefined

            spyOn(ModelManager, 'activateAllDbEntities');
            spyOn(ModelManager, 'activateAllModelEntities');
            spyOn(ModelManager, 'activateEntityByName');

            sut.search();

            expect(ModelManager.activateAllDbEntities).toHaveBeenCalled();
            expect(ModelManager.activateEntityByName).not.toHaveBeenCalled();

        });

        it('Controller must activate all entities if search string is empty', function() {
            sut.query = undefined;

            spyOn(ModelManager, 'activateAllDbEntities');
            spyOn(ModelManager, 'activateAllModelEntities');
            spyOn(ModelManager, 'activateEntityByName');


            sut.mode = CONSTANTS.APP.MODEL_MODE;

            sut.search();
            expect(ModelManager.activateAllModelEntities).toHaveBeenCalled();
            expect(ModelManager.activateEntityByName).not.toHaveBeenCalled();
            expect(ModelManager.activateAllDbEntities).not.toHaveBeenCalled();


        });
        it('Controller must call methods to create model on incomming model string received', function() {

            ModelManager.setDBModel(undefined);
            var modelString = 'modelString';
            sut.loadModelFromString(modelString);

            expect(mb.process).toHaveBeenCalled();

        });
        it('Controller must call methods to remove connection between two tables', function() {
            var name1 = 'name1';
            var name2 = 'name2';

            var object = {
                entity: {
                    name: name1
                },
                removeConnection: function(subj, from, to) {}
            };
            var subject = {
                entity: {
                    name: name2
                },
                removeConnection: function(subj, from, to) {}
            };

            var from = { name: 'from' };
            var to = { name: 'to' };

            var ev = new DefineTableDependencyEvent(object.entity, subject.entity, from, to);

            spyOn(object, 'removeConnection');


            var dbModel = [object, subject];

            ModelManager.setDBModel(dbModel);

            sut.removeConnectionOnTables(ev);

            expect(object.removeConnection).toHaveBeenCalledWith(subject, from.name, to.name);


        });

        it('Controller opens right dialogue of ENTITY_DRAGGED_AND_DROPPED event received', function() {
            $rootScope.$broadcast(CONSTANTS.APP.EVENT.ENTITY_DRAGGED_AND_DROPPED, { object: nounProduct, subject: nounClousure });

            $scope.$apply();
            expect($uibModal.open).toHaveBeenCalled();
        });

        it('Controller does not open connection dialogue on ENTITY_DRAGGED_AND_DROPPED event received if ', function() {
            expect(sut.isEntitiesConnectable(nounProduct, nounClousure).isSuccess).toBeTruthy();
            expect(sut.isEntitiesConnectable(nounClousure, nounProduct).isSuccess).toBeTruthy();
            expect(sut.isEntitiesConnectable(nounProduct, nounNoClass).isSuccess).toBeFalsy();
            expect(sut.isEntitiesConnectable(nounNoClass, nounProduct).isSuccess).toBeFalsy();
            expect(sut.isEntitiesConnectable(nounProduct, nounClassNoTerm).isSuccess).toBeTruthy();
            expect(sut.isEntitiesConnectable(nounClassNoTerm, nounProduct).isSuccess).toBeTruthy();
            expect(sut.isEntitiesConnectable(nounClassNoTerm, nounClassNoTerm).isSuccess).toBeTruthy();

            expect(sut.isEntitiesConnectable(adjective, nounClassNoTerm).isSuccess).toBeFalsy();
            expect(sut.isEntitiesConnectable(verb, nounClassNoTerm).isSuccess).toBeFalsy();
            expect(sut.isEntitiesConnectable(nounClassNoTerm, adjective).isSuccess).toBeFalsy();
            expect(sut.isEntitiesConnectable(nounClassNoTerm, verb).isSuccess).toBeFalsy();

            expect(sut.isEntitiesConnectable(nounProduct, nounClassProperNameTerm).isSuccess).toBeFalsy();
            expect(sut.isEntitiesConnectable(nounClassProperNameTerm, nounProduct).isSuccess).toBeFalsy();            

            expect(sut.isEntitiesConnectable(adjective, verb).isSuccess).toBeFalsy();
            expect(sut.isEntitiesConnectable(verb, adjective).isSuccess).toBeFalsy();
            expect(sut.isEntitiesConnectable(adjective, adjective).isSuccess).toBeFalsy();

            expect(sut.isEntitiesConnectable(nounProduct, verb).isSuccess).toBeTruthy();
            expect(sut.isEntitiesConnectable(verb, nounProduct).isSuccess).toBeTruthy();

            expect(sut.isEntitiesConnectable(adjective, nounProduct).isSuccess).toBeTruthy();
            expect(sut.isEntitiesConnectable(nounProduct, adjective).isSuccess).toBeTruthy();
        });

        it('Controller must set the page title using file', function() {
            var filename = 'somefile.a05';
            var fileContent = 'somefilecontent';
            $rootScope.$digest();
            $rootScope.$broadcast(CONSTANTS.APP.EVENT.FILE_READ, filename, fileContent);
            $rootScope.$digest();

            expect(document.title).toEqual('Web Customizer : ' + filename);
        });

        it('Controller must set filename without extension', function() {

            var testFilenameDict = [
                {
                    testFileName: 'file.a05',
                    expectResult: 'file'
                },
                {
                    testFileName: 'file.file.jpg',
                    expectResult: 'file.file'
                },
                {
                    testFileName: 'file file      more file.ext',
                    expectResult: 'file file      more file'
                },
                {
                    testFileName: 'file',
                    expectResult: 'file'
                },
            ];

            var fileContent = 'somefilecontent';

            for (var i = 0; i < testFilenameDict.length; i++) {
                $rootScope.$broadcast(CONSTANTS.APP.EVENT.FILE_READ, testFilenameDict[i].testFileName, fileContent);
                $scope.$apply();

                expect(ModelManager.getFileName()).toBeDefined();
                expect(ModelManager.getFileName()).toEqual(testFilenameDict[i].expectResult);
            }

        });

        it('Controller must clean language model on DB_MODEL_INITIALIZED event received', function() {
            var modelCanvas = d3.select('#main-model-canvas').append('svg:svg');
            var modelLinksContext = modelCanvas.append('g').attr('id', 'modelLinks').classed('active', true);
            var modelGraphicContext = modelCanvas.append('g').data([{ x: 100, y: 100 }]);

            var cmd0 = new ConceptualModelDrawableEntity(modelGraphicContext, modelLinksContext, {name: 'e0'}, {});
            var cmd1 = new ConceptualModelDrawableEntity(modelGraphicContext, modelLinksContext, {name: 'e1'}, {});
            var cmd2 = new ConceptualModelDrawableEntity(modelGraphicContext, modelLinksContext, {name: 'e2'}, {});

            var languageModel = [cmd0, cmd1, cmd2];
            ModelManager.setLanguageModel(languageModel);

            expect(ModelManager.getLanguageModel()).toEqual(languageModel);

            $rootScope.$broadcast(CONSTANTS.APP.EVENT.DB_MODEL_INITIALIZED, []);
            $scope.$apply();

            expect(ModelManager.getLanguageModel()).toEqual([]);
        });

        it('Controller must set the page title to default', function() {
            document.title = 'en_Web Customizer : filename.a05';

            $rootScope.$broadcast(CONSTANTS.APP.EVENT.DB_MODEL_INITIALIZED, []);
            $scope.$apply();

            expect(document.title).toEqual('Web Customizer');
        });

    });
})();