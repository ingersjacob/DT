(function() {
    'use strict';

    /**
     * A utility service that make copies of objects and other usefull stuff
     * 
     * 
     */

    angular.module('customizerApp')
        .factory('UtilsService', UtilsService);

    function UtilsService(CONSTANTS, ModelManager, A05Builder, LANGUAGE, toastr, EntitiesModel, $uibModal) {

        var UtilsService = function() {};

        UtilsService.prototype = {
            _findGroupForClass: function(clazz, group) {

                clazz = this.findParentInClassificationTree(clazz);

                var clazzName = this.getNameFromClassification(clazz);
                var self = this;


                var res = _.find(group, function(classification) {
                    return clazzName === self.getNameFromClassification(classification);
                });

                if (!res) {
                    throw 'Class with name: ' + clazzName + ' not found ';
                }

                return res.group;

            },
            /**
             *   Converts model to a A05 string and saves it to a file.  
             */
            saveToFile: function(filename) {
                var dbModel = ModelManager.getDBModel();
                var languageModel = ModelManager.getLanguageModel();
                var entitiesModel = new EntitiesModel(languageModel, ModelManager.getRelationships());
                var builder = new A05Builder(dbModel, entitiesModel);
                builder.process();

                var blob = new Blob([builder.result], { type: "text/plain;charset=utf-8" });
                saveAs(blob, filename + ".a05");

            },

            isFunction: function(objectToCheck) {
                return angular.isDefined(objectToCheck) && objectToCheck !== null && {}.toString.call(objectToCheck) === '[object Function]';
            },

            error: function(message) {
                toastr.error(message, 'Error');
            },

            entityToString : function(entity) {
                return entity.name;
            },

            getNameFromClassification : function(classification) {

                return classification.getName ? classification.getName() : classification.name;
            },
            isPredefinedClassification : function(classification) {
                return !this.isFunction(classification.getEntity); 

            },

            shallowCopyTableObjects: function(src, dist) {
                this.sanityCheck(src, dist);
                dist.name = src.name;

                _.forEach(src.columns, function(column) {
                    var c = _.find(dist.columns, function(distColumn) {
                        return column.name === distColumn.name;
                    });
                    if (column.hidden !== undefined) {
                        c.hidden = column.hidden;
                    } else {
                        delete c.hidden;
                    }
                    if (column.excluded !== undefined) {
                        c.excluded = column.excluded;
                    } else {
                        delete c.excluded;
                    }
                    if (column.type !== undefined) {
                        c.type = column.type;
                    } else {
                        delete c.type;
                    }
                });

            },
            /**
             *   Return true if current class is presented in the classes list.  
             */
            isInClasses: function(clazz) {
                var searcher = function(element, aClazz) {
                    var ret = false;
                    if (angular.isDefined(element.children)) {
                        _.forEach(element.children, function(el) {
                            ret = searcher(el, aClazz);
                            return !ret;
                        });
                    }

                    return ret || angular.equals(element.name, aClazz.name)

                };

                return searcher(LANGUAGE.EN.CLASSES[0], clazz);;
            },

            filterCompatibleColumnsByType: function(type, columns) {

                var intSmallIntDecimalFloatFilter = function(column) {
                    var type = column.type.toLowerCase();
                    var ret = (type === CONSTANTS.DB.TYPE.INT ||
                        type === CONSTANTS.DB.TYPE.INTEGER ||
                        type === CONSTANTS.DB.TYPE.SMALLINT ||
                        type === CONSTANTS.DB.TYPE.DECIMAL ||
                        type === CONSTANTS.DB.TYPE.FLOAT);

                    return ret;
                };
                var charVarcharaDateFilter = function(column) {
                    var type = column.type.toLowerCase();
                    var ret = (type === CONSTANTS.DB.TYPE.CHAR ||
                        type === CONSTANTS.DB.TYPE.VARCHAR ||
                        type === CONSTANTS.DB.TYPE.TIMESTAMP ||
                        type === CONSTANTS.DB.TYPE.TIME ||
                        type === CONSTANTS.DB.TYPE.DATE);

                    return ret;
                };

                switch (type.toLowerCase()) {
                    case CONSTANTS.DB.TYPE.INT:
                    case CONSTANTS.DB.TYPE.INTEGER:
                    case CONSTANTS.DB.TYPE.SMALLINT:
                    case CONSTANTS.DB.TYPE.DECIMAL:
                    case CONSTANTS.DB.TYPE.FLOAT:
                        return _.filter(columns, intSmallIntDecimalFloatFilter);
                    case CONSTANTS.DB.TYPE.CHAR:
                    case CONSTANTS.DB.TYPE.VARCHAR:
                    case CONSTANTS.DB.TYPE.TIME:
                    case CONSTANTS.DB.TYPE.TIMESTAMP:
                    case CONSTANTS.DB.TYPE.DATE:
                        return _.filter(columns, charVarcharaDateFilter);
                }

                return null;
            },
            shallowCopyColumnObjects: function(src, dist) {
                dist.name = src.name;
                if (src.hidden !== undefined) {
                    dist.hidden = src.hidden;
                } else {
                    delete dist.hidden;
                }
                if (src.excluded !== undefined) {
                    dist.excluded = src.excluded;
                } else {
                    delete dist.excluded;
                }
                if (src.caseConversion !== undefined) {
                    dist.caseConversion = src.caseConversion;
                } else {
                    delete dist.caseConversion;
                }
                if (src.isKey !== undefined) {
                    dist.isKey = src.isKey;
                } else {
                    delete dist.isKey;
                }

            },

            shallowCopyTableColumnsHiddenObjects: function(src, dist) {

                this.sanityCheck(src, dist);

                _.forEach(src.columns, function(column) {
                    var c = _.find(dist.columns, function(distColumn) {
                        return column.name === distColumn.name;
                    });

                    if (column.hidden !== undefined) {
                        c.hidden = column.hidden;
                    } else {
                        delete c.hidden;
                    }
                });

            },

            shallowCopyTableColumnsExcludedObjects: function(src, dist) {

                this.sanityCheck(src, dist);

                _.forEach(src.columns, function(column) {
                    var c = _.find(dist.columns, function(distColumn) {
                        return column.name === distColumn.name;
                    });

                    if (column.excluded !== undefined) {
                        c.excluded = column.excluded;
                    } else {
                        delete c.excluded;
                    }
                });

            },

            findNounToNounConnectionsForSyntax: function(syntax) {

                var rel = _.find(LANGUAGE.EN.NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS, function(relationship) {
                    return angular.equals(syntax.name, relationship.name);
                });

                return rel.connections;

            },


            /**
             * Will find a closest parent in the @tree. Assumes that each node of the @tree and @instance has an id field in followinf format  
             *   instance.id = 'toproot:sibling1:sibling2:instancename'

             */
            findParentInClassificationTree: function(instance) {
                var ret = undefined;
                var search = function(node) {

                    if (angular.isUndefined(node.parent)) {
                        ret = node;
                        return;
                    }

                    search(node.parent)
                };

                search(instance);

                return ret;

            },

            findParentInClassificationTreeByName: function(instance, name) {
                var ret = undefined;
                var search = function(node) {
                    if (node.name === name) {
                        ret = node;
                        return;
                    }
                    if (angular.isUndefined(node.parent)) {
                        return;
                    }
                    search(node.parent)
                };

                search(instance);

                return ret;

            },

            findNounToAdjectiveGroupForClass: function(clazz) {

                return this._findGroupForClass(clazz, LANGUAGE.EN.NOUN_TO_ADJECTIVE_GROUP_CLASSIFICATION);
            },

            findNounToVerbGroupForClass: function(clazz) {

                return this._findGroupForClass(clazz, LANGUAGE.EN.NOUN_TO_VERB_GROUP_CLASSIFICATION);
            },

            findNounToNounGroupForClass: function(clazz) {
                return this._findGroupForClass(clazz, LANGUAGE.EN.NOUN_TO_NOUN_GROUP_CLASSIFICATION);
            },

            sanityCheck: function(src, dist) {
                if (Boolean(src.columns) ^ Boolean(dist.columns)) {
                    throw 'Columns ot the source and dist does not match.';
                }

                if ((src.columns && dist.columns) && (src.columns.length != dist.columns.length)) {
                    throw 'Columns ot the source and dist does not match.';
                }
            },

            /**
            * Filter out only entities that are good enough to be constituents, that have sql, are not composite
            * entities themselfs and not the host entitiy.
            * @host entitiy that contains other entities.
            */
            filterCandidatesForComposits : function(host) {

                return _.filter(ModelManager.extractLanguageModelEntities() , function(entity) {
                    return (entity.name !== host.name && entity.sql && entity.constituents.length === 0);
                });
            },            

            isEntitiesEqual : function(e1, e2) {
                return e1.name === e2.name;
            },            

            isEntityPresentedInList : function(list, entity) {
                var thiz = this;
                var idx = - 1;
                var match = _.find(list, function(e, i) {
                    idx = i;
                    return  thiz.isEntitiesEqual(e, entity);                   
                });

                return (!match ? -1 : idx)  ;
            },

            /**
            *   intersect two arrays of entities by name.
            *
            */
            
            intersectEntitiesByName : function (list, filter) {

                var ret = [];

                _.forEach(list, function(listElement) {
                    _.forEach(filter, function(filterElement) {
                        if (listElement === filterElement) {
                            ret.push(listElement);
                            return false;
                        }

                    });
                });

                return ret;
            },

            confirmDialog: function (title, message) {
              return $uibModal.open({
                templateUrl: 'app/customizer/ui/confirm-dialog.template.html',
                controller: function($scope, $uibModalInstance) {
                  $scope.title = title;
                  $scope.message = message;

                  $scope.ok = function () {
                    $uibModalInstance.close(true);
                  };

                  $scope.cancel = function () {
                    $uibModalInstance.close(false);
                  }
                }
              });
            },
            shallowCopy: function (src, dst) {
                if (angular.isArray(src)) {
                  dst = dst || [];

                  for (var i = 0; i < src.length; i++) {
                    dst[i] = src[i];
                  }
                } else if (angular.isObject(src)) {
                  dst = dst || {};

                  for (var key in src) {
                    if (hasOwnProperty.call(src, key) && !(key.charAt(0) === '$' && key.charAt(1) === '$')) {
                      dst[key] = src[key];
                    }
                  }
                }
                return dst || src;
            },
          isSubclassOfQuantifiedProperty: function (classificationName) {
            //TODO check children too
            return !!_.find(LANGUAGE.EN.CLASSES[0].children[9].children[0].children, function (qp) {
              return qp.name === classificationName;
            })
          },
            isNounValid: function (grammar) {
                return grammar && !grammar.singular && grammar.plural || grammar.singular && (grammar.he || grammar.she || grammar.it);
            },
            isAdjValid: function (grammar) {
                return grammar && !!grammar.positive;
            },
            isVerbValid: function (grammar) {
                return grammar && !!grammar.todo && !!grammar.nowdoes && !!grammar.yesterdaydid
                    && !!grammar.hasdone && !!grammar.isdoing;
            },
            isGrammarValid: function (grammar, type) {
                switch (type) {
                    case LANGUAGE.WORD_TYPE.NOUN: {
                        return this.isNounValid(grammar);
                    }
                    case LANGUAGE.WORD_TYPE.ADJECTIVE: {
                        return this.isAdjValid(grammar);
                    }
                    case LANGUAGE.WORD_TYPE.VERB: {
                        return this.isVerbValid(grammar);
                    }
                    case LANGUAGE.WORD_TYPE.PROPER_NAME: {
                        return true;
                    }
                    default: {
                        throw type + ' word type is not support';
                    }
                }
            }

        };

        return new UtilsService();
    }


})();
