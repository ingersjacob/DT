(function() {
    'use strict';

    /**
     * Util class to manage models both for DB and language models.
     * Contains methods to manage the models, collision detection of
     * two objects, name of the file to save models to and so on.
     *
     *  @selectedTable - holds table that was selected. It is not entity table but a wrapper.
     *  @relationships - A relation ship is one to one connection between entities with some syntax.
     */

    angular.module('customizerApp')
        .factory('ModelManager', ModelManager);

    function ModelManager(CONSTANTS, LANGUAGE, $log) {

        var ModelManager = function() {
            Object.defineProperties(this, {
                'selectedTable': {
                    enumerable: false,
                    writable: true,
                    value: undefined
                },
                'selectedEntity': {
                    enumerable: false,
                    writable: true,
                    value: undefined
                },
                'selectedDbLink': {
                    enumerable: false,
                    writable: true,
                    value: undefined
                },
                'dbModel': {
                    enumerable: false,
                    writable: true,
                    value: undefined
                },
                'languageModel': {
                    enumerable: false,
                    writable: true,
                    value: []
                },
                'relationships': {
                    enumerable: false,
                    writable: true,
                    value: []
                },
                'selectedColumn': {
                    enumerable: false,
                    writable: true,
                    value: undefined
                },
                'filename': {
                    enumerable: false,
                    writable: true,
                    value: undefined
                },
                'reservedClassifications': {
                    enumerable: false,
                    writable: true,
                    value: []
                }
            });

        };

        //FIXME
        var getClassificationName = function (classification) {
          return classification.getName ? classification.getName() : classification.name;
        };

        ModelManager.prototype = {

            addEntityToTree: function(tree, classification) {
                function addToTree(item) {
                      var treeNodeName = getClassificationName(item),
                          addEntityParentName = getClassificationName(classification.parent);
                      if (treeNodeName === addEntityParentName) {
                        if (!item.children) {
                          item.children = [];
                        }
                        var duplicate = _.find(item.children, function (ch) {
                          return ch.name === classification.getName() && ch.type === classification.type;
                        });

                        if (!duplicate) {
                          classification.deadend = true;
                          item.children.push(classification);
                        }

                    } else {
                        _.forEach(item.children, function(element) {
                            addToTree(element);
                        });
                    }
                }

                addToTree(tree);
            },
            addEntitySubclassesToGlobalTree: function(entity) {
              this.addEntitySubclassesToTree(LANGUAGE.EN.CLASSES[0], entity);
            },
            addEntitySubclassesToTree: function (tree, entity) {
              for(var i = 0; i < entity.classifications.length; i++) {
                this.addEntityToTree(tree, entity.classifications[i]);
              }
            },
            removeEntityFromTree: function(tree, entity) {
                function removeFromTree(item) {
                    if (item.children) {
                        var evens = _.remove(item.children, function(child) {
                          return getClassificationName(child) === getClassificationName(entity) && child.deadend;
                        });
                        _.forEach(item.children, function(element) {
                            removeFromTree(element, entity);
                        });
                    }
                }

                removeFromTree(tree);
            },
            removeEntityFromReservedClassificationsTree: function(entity) {
                this.removeEntityFromTree(this.getReservedClassifications()[0], entity);
            },
            removeEntityFromGlobalTree: function(entity) {
                this.removeEntityFromTree(LANGUAGE.EN.CLASSES[0], entity);
            },
            setSelectedDbLink: function(linkObject) {
                this.selectedTable = table;
            },
            setSelectedTable: function(table) {
                this.selectedTable = table;
            },
            getSelectedTable: function() {
                return this.selectedTable;
            },
            setSelectedEntity: function(entity) {
                this.selectedEntity = entity;
            },
            setReservedClassifications: function(classifications) {
                this.reservedClassifications = classifications;
            },
            getReservedClassifications: function(classifications) {
                return this.reservedClassifications ;
            },
            getSelectedEntity: function(entity) {
                return this.selectedEntity;
            },
            addToLanguageModel: function(entity) {
                this.languageModel.push(entity);
            },
            removeFromLanguageModel: function(entity) {
                var thiz = this;
                var evens = _.remove(this.languageModel, function(element) {
                  if(element.entity.name === entity.entity.name) {
                      thiz.removeDefineClasses(entity);
                      return true;
                  }
                });
            },
            removeDefineClasses: function(entity) {
                _.forEach(entity.entity.classifications, function(classification) {
                    var parentClass = classification.getParent();
                    if(parentClass) {
                        _.remove(parentClass.children, function(classItem) {
                            return classItem.entity === entity.entity;
                        });
                    }

                    _.forEach(classification.children, function(item) {
                        _.remove(item.entity.classifications, function(cls) {
                            return cls.parent.entity === entity.entity;
                        });
                    });
                });
            },
            /**
             *   Will fetch wrapper object for current table.
             *   @table - table in question. Instance of Table class.
             */
            findDBTableEntityByTable: function(table) {
                return _.find(this.dbModel, function(tableModel) {
                    return angular.equals(tableModel.entity.name, table.name);
                });
            },
            /**
             *   Will find a language model by it's name. or return null.
             *   @name - model in question. A String.
             */
            findLanguageEntityByName: function(name) {
                return _.find(this.languageModel, function(lm) {
                    var entityNameRegex = new RegExp('^' + name + '$', 'i');
                    return entityNameRegex.test(lm.entity.name);
                });
            },
            findLanguageEntityByNameInExistingEntityAndBasicClasses: function(name) {
                var result = this.findLanguageEntityByName(name);
                if(angular.isDefined(result)) {
                    return result;
                }
                var forbiddenNameList = ['unit_of_measure_age'];
                function findNodeName(item) {
                    forbiddenNameList.push(item.name);
                    _.forEach(item.children, function(element) {
                        findNodeName(element);
                    });
                }
                findNodeName(LANGUAGE.EN.CLASSES[0]);
                return _.find(forbiddenNameList, function(item) {
                    var entityNameRegex = new RegExp('^' + name + '$', 'i');
                    return entityNameRegex.test(item);
                });
            },
            /*
             *   Will "unpack" each model element (which is a d3 object), fetch entity object from
             *   it.
             *   @return a list of model entities from each language model element.
             */
            extractLanguageModelEntities: function() {
                return _.map(this.languageModel, function(m) {
                    return m.entity;
                });
            },
            setSelectedColumn: function(column) {
                this.selectedColumn = column;
            },
            getSelectedColumn: function() {
                return this.selectedColumn;
            },
            setDBModel: function(dbModel) {
                this.dbModel = dbModel;
            },
            getDBModel: function() {
                return this.dbModel;
            },
            getRelationships: function() {
                return this.relationships;
            },
            getFileName: function() {
                return this.filename;
            },
            setFileName: function(filename) {
                this.filename = filename;
            },
            setLanguageModel: function(model) {
                this.languageModel = model;
            },
            getLanguageModel: function() {
                return this.languageModel;
            },
            ifEntityCollide: function(ent) {
                var ret = _.find(this.languageModel, function(eInModel) {
                    if (ent.entity.name === eInModel.entity.name) {
                        return false;
                    }

                    var x = ent.self.datum().x;
                    var y = ent.self.datum().y;
                    var width = ent.width;
                    var height = ent.height;
                    return eInModel.isInside({x: x, y: y, width: width, height: height});


                });
                return ret;
            },
            ifTableCollide: function(table) {
                var ret = _.find(this.dbModel, function(tableInModel) {
                    if (table.entity.name === tableInModel.entity.name) {
                        return false;
                    }

                    var x = table.self.datum().x;
                    var y = table.self.datum().y;
                    return tableInModel.isInside(x, y);


                });
                return ret;
            },
            /**
             *       Will go through the db entities list and return a list of matching result.
             *       NOTE : a fuzzy search will be added
             *       @name - srting name to search for
             *       @deactivate - a flag that shows if we need to deactivate entities that has no match
             */
            activateEntityByName: function(name, isDB) {
                var ret = [];
                var target = isDB ? this.dbModel : this.languageModel;

                _.forEach(target, function(table) {
                    ret.push(table.entity.name);
                });

                var f = new Fuse(ret);
                var result = f.search(name);

                _.forEach(target, function(entity, i) {


                    var found = _.find(result, function(ind) {
                        return ind === i;
                    });

                    if (angular.isUndefined(found)) {
                        $log.info('deactiating entity');
                        entity.deactivate();

                    }
                });

                return result;


            },
            /**
             *       Will go through the db or languageModel entities list and return a list of matching result.
             *       NOTE : a fuzzy search will be added
             *       @name - string name to search for
             *       @deactivate - a flag that shows if we need to deactivate entities that has no match
             */
            activateEntityByNameOrTermName: function(name, isDB) {
                var searchOptions = {
                    keys: [],
                    threshold: 0,
                };
                var target = isDB ? this.dbModel : this.languageModel;
                searchOptions.keys = isDB ? ['entity.name'] : ['entity.name', 'entity.terms.name'];

                var f = new Fuse(target, searchOptions);
                var result = f.search(name);

                _.forEach(target, function(entity) {

                    var found = _.find(result, function(item) {
                        return item === entity;
                    });
    
                    entity.deactivate();
                    if (found) {
                        entity.activate();
                        entity.searched();
                    }
                });

                return result;
            },
            /**
             *       Will go through the db entities list and return a list of matching result.
             */
            activateAllDbEntities: function() {
                _.forEach(this.dbModel, function(table) {
                    table.activate();
                });
            },
            /**
             *       Will go through the model entities list and return a list of matching result.
             */
            activateAllModelEntities: function() {
                _.forEach(this.languageModel, function(entity) {
                    entity.activate();
                });
            },

            /**
            *   Adds new relationship. A relation ship is one to one connection between entities.
            *   When user drags one entity on another and select some syntax connections between them
            *   she creates a relationship.
            */
            addRelationship: function(objectEntity, subjectEntity, selections) {
                var relationship = {
                    objectEntity: objectEntity,
                    subjectEntity: subjectEntity,
                    selections: selections
                };
                this.relationships.push(relationship);
            },
            initRelationships: function (objectEntity, subjectEntity, selections) {
                var relationship = _.find(this.relationships, function(e) {
                    return e.objectEntity === objectEntity && e.subjectEntity === subjectEntity
                        || e.objectEntity === subjectEntity  && e.subjectEntity === objectEntity;
                });

                if (relationship) {
                    relationship.selections = _.uniq(_.union(selections, relationship.selections), 'text');
                } else {
                    relationship = {
                        objectEntity: objectEntity,
                        subjectEntity: subjectEntity,
                        selections: selections
                    };
                    this.relationships.push(relationship);
                }
                return true;
            },
            /**
            *   Update relationship selections
            */
            updateRelationship: function(objectEntity, subjectEntity, selections) {
                if (!selections || selections.length === 0) {
                    this.removeRelationshipsForConnection(objectEntity, subjectEntity);
                    return false;
                }
                var relationship = _.find(this.relationships, function(e) {
                    return e.objectEntity === objectEntity && e.subjectEntity === subjectEntity
                        || e.objectEntity === subjectEntity  && e.subjectEntity === objectEntity;
                });

                if (relationship) {
                    relationship.selections = selections;
                } else {
                    relationship = {
                        objectEntity: objectEntity,
                        subjectEntity: subjectEntity,
                        selections: selections
                    };
                    this.relationships.push(relationship);
                }
                return true;
            },

            findRelationshipsForEntity : function(entity) {
                var name = entity.name;
                return _.filter(this.relationships, function(e) {
                    return e.objectEntity.name === name || e.subjectEntity.name === name;
                });
            },

            removeRelationshipsForEntity : function(entity) {
                var name = entity.name;
                return _.remove(this.relationships, function(e) {
                    return e.objectEntity.name === name || e.subjectEntity.name === name;
                });
            },

            findRelationshipsForConnection: function (object, subject) {
                return _.filter(this.relationships, function(e) {
                    return e.objectEntity.name === object.name && e.subjectEntity.name === subject.name;
                })
            },

            removeRelationshipsForConnection : function(object, subject) {
                return _.remove(this.relationships, function(e) {
                    return e.objectEntity.name === object.name && e.subjectEntity.name === subject.name;
                });
            },

            createDBConnections: function(model, joins, inclusions) {
                var thiz = this;
                _.forEach(joins, function (link) {
                    thiz.processDBLink(model, link, true, false);
                });

                _.forEach(inclusions, function (link) {
                    thiz.processDBLink(model, link, false, true);
                });
            },

            processDBLink: function (model, link, isJoin, isInclusion) {
                var fromTable, toTable;

                fromTable = _.find(model, function (table) {
                    return angular.equals(table.entity.name, link.fromTable);
                });

                toTable = _.find(model, function (table) {
                    return angular.equals(table.entity.name, link.toTable);
                });

                if (angular.isUndefined(fromTable) ||  angular.isUndefined(toTable)) {
                    throw 'Model is corrupted either to or from model not found!'
                }

                fromTable.addConnection(toTable, link.fromColumn, link.toColumn, isJoin, isInclusion, LANGUAGE.DEPENDENCY.SUPERSET);
            },

            mapUOMtoProperty : function(unitOfMeasureEntities) {
                var map = {};
                //0 - currency
                //1 - age (empty)
                //2 - area
                //3 - duration
                //4 - length
                //5 - volume
                //6 - weight
                map['age'] = angular.copy(unitOfMeasureEntities[3].children);
                map['area'] = angular.copy(unitOfMeasureEntities[2].children);
                map['depth'] = angular.copy(unitOfMeasureEntities[4].children);
                map['duration'] = angular.copy(unitOfMeasureEntities[3].children);
                map['height'] = angular.copy(unitOfMeasureEntities[4].children);
                map['length'] = angular.copy(unitOfMeasureEntities[4].children);
                map['price'] = angular.copy(unitOfMeasureEntities[0].children);
                map['size'] = [].concat(unitOfMeasureEntities[0].children,
                    unitOfMeasureEntities[2].children,
                    unitOfMeasureEntities[3].children,
                    unitOfMeasureEntities[4].children,
                    unitOfMeasureEntities[4].children,
                    unitOfMeasureEntities[6].children);
                map['value'] = angular.copy(unitOfMeasureEntities[0].children);
                map['volume'] = angular.copy(unitOfMeasureEntities[5].children);
                map['weight'] = angular.copy(unitOfMeasureEntities[6].children);
                map['width'] = angular.copy(unitOfMeasureEntities[4].children);
                return map;
              },
              getClassificationName : function (classification) {
                return classification.getName ? classification.getName() : classification.name;
              },
              setIndicatedEntity: function (cmd) {
                  this.inidcatedEntity = cmd;
              },
              getIndicatedEntity: function () {
                return this.inidcatedEntity;
              }
        };

        var service = new ModelManager()


        return service;
    }


})();