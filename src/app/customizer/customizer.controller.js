(function() {
    'use strict';

    angular.module('customizerApp')
        .controller('CustomizerController', ['$log', '$scope', '$window','$timeout', '$uibModal', '$translate',
            'ConceptualModelDrawableEntity', 'DBTableModelDrawableEntity', 'ModelManager', 'ModelBuilder',
            'A05Lexer', 'Result', 'A05Parser', 'CONSTANTS', 'LANGUAGE', 'UtilsService', 'toastr', 'DefineTableDependencyEvent','DefineEntityDependencyEvent', 'ApplicationService', CustomizerController

        ])


    function CustomizerController($log, $scope, $window, $timeout, $uibModal, $translate,
        ConceptualModelDrawableEntity, DBTableModelDrawableEntity, ModelManager, ModelBuilder,
        A05Lexer, Result, A05Parser, CONSTANTS, LANGUAGE, UtilsService, toastr, DefineTableDependencyEvent, DefineEntityDependencyEvent, ApplicationService) {


        var vm = this,
            TRANSLATE_KEYS = [
                'CUSTOMIZER_TITLE',
                'CUSTOMIZER_OPEN_ERROR_TITLE',
                'CUSTOMIZER_ENTITY_RELATIONSHIPS_ERROR_MESSAGE',
                'CUSTOMIZER_ENTITY_RELATIONSHIPS_CLASSIFIED_ERROR_MESSAGE',
                'CUSTOMIZER_ENTITY_RELATIONSHIPS_PROPER_NAME_ERROR_MESSAGE',
                'CUSTOMIZER_ENTITY_RELATIONSHIPS_ADJECTIVES_PAIR_ERROR_MESSAGE',
                'CUSTOMIZER_ENTITY_RELATIONSHIPS_VERB_PAIR_ERROR_MESSAGE',
                'CUSTOMIZER_ENTITY_RELATIONSHIPS_VERB_ADJ_PAIR_ERROR_MESSAGE',
                'CUSTOMIZER_ENTITY_RELATIONSHIPS_VERB_SYNTAX_ERROR_MESSAGE',
                'CUSTOMIZER_ENTITY_RELATIONSHIPS_VERB_CLASS_EVENT_ERROR_MESSAGE'
            ], zoom;

        $translate(TRANSLATE_KEYS).then(function (translations) {
            vm.translations = translations;
            setPageTitle(vm.translations['CUSTOMIZER_TITLE']);
        });

        vm.query = undefined;

        vm.mode = CONSTANTS.APP.DB_MODE;
        vm.dbScaleFactor = 1;
        vm.modelScaleFactor = 1;

        vm.topOffset = 0;


        vm.modelCanvas = d3.select('#main-model-canvas').append('svg:svg');

        vm.langEntityPositionOffset = 100;
        vm.langTablePositionOffset = 100;

        vm.dbCanvas = d3.select('#main-db-canvas').
        append('svg:svg');

        vm.panOverdrop = d3.select('#pan-overdrop').
        append('svg:svg');
        
        var drag = d3.drag()
            .on('drag', vm.panView);

        vm.panOverdrop.call(drag);

        vm.modelGraphicConext = undefined;
        vm.modelLinksContext = undefined;
        vm.dbContext = undefined;

        angular.element(document).ready(resize);
        angular.element($window).bind('resize', resize);


        $scope.$on(CONSTANTS.APP.EVENT.DB_MODEL_CHANGED, onDBModelChanged);
        $scope.$on(CONSTANTS.APP.EVENT.COLUMN_INERACTED, onColumnInteracted);
        $scope.$on(CONSTANTS.APP.EVENT.DB_MODEL_INITIALIZED, onDBModelInitialized);
        $scope.$on(CONSTANTS.APP.EVENT.DB_TABLE_ADDED, onDBTableAdded);
        $scope.$on(CONSTANTS.APP.EVENT.DB_TABLE_UPDATED, onDBTableUpdated);
        $scope.$on(CONSTANTS.APP.EVENT.DB_TABLE_INTERACTED, onDBTableInteracted);
        $scope.$on(CONSTANTS.APP.EVENT.DB_COLUMN_UPDATED, onDBColumnUpdated);
        $scope.$on(CONSTANTS.APP.EVENT.ENTITY_DRAGGED_AND_DROPPED, onEntityDraggedAndDropped);
        $scope.$on(CONSTANTS.APP.EVENT.ENTITY_SELECTED, onEntitySelected);
        $scope.$on(CONSTANTS.APP.EVENT.CONNECTION_SELECTED, onConnectionSelected);
        $scope.$on(CONSTANTS.APP.EVENT.COLUMNS_CONNECTED, onCollumnsConnected);
        $scope.$on(CONSTANTS.APP.EVENT.CONNECTION_REMOVED, onConnectionRemoved);
        $scope.$on(CONSTANTS.APP.EVENT.CONNECTION_UPDATED, onConnectionUpdated);
        $scope.$on(CONSTANTS.APP.EVENT.ENTITY_ADDED, onEntityAdded);
        $scope.$on(CONSTANTS.APP.EVENT.ENTITY_REMOVED, onEntityRemoved);
        $scope.$on(CONSTANTS.APP.EVENT.ENTITY_UPDATED, onEntityUpdated);
        $scope.$on(CONSTANTS.APP.EVENT.ENTITY_INTERACTED, onEntityInteracted);
        $scope.$on(CONSTANTS.APP.EVENT.FILE_READ, onFileRead);

        vm.isDBMode = function() {
            return vm.mode === CONSTANTS.APP.DB_MODE;
        };
        vm.isModelMode = function() {
            return vm.mode === CONSTANTS.APP.MODEL_MODE;
        };
        vm.switchToModelMode = function() {
            vm.mode = CONSTANTS.APP.MODEL_MODE;
        };
        vm.switchToDBMode = function() {
            vm.mode = CONSTANTS.APP.DB_MODE;
        };

        /*
         *   Called when the page is loaded and controller created.
         */
        vm.onInitialized = function() {
            vm.initModelGraphicContext();
            vm.initAndDrawDB();
            vm.panOverdrop = d3.select('#pan-overdrop');
        };
        vm.onNewClicked = function() {
            var modalInstance = $uibModal.open({
                animation: $scope.animationsEnabled,
                templateUrl: 'app/customizer/ui/new-project.template.html',
                controller: 'NewProjectController'
            });
        };
        vm.onAddTablesClicked = function() {
            if (vm.isModelMode()) {
                return;
            }
            var drawableModels = ModelManager.getDBModel();
            var tables = [];
            if (drawableModels && drawableModels.length > 0) {
                tables = _.map(drawableModels, function (drawableModel) {
                    return drawableModel.entity;
                })
            }
            $uibModal.open({
                animation: $scope.animationsEnabled,
                templateUrl: 'app/customizer/ui/add-tables.template.html',
                controller: 'AddTablesController',
                resolve: {
                    data: {
                        tables: tables
                    }
                }
            });
        };
        vm.onAddColumnsClicked = function () {
            if (vm.isModelMode()) {
                return;
            }

            var drawableModels = ModelManager.getDBModel();
            var tables = [];
            if (drawableModels && drawableModels.length > 0) {
                tables = _.map(drawableModels, function (drawableModel) {
                    return drawableModel.entity;
                })
            }
            //TODO send creators
            $uibModal.open({
                animation: $scope.animationsEnabled,
                templateUrl: 'app/customizer/ui/add-columns.template.html',
                controller: 'AddColumnsController',
                resolve: {
                    data: {
                        tables: tables
                    }
                }
            });
        };
        vm.onAddEntityClicked = function() {
            if (vm.isDBMode()) {
                return;
            }
            var modalInstance = $uibModal.open({
                animation: $scope.animationsEnabled,
                templateUrl: 'app/customizer/ui/add-entity.template.html',
                controller: 'AddEntityController',
                backdrop: 'static',
                resolve: {
                    entity: undefined
                }
            });
        };
        vm.openEntityDialogue = function(entity) {
            var modalInstance = $uibModal.open({
                animation: $scope.animationsEnabled,
                templateUrl: 'app/customizer/ui/add-entity.template.html',
                controller: 'AddEntityController',
                backdrop: 'static',
                resolve: {
                    entity: entity
                }
            });
        };
        vm.openOpenFileDialogue = function() {
            var modalInstance = $uibModal.open({
                animation: $scope.animationsEnabled,
                templateUrl: 'app/customizer/ui/open-file.template.html',
                controller: 'OpenFileController'
            });
        };
        vm.addEntityToModel = function(entity) {
            var opts = {
                x: vm.langEntityPositionOffset,
                y: vm.langEntityPositionOffset,
            };
            var cmd = new ConceptualModelDrawableEntity(vm.modelGraphicConext, vm.modelLinksContext, entity, opts);
            vm.langEntityPositionOffset +=10;
            ModelManager.addToLanguageModel(cmd);
        };
        vm.removeEntityFromModel = function(entity) {
            var cmd = ModelManager.findLanguageEntityByName(entity.name);
            ModelManager.removeFromLanguageModel(cmd);
            cmd.remove();
        };

        /*
         *   Initialize context which all language model elements will be drawn on.
         */
        vm.initModelGraphicContext = function() {
            vm.modelCanvas.selectAll('*').remove();
            vm.modelLinksContext = vm.modelCanvas.append('g').attr('id', 'modelLinks').classed('active', true);
            vm.modelGraphicConext = vm.modelCanvas.append('g').data([{ x: 100, y: 100 }]);
            
            zoom = d3.zoom()
                .scaleExtent([0, 100])
                .on('zoom', vm.zoom);

            vm.modelCanvas.call(zoom);
        };
        /*
         * Loads incomming model from string to objects and draws them on the canvas.
         */
        vm.loadModelFromString = function(modelString) {
            try {

                if (angular.isUndefined(modelString) ||  null === modelString ||  '' === modelString) {
                    throw 'Model is not defined!'
                }

                var lexer = new A05Lexer(modelString);
                lexer.process();
                var parser = new A05Parser(lexer.result);
                parser.process();
                var builder = new ModelBuilder(parser.result);
                builder.process();

                var db = builder.result.db;
                var language = builder.result.language;
                var drawableModel = vm.initAndDrawDB(db);

                ModelManager.createDBConnections(drawableModel, builder.joins, builder.inclusions);

                //vm.switchToModelMode();

                $timeout(function() {
                    /**
                        There is a bug in FF, if user did not open model view, the models would not be
                        drawn correctly (connected to d3).
                    **/

                    var languageModel = vm.darawLanguageModel(language);
                    ModelManager.setLanguageModel(languageModel);

                    _.forEach(language, function(model) {
                        processConnections(model)
                    });

                    setEntitiesLayout();

                });

            } catch (e) {
                var message = '';
                if (typeof e === 'string') {
                    message = e;
                } else {
                    message = e.message;
                }
                //TODO remove
                console.error(e);
                toastr.error(message, vm.translations['CUSTOMIZER_OPEN_ERROR_TITLE']);
            }
        };

        vm.zoom = function() {
            $log.info('zoom level : ' + d3.event.transform.k);
            var target = vm.dbContext;


            if (vm.isModelMode()) {
                target = vm.modelGraphicConext;
            }
            target.attr('transform', d3.event.transform);
            if (vm.isModelMode()) {
                vm.modelLinksContext.attr('transform', d3.event.transform);
            }
        };


        function setDefaultDBCanvas() {
            vm.dbCanvas.selectAll('*').remove();

            vm.dbContext = vm.dbCanvas.append('g').data([{x: 0, y: 0, startX: 0, startY: 0}]);
            vm.dbContext.attr('id', 'dbContext');

            zoom = d3.zoom()
                .scaleExtent([0, 100])
                .on('zoom', vm.zoom);

            vm.dbCanvas.call(zoom);
        };

         function createDrawableDbModel(tables) {
             var dbModel = [];
            _.forEach(tables, function (table) {
                var opts = {
                    x: vm.langTablePositionOffset,
                    y: vm.langTablePositionOffset,
                };
                vm.langTablePositionOffset +=10;
                var wrapper = new DBTableModelDrawableEntity(vm.dbContext, table, opts);
                dbModel.push(wrapper);
            });
            return dbModel;
        };

        vm.initAndDrawDB = function(tables) {
            setDefaultDBCanvas();
            var drawableDbModel = createDrawableDbModel(tables);
            ModelManager.setDBModel(drawableDbModel);
            return drawableDbModel;
        };

        vm.onFileSavePressed = function() {
            if (angular.isUndefined(ModelManager.getFileName())) {
                vm.onFileSaveAsPressed();
                return;
            }
            UtilsService.saveToFile(ModelManager.getFileName());
        };

        vm.onFileSaveAsPressed = function() {
            var modalInstance = $uibModal.open({
                animation: $scope.animationsEnabled,
                templateUrl: 'app/customizer/ui/saveas.template.html',
                controller: 'SaveAsController'
            });
        };

        function setPageTitle(title) {
            $(document).prop('title', title);
        };

        function onColumnInteracted(ev, data) {
            var column = data.column.entity;
            var modalInstance = $uibModal.open({
                animation: $scope.animationsEnabled,
                size: 'sm',
                templateUrl: 'app/customizer/ui/define-column-information.template.html',
                controller: 'DefineColumnInformationController',
                resolve: {
                    column: column
                }
            });
        };

        function onDBColumnUpdated(ev, data) {
            if (data.column) {
                var column = ModelManager.getSelectedColumn();
                var table = ModelManager.getSelectedTable();
                column.refresh();
                table.refresh();
            }
        }

        function onCollumnsConnected(ev, data) {
            var object = ModelManager.findDBTableEntityByTable(data.object);
            var subject = ModelManager.findDBTableEntityByTable(data.subject);
            try {
                object.removeConnection(subject, data.from.name, data.to.name);
            } catch (e) {
                //do nothing
            }
            object.addConnection(subject, data.from.name, data.to.name, data.isJoin, data.isInclusion, data.type);
            object.refresh();
        };

        function onEntityDraggedAndDropped(ev, data) {
            if (vm.isDBMode()) {
                var defineEvent = new DefineTableDependencyEvent(data.object.entity, data.subject.entity, data.from ? data.from.entity : undefined, data.to ? data.to.entity : undefined, data.isJoin, data.isInclusion, data.type ? data.type: LANGUAGE.DEPENDENCY.SUPERSET);
                var modalInstance = $uibModal.open({
                    animation: $scope.animationsEnabled,
                    size: 'sm',
                    templateUrl: 'app/customizer/ui/define-dependency.template.html',
                    controller: 'DefineDependencyController',
                    resolve: {
                        defineTableDependencyEvent: defineEvent
                    }
                });
            } else {
                var result = vm.isEntitiesConnectable(data.object.entity, data.subject.entity);
                if (!result.isSuccess) {
                    toastr.error(result.message, 'Error');
                    return;
                }

                var defineEvent = new DefineEntityDependencyEvent(data.object.entity, data.subject.entity);
                var modalInstance = $uibModal.open({
                    animation: $scope.animationsEnabled,
                    size: 'sm',
                    templateUrl: 'app/customizer/ui/define-entity-dependency.template.html',
                    controller: 'DefineEntityDependencyController',
                    resolve: {
                        defineEntityDependencyEvent: defineEvent
                    }
                });
            }

        };

        function onEntitySelected(ev, data) {
            if (data.object && data.object.entity) {
                ModelManager.setSelectedEntity(data.object.entity);
            }
        }

        function onConnectionSelected(ev, data) {
            if (vm.isDBMode()) {
                //TODO
            } else {
                var defineEvent = new DefineEntityDependencyEvent(data.object.entity, data.subject.entity);
                var modalInstance = $uibModal.open({
                    animation: $scope.animationsEnabled,
                    size: 'sm',
                    templateUrl: 'app/customizer/ui/define-entity-dependency.template.html',
                    controller: 'DefineEntityDependencyController',
                    resolve: {
                        defineEntityDependencyEvent: defineEvent
                    }
                });
            }
        }

        function onEntityAdded(ev, data) {
            var entity = ModelManager.getSelectedEntity();
            validateEntity(entity);
            vm.addEntityToModel(entity);
            processConnections(entity);
        };

        function onEntityRemoved(ev, data) {
            var selectedEntity = ModelManager.getSelectedEntity();
            var wrapperToAddTo = ModelManager.findLanguageEntityByName(selectedEntity.name);
            ModelManager.removeRelationshipsForEntity(selectedEntity);
            wrapperToAddTo.removeAllConnections();
            vm.removeEntityFromModel(ModelManager.getSelectedEntity());
        };

        function processConnections(entity) {
            var wrapperToAddTo = ModelManager.findLanguageEntityByName(entity.name);

            wrapperToAddTo.removeAllConnections(); //remove all connections and add them again

            var parentClassifications = entity.getParentClassifications().all;
            //connect to parent classification
            _.forEach(parentClassifications, function(classification) {
                if (UtilsService.isPredefinedClassification(classification)) {
                    return;
                }
                var wrapper = ModelManager.findLanguageEntityByName(classification.getEntity().name);
                wrapperToAddTo.addConnection(wrapper)

            });
            
            //connect child classifications
            _.forEach(entity.classifications, function (classification) {
                _.forEach(classification.children, function (childClassification) {
                    var wrapper = ModelManager.findLanguageEntityByName(childClassification.getEntity().name);
                    wrapperToAddTo.addConnection(wrapper)
                })
            });
            
            //connect constituents
            _.forEach(entity.constituents, function(constituent) {
                var wrapper = ModelManager.findLanguageEntityByName(constituent);
                wrapperToAddTo.addConnection(wrapper)
            });
    
            //connect constituent in
            _.forEach(entity.constituentIn, function(constituent) {
                var wrapper = ModelManager.findLanguageEntityByName(constituent);
                wrapperToAddTo.addConnection(wrapper)
            });

            //connect relationships
            var relationships = ModelManager.findRelationshipsForEntity(entity);
            _.forEach(relationships, function (relationship) {
                var wrapperObject = ModelManager.findLanguageEntityByName(relationship.objectEntity.name);
                var wrapperSubject = ModelManager.findLanguageEntityByName(relationship.subjectEntity.name);
                wrapperObject.addConnection(wrapperSubject);
            })
        };

        function onEntityUpdated(ev, data) {
            var se = ModelManager.getSelectedEntity();
            var toRefresh = _.find(ModelManager.languageModel, function(wrapper) {
                return wrapper.entity.name === se.name;
            });

            validateEntity(se);
            processConnections(se);
            toRefresh.refresh();
        };

        function onEntityInteracted(ev, data) {
            vm.openEntityDialogue(data)
        };

        function onFileRead(ev, filename, data) {
            clearAll();
            setPageTitle(vm.translations['CUSTOMIZER_TITLE'] + ' : ' + filename);
            var fileNameMatch = filename.match(/(.*)\.[^.]+$|(.*)/i);
            var fileNameWithoutExtension = fileNameMatch[1] ? fileNameMatch[1] : fileNameMatch[2];
            ModelManager.setFileName(fileNameWithoutExtension);
            vm.loadModelFromString(data)
        };

        function clearAll() {
            vm.initAndDrawDB();
            vm.cleanLangModel();
            ModelManager.setFileName();
            setPageTitle(vm.translations['CUSTOMIZER_TITLE']);
        }

        function onDBModelInitialized(ev, data) {
            vm.initAndDrawDB(data);
            vm.cleanLangModel();
            ModelManager.setFileName();
            setPageTitle(vm.translations['CUSTOMIZER_TITLE']);
        };

        function onDBModelChanged(ev, data) {
            var model = ModelManager.getDBModel();

            var tableToRefresh = _.find(model, function(wrapper) {
                return wrapper.entity.name === data.table.name;
            });

            tableToRefresh.refresh();

        };

        function resize() {
            var menu = $('#menu');

            var topOffset = menu.height();
            vm.width = menu.width();
            vm.height = $window.innerHeight - topOffset;


            $log.info('Top Offset : ' + topOffset);
            vm.modelCanvas.attr('width', '100%').attr('height', vm.height);
            vm.panOverdrop.attr('width', '100%').attr('height', vm.height);
            $('#pan-overdrop').height(vm.height);

            vm.dbCanvas.attr('width', '100%').attr('height', vm.height);
        };

        function onConnectionRemoved(ev, data) {
            if (vm.isDBMode()) {
                vm.removeConnectionOnTables(data);
            } else {
                vm.removeConnectionOnEntities(data);
            }
        };

        function onConnectionUpdated(ev, data) {
            if (vm.isDBMode()) {
                vm.updateConnectionOnTables(data);
            } else {
                vm.updateConnectionOnEntities(data);
            }
        };


        function onPanned(ev, data) {
            vm.panView(data.dx, data.dy);
        };

        function entitiesLayoutTick() {
            vm.entitiesLayoutNode.attr('transform', function(d) {
                d.updateConnections(d.x, d.y);
                return 'translate(' + d.x + ',' + d.y + ')';
            });
        }

        function entitiesLayoutEnd() {
            d3.selectAll('.lang_entity')
                .each(function(d) {
                    d.width = 100;
                    d.height = 100;
                });
        }

        function setEntitiesLayout() {
            var languageModel = ModelManager.getLanguageModel();
            var links = [];
            
            _.forEach(languageModel, function (model) {
                _.forEach(model.connections, function (conn) {
                    links.push({source: conn.object.entity.name, target: conn.subject.entity.name});
                })
            });
            vm.entitiesLayout = d3.forceSimulation(languageModel)
                .force("link", d3.forceLink().links(links).id(function(d) { return d.entity.name; }))
                .force('charge', d3.forceManyBody().strength(-5))
                .force('collision', d3.forceCollide().radius(80))
                .force('center', d3.forceCenter(vm.width / 2, vm.height / 2))
                .on('tick', entitiesLayoutTick)
                .on('end', entitiesLayoutEnd);
    

            for (var i = 0, n = Math.ceil(Math.log(vm.entitiesLayout.alphaMin()) / Math.log(1 - vm.entitiesLayout.alphaDecay())); i < n; ++i) {
                vm.entitiesLayout.tick();
            }

            vm.entitiesLayoutNode = vm.modelGraphicConext.selectAll('.entity');
            vm.entitiesLayoutNode.data(languageModel);
        }

        vm.updateConnectionOnTables = function(data) {
            var object = ModelManager.findDBTableEntityByTable(data.object);
            var subject = ModelManager.findDBTableEntityByTable(data.subject);

            object.updateConnection(subject, data.from.name, data.to.name, data.isJoin, data.isInclusion, data.type);
        };
        vm.removeConnectionOnTables = function(data) {
            var object = ModelManager.findDBTableEntityByTable(data.object);
            var subject = ModelManager.findDBTableEntityByTable(data.subject);
            object.removeConnection(subject, data.from.name, data.to.name);
        };

        vm.updateConnectionOnEntities = function (data) {
            var object = ModelManager.findLanguageEntityByName(data.object.name);
            var subject = ModelManager.findLanguageEntityByName(data.subject.name);
            var updated = ModelManager.updateRelationship(data.object, data.subject, data.selections);
            updated ? object.addConnection(subject) : object.removeConnection(subject);
        };

        vm.removeConnectionOnEntities = function (data) {
            var object = ModelManager.findLanguageEntityByName(data.object.name);
            var subject = ModelManager.findLanguageEntityByName(data.subject.name);
            ModelManager.removeRelationshipsForConnection(data.object, data.subject);
            object.removeConnection(subject);
        };

        /*
         *      Will pan the views depending on application mode
         *      
         */
        vm.panView = function(dx, dy) {
            var target = vm.modelGraphicConext;
            if (vm.isDBMode()) {
                target = vm.dbContext;
            }

            target.attr('cx', d.x = d3.event.x).attr('cy', d.y = d3.event.y);


        };

        /*
         *      Checks if two entities could be connected. 
         *      Entities are connectable if entities both are subasses of some thing. 
         *      
         */
        vm.isEntitiesConnectable = function(object, subject) {

            var isSubclass = function(obj) {
                return angular.equals(LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS, obj.type)
            };

            if (object.terms.length === 0 && subject.terms.length > 0 && (subject.isAdjective() || subject.isVerb())) {
                return new Result(false, vm.translations['CUSTOMIZER_ENTITY_RELATIONSHIPS_ERROR_MESSAGE']);
            }
            if (subject.terms.length === 0 && object.terms.length > 0 && (object.isAdjective() || object.isVerb())) {
                return new Result(false, vm.translations['CUSTOMIZER_ENTITY_RELATIONSHIPS_ERROR_MESSAGE']);
            }

            if (object.classifications.length === 0 || subject.classifications.length === 0) {
                return new Result(false, vm.translations['CUSTOMIZER_ENTITY_RELATIONSHIPS_CLASSIFIED_ERROR_MESSAGE']);
            }

            if (object.classifications.length > 0 && subject.classifications.length > 0) {
                var isObjectSubclass = _.find(object.classifications, isSubclass);
                var isSubjectSubclass = _.find(subject.classifications, isSubclass);
                if (!isObjectSubclass || !isSubjectSubclass) {
                    return new Result(false, vm.translations['CUSTOMIZER_ENTITY_RELATIONSHIPS_CLASSIFIED_ERROR_MESSAGE']);
                }
            }

            if (object.isProperName() || subject.isProperName()) {
                return new Result(false, vm.translations['CUSTOMIZER_ENTITY_RELATIONSHIPS_PROPER_NAME_ERROR_MESSAGE']);
            }

            if (object.isAdjective() && subject.isAdjective()) {
                return new Result(false, vm.translations['CUSTOMIZER_ENTITY_RELATIONSHIPS_ADJECTIVES_PAIR_ERROR_MESSAGE']);
            }
            if (object.isVerb() && subject.isVerb()) {
                return new Result(false, vm.translations['CUSTOMIZER_ENTITY_RELATIONSHIPS_VERB_PAIR_ERROR_MESSAGE']);
            }
            if(object.isAdjective() && subject.isVerb() || object.isVerb() && subject.isAdjective()) {
                return new Result(false, vm.translations['CUSTOMIZER_ENTITY_RELATIONSHIPS_VERB_ADJ_PAIR_ERROR_MESSAGE']);
            }

            return new Result(true);

        };

        vm.darawDBModel = function(dbModel) {
            var newg = vm.dbCanvas.append('g').data([{ x: 100, y: 100 }]);

            var ret = [];

            _.forEach(dbModel, function(table) {
                ret.push(new DBTableModelDrawableEntity(newg, table, { logger: $log }));
            });

            return ret;
        };
        vm.darawLanguageModel = function(languageModel) {
          //  var newg = vm.modelCanvas.append('g').data([{ x: 100, y: 100 }]);

            var ret = [];

            _.forEach(languageModel, function(model) {
                ret.push(new ConceptualModelDrawableEntity(vm.modelGraphicConext, vm.modelLinksContext, model, { logger: $log }));
            });            



            return ret;
        };

         function onDBTableAdded(ev, tables) {
             if (!tables) return;

             var dbModel = ModelManager.getDBModel();
             var existTables = _.map(dbModel, function (m) {
                 return m.entity;
             });
             _.forEach(dbModel, function (t) {
                 t.refresh();
             });
             var newTables = _.difference(tables, existTables);
             var drawableModels = createDrawableDbModel(newTables);
             _.forEach(drawableModels, function (model) {
                 dbModel.push(model)
             });
             var removed = _.difference(existTables, tables);
             if (removed.length > 0) {
                 var removeNames = [];
                 _.forEach(dbModel, function (m) {
                     var exist = _.find(removed, function (r) {
                         return r.name == m.entity.name;
                     });
                     if (exist) {
                         m.remove();
                         removeNames.push(m.entity.name);
                     }
                 });
                 _.remove(dbModel, function (dm) {
                     return removeNames.indexOf(dm.entity.name) > -1;
                 })
             }
         }

         function onDBTableUpdated(ev, tables) {
             if (!tables) return;

             var dbModel = ModelManager.getDBModel();

             _.forEach(tables, function (table) {
                 var drawableEntity = ModelManager.findDBTableEntityByTable(table);
                 if (drawableEntity) {
                     drawableEntity.refresh();
                 } else {
                     drawableEntity = new DBTableModelDrawableEntity(vm.dbContext, table, {logger: $log});
                     dbModel.push(drawableEntity)
                 }
             });

         }

         function onDBTableInteracted(ev, table) {
             if (!table) return;

             var drawableModels = ModelManager.getDBModel();
             var tables = [];
             if (drawableModels && drawableModels.length > 0) {
                 tables = _.map(drawableModels, function (drawableModel) {
                     return drawableModel.entity;
                 })
             }
             $uibModal.open({
                 animation: $scope.animationsEnabled,
                 templateUrl: 'app/customizer/ui/add-tables.template.html',
                 controller: 'AddTablesController',
                 resolve: {
                     data: {
                         selected: table.entity,
                         tables: tables
                     }
                 }
             });

         }


        vm.isPanMode = function() {
            return ApplicationService.isPanMode();
        };
        vm.search = function() {
            if (angular.isUndefined(vm.query) || angular.equals(vm.query, '')) {

                if (vm.isDBMode()) {
                    ModelManager.activateAllDbEntities();
                } else {
                    ModelManager.activateAllModelEntities();
                    vm.activateLinksForModels(true);
                }
                return;
            }
            $log.info('searching for : ' + vm.query);
            ModelManager.activateEntityByNameOrTermName(vm.query, vm.isDBMode());

            if (vm.isModelMode()) {
                vm.activateLinksForModels(false);
            }

        };
        vm.activateLinksForModels = function(toDeactivate) {
            vm.modelLinksContext.classed('active', toDeactivate)
        };
        vm.cancelSearch = function() {
            vm.query = undefined;

            if (vm.isModelMode()) {
                ModelManager.activateAllModelEntities();
                vm.activateLinksForModels(true);
                return;
            }

            ModelManager.activateAllDbEntities();
        };
        vm.cleanLangModel = function() {
            var langModel = _.cloneDeep(ModelManager.getLanguageModel());
            _.forEach(langModel, function(item) {
                var wrapperToAddTo = ModelManager.findLanguageEntityByName(item.entity.name);
                wrapperToAddTo.removeAllConnections();
                ModelManager.removeRelationshipsForEntity(item.entity);
                vm.removeEntityFromModel(item.entity);
            });
            vm.initModelGraphicContext();
        };

        function validateEntity(entity) {
            if (entity.terms[0] && entity.terms[0].type == LANGUAGE.WORD_TYPE.VERB) {
                if (!entity.verbComplement) {
                    toastr.warning(vm.translations['CUSTOMIZER_ENTITY_RELATIONSHIPS_VERB_SYNTAX_ERROR_MESSAGE'], 'Warning');
                }
                var isContainsEventClassification = _.find(entity.classifications, function(o) {
                    return UtilsService.findParentInClassificationTreeByName(o, 'event');
                });
                if (!isContainsEventClassification) {
                    toastr.warning(vm.translations['CUSTOMIZER_ENTITY_RELATIONSHIPS_VERB_CLASS_EVENT_ERROR_MESSAGE'], 'Warning');
                }
            }
        }

        vm.zoomFit = function(paddingPercent, transitionDuration) {
            var root = vm.mode === CONSTANTS.APP.DB_MODE ? vm.dbCanvas : vm.modelCanvas;
            root.transition()
                .duration(transitionDuration || 0) // milliseconds
                .call(zoom.transform, d3.zoomIdentity);
        }

    }


})();
