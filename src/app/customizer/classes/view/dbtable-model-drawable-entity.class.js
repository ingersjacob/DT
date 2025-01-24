(function() {
    'use strict';

    /**
     *
     * A sibling of AbstractDrawableEntity which will draw an entity of the conceptual model. 
     * No-term entity will end up as a circle and so on.
     */

    angular.module('customizerApp')
        .factory('DBTableModelDrawableEntity', DBTableModelDrawableEntity);

    function DBTableModelDrawableEntity($rootScope, AbstractDrawableEntity, CONSTANTS, ModelManager, DBColumnModelDrawable, DBTableDrawableLink, $log) {

        var DBTableModelDrawableEntity = function(context, entity, opts) {
            /**
             * A list of DBColumnDrawable elements. Holds information about the columns and their representations.
             */
            Object.defineProperties(this, {

                'columns': {
                    enumerable: false,
                    writable: true,
                    value: []
                },
                'totalWidth': {
                    enumerable: false,
                    writable: true,
                    value: 80
                },
                'totalHeight': {
                    enumerable: false,
                    writable: true,
                    value: 40
                },
                'baseWidth': {
                    enumerable: false,
                    writable: true,
                    value: 80
                },
                'baseHeight': {
                    enumerable: false,
                    writable: true,
                    value: 40
                }
            });
            AbstractDrawableEntity.apply(this, [context, entity, opts]);
        };


        DBTableModelDrawableEntity.prototype = {};

        var methods = {
            createShape: function(x, y, drag) {
                var newg = this.context.append('g');
                newg.attr('transform', 'translate(' + x + ',' + y + ')')
                    .call(drag);

                var text = newg.append('text').text(this.entity.name).attr("font-family", "sans-serif").attr("font-size", "16px");
                var textBBox = text.node().getBBox();

                var initWidth = textBBox.width + 20 > this.baseWidth ? textBBox.width + 20 : this.baseWidth;
                this.totalWidth = initWidth;

                text.remove();

                newg.data([this]);
                
                drag.on('start', function(d) {
                    var mouse = d3.mouse(this);
                    d.startX = d.x;
                    d.startY = d.y;
                });

                this.drawColumns(newg, this.entity.columns, initWidth, this.baseHeight, 2);

                var self = this;
                newg.append('rect')
                    .attr('x', 0)
                    .attr('y', 0)
                    .attr('width', initWidth)
                    .attr('height', this.baseHeight)
                    .classed('dbtable', true)
                    .on("dblclick", function(d) {

                        var currentSelected = ModelManager.getSelectedTable();


                        d3.select(this).classed('active', !d3.select(this).classed('active'));
                        // if (angular.isDefined(currentSelected) && currentSelected !== null && currentSelected.entity === d.entity) {
                        //     ModelManager.setSelectedTable(null);
                        //     return;
                        // }


                        if (angular.isDefined(currentSelected) && currentSelected !== null) {
                            currentSelected.self.selectAll('.dbtable').classed('active', false);
                        }

                        ModelManager.setSelectedTable(self);

                        $rootScope.$broadcast(CONSTANTS.APP.EVENT.DB_TABLE_INTERACTED, self);
                        d3.event.stopPropagation();
                    });

                text = newg.append('text').text(this.entity.name).attr("font-family", "sans-serif").attr("font-size", "16px");
                textBBox = text.node().getBBox();
                text.attr('x', -textBBox.width / 2 + initWidth / 2);
                text.attr('y', this.baseHeight / 2 + textBBox.height / 4);

                function zoomed() {
                   // d3.event.sourceEvent.stopPropagation();

                    $log.info('zoomig entity');
                }
                var zoom = d3.zoom()
                    .scaleExtent([1, 10])
                    .on("zoom", zoomed);

                newg.call(zoom);

                return newg;
            },
            refresh: function() {
                var thiz = this;

                var columns = _.map(this.columns, function (c) {
                    return c.entity;
                });

                thiz.removeColumns(columns);
                thiz.drawColumns(this.self, thiz.entity.columns, thiz.baseWidth, thiz.baseHeight, 2, 0);
                restoreConnections(thiz.entity.joins, true);
                restoreConnections(thiz.entity.inclusions, false);

                _.forEach(this.connections, function (conn) {
                    conn.update();
                });

                this.self.selectAll('.column').classed('hiddencolumn', function(d) {
                    return d.entity.hidden;
                });

                this.self.selectAll('span').classed('hidden', function(d) {
                    return !d.entity.isKey;
                });
                this.self.select('text').text(thiz.entity.name);

            },
            ifCollide: function() {
                return ModelManager.ifTableCollide(this);
            },
            /*
             *   Will find if point is inside the area of table node. The area 
             *   starts at the left upper corner of the table icon, the width 
             *   is the total width, summ of the table icon's width plus widths of 
             *   all the columns. The height is the height of the table icon.
             *   @x x coordinate of the point in question
             *   @y y coordinate of the point in question
             */

            isInside: function(x, y) {

                var thisX = this.self.datum().x;
                var thisY = this.self.datum().y;

                var collisionByX = (x >= thisX && x <= thisX + this.totalWidth) || (x + this.totalWidth >= thisX && x + this.totalWidth <= thisX + this.totalWidth);

                var collisionByY = (y >= thisY && y <= thisY + this.totalHeight) || (y + this.totalHeight >= thisY && y + this.totalHeight <= thisY + this.totalHeight);
                $log.debug('this x  : ' + x + ', y : ' + y + ', width : ' + this.totalWidth);
                return collisionByX && collisionByY;

            },
            updatePosition: function(dx, dy) {},

            updateConnections: function(dx, dy) {
                var thiz = this;
                _.forEach(this.connections, function(connection) {
                    connection.update(dx, dy);
                });
            },
            findConnectionsForColumn: function(columnName) {
                var thiz = this;
                return _.filter(this.connections, function(connection) {
                    return (connection.object === thiz || connection.subject === thiz) && (connection.from.entity.name === columnName || connection.to.entity.name === columnName);
                });
            },
            /*
             *   Will connect this DBTable object to the subject DBTable
             *   @subject to which object to connect. Instance of DBTableModelDrawableEntity.
             *   @from from which column do we connect in this object. Is a String that holds name of the column.
             *   @to to which column do we connect in the subject. Is a String that holds name of the column.
             *   @isJoin shows if this connection is a join, could be undefined which means that we do not know
             *   @isInclusion shows if this connection is an inclusion, could be undefined which means that we do not know
             */
            addConnection: function(subject, from, to, isJoin, isInclusion, type) {

                var thiz = this;
                var connection = _.find(this.connections, function(connection) {
                    return connection.object === thiz && connection.subject === subject && connection.from.entity.name === from && connection.to.entity.name === to;
                });

                if (connection) {
                    /*
                     *   When duplicated a connection could be missed. Scenario : if user read from a a05 file 
                     *   each connection could be saved twice : one for join and one for inclusion
                     *   TODO : need to refactor it, this class must not be affected of any a05 problems. 
                     */
                    connection.isJoin = isJoin || connection.isJoin;
                    connection.isInclusion = isInclusion || connection.isJoin;
                    //already connected
                    return connection;
                }

                var fromData = _.find(this.columns, function(data) {
                    return angular.equals(data.entity.name, from);
                });

                if (angular.isUndefined(fromData)) {
                    throw 'FROM : Column ' + from + ' is not found in the table ' + this.entity.name
                }

                var toData = _.find(subject.columns, function(data) {
                    return angular.equals(data.entity.name, to);
                });

                if (angular.isUndefined(toData)) {
                    throw 'TO : Column ' + from + ' is not found in the table ' + this.entity.name
                }                

                connection = new DBTableDrawableLink(this.self, this, subject, fromData, toData, isJoin, isInclusion, false, type);

                this.connections.push(connection);
                if (isJoin) {
                    thiz.entity.joins = thiz.entity.joins || [];
                    addEntityConnection(thiz.entity.joins, connection);
                }
                if (isInclusion) {
                    thiz.entity.inclusions = thiz.entity.inclusions || [];
                    addEntityConnection(thiz.entity.inclusions, connection);
                }

                subject.addConnectionParent(this, fromData, toData, isJoin, isInclusion, connection.link);
                return connection;
            },

            /**
             *       Will add a reverce connection to the parent object. The connection will be marked 
             *       with flag isReverce set to true to easily recignize such duplicates from 
             *       regular connections.
             */
            addConnectionParent: function(object, fromData, toData, isJoin, isInclusion, link, type) {
                var connection = new DBTableDrawableLink(this.self, object, this, fromData, toData, isJoin, isInclusion, true, type);
                connection.link = link;
                this.connections.push(connection);
                if (isJoin) {
                    this.entity.joins = this.entity.joins || [];
                    addEntityConnection(this.entity.joins, connection);
                }
                if (isInclusion) {
                    this.entity.inclusions = this.entity.inclusions || [];
                    addEntityConnection(this.entity.inclusions, connection);
                }
            },
            /**
             *       Will remove connection between two coumns
             */
            removeConnection: function(subject, from, to) {
                var thiz = this;
                var index = -1;
                var connection = _.find(this.connections, function(connection, i) {
                    index = i;
                    return connection.object === thiz && connection.subject === subject && connection.from.entity.name === from && connection.to.entity.name === to;
                });

                if (angular.isUndefined(connection)) {
                    throw 'No connection found between tables ' + this.entity.name + ' and ' + subject.entity.name + ' from ' + from + ' to ' + to;
                }
                $log.debug('removing link ' + connection.link);

                connection.link.remove();
                _.pullAt(this.connections, index);

                subject.removeReverceConnection(this, from, to);
            },
            /**
             *       Remove reverce connection from object. Called when a connection is remove between objects 
             *       to cleanup links from both sides. 
             */
            removeReverceConnection: function(object, from, to) {
                var thiz = this;
                var index = -1;
                var connection = _.find(this.connections, function(connection, i) {
                    index = i;
                    return connection.subject === thiz && connection.object === object && connection.from.entity.name === from && connection.to.entity.name === to;
                });

                if (angular.isUndefined(connection)) {
                    throw 'No connection found between tables ' + object.entity.name + ' and ' + this.entity.name + ' from ' + from + ' to ' + to;
                }

                _.pullAt(this.connections, index);

            },


            onConnectionMoved: function(connection, dx, dy) {

                var thiz = this;
                this.attr('x2', function(d, i) {
                    if (d.to == connection) {
                        d.x += dx;
                    }
                    return d.x;
                }).attr('y2', function(d, i) {
                    if (d.to == connection) {
                        d.y += dy;
                    }
                    return d.y;
                });

            },
            deactivate: function() {
                $log.debug('deactivating DB entity : ' + this.entity.name);
                this.self.classed('active', false);

                _.forEach(this.connections, function(connection) {
                    if (connection.isReverce) {
                        connection.link.classed('active', false);
                    }

                });
            },
            activate: function() {
                $log.debug('activating entity : ' + this.entity.name);
                this.self.classed('active', true);

                _.forEach(this.connections, function(connection) {
                    if (connection.isReverce) {
                        connection.link.classed('active', true);
                    }
                });

            },
            drawColumns: function(context, columns, baseWidth, baseHeight, border, startIndex) {

                if (!columns || !columns.length) {
                    return;
                }

                var thiz = this;
                var columnIndex = startIndex || 0;

                _.forEach(columns, function(column) {
                    var columnWrapper = new DBColumnModelDrawable(context, column, baseWidth, baseHeight, border, columnIndex, thiz.totalWidth);
                    thiz.totalWidth += columnWrapper.width;
                    thiz.columns.push(columnWrapper);
                    columnIndex++;
                });
            },
            removeColumns: function (columns) {
                if (!columns) return;
                var thiz = this;
                var connections = this.connections;
                _.forEach(thiz.columns, function (columnModel) {
                    var isRemoved = _.find(columns, function (c) {
                        return c.name === columnModel.entity.name;
                    });
                    if (isRemoved) {
                        var objectConnections = _.filter(connections, function (conn) {
                            return thiz.entity.name === conn.object.entity.name && conn.from.entity.name === columnModel.entity.name;
                        });
                        _.forEach(objectConnections, function (conn) {
                            thiz.removeConnection(conn.subject, conn.from.entity.name, conn.to.entity.name);
                        });
                        var subjectConnections = _.filter(connections, function (conn) {
                            return thiz.entity.name === conn.subject.entity.name && conn.to.entity.name === columnModel.entity.name;
                        });
                        _.forEach(subjectConnections, function (conn) {
                            conn.object.removeConnection(conn.subject, conn.from.entity.name, conn.to.entity.name);
                        });
                        columnModel.remove();
                        thiz.totalWidth -= columnModel.width;
                    }
                });

                _.forEach(columns, function (column) {
                    _.remove(thiz.columns, function (columnModel) {
                        return columnModel.entity.name === column.name;
                    })
                });
            },
            remove: function () {
                var columns = _.map(this.columns, function (c) {
                    return c.entity;
                });
                this.removeColumns(columns);
                AbstractDrawableEntity.prototype.remove.call(this);
            }
        };

        function restoreConnections(connections, isJoin) {
            var model = ModelManager.getDBModel();
            var removeIndexes = [];
            _.forEach(connections, function (link, index) {
                try {
                    var fromTable = _.find(model, function (table) {
                        return angular.equals(table.entity.name, link.object.entity.name);
                    }),
                        toTable = _.find(model, function (table) {
                        return angular.equals(table.entity.name, link.subject.entity.name);
                    });

                    if (angular.isUndefined(fromTable) ||  angular.isUndefined(toTable)) {
                        throw 'Model is corrupted either to or from model not found!'
                    }

                    var conn = fromTable.addConnection(toTable, link.from.entity.name, link.to.entity.name, isJoin, !isJoin, link.type);
                    conn.update();
                } catch (e) {
                    removeIndexes.push(index);
                }
            });

            for(var i = 0; i < removeIndexes.length; i++) {
                connections.splice(removeIndexes[i], 1);
            }
        }

        function addEntityConnection(resource, conn) {
            var index = _.findIndex(resource, function (res) {
                return res.from.entity.name == conn.from.entity.name && res.object.entity.name === conn.object.entity.name
                    && res.to.entity.name === conn.to.entity.name && res.subject.entity.name === conn.subject.entity.name
            });
            if (index === -1) {
                resource.push(conn);
                return;
            }
            if (index > -1) {
                resource[index] = conn;
            }
        }

        angular.extend(DBTableModelDrawableEntity.prototype, AbstractDrawableEntity.prototype, methods);
        return DBTableModelDrawableEntity;
    }

})();
