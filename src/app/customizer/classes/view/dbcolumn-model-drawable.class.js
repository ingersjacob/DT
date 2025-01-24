(function() {
    'use strict';

    /**
     *  Class that incapsulates data to represent a db column in d3 perspective (a wrapper), 
     *  contains data about coordinate e.t.c.
     *  @context - A context to draw the column upon. Immutable object.
     *  @entity - A column object that holds in busines data for this wrapper. Immutable object.
     *  @baseWidth - a width that column width will be calculated from. This number will be multiplicated with a scale factor.
     *  @baseHeight - a height that column width will be calculated from. This number will be multiplicated with a scale factor.
     *  @width - width of the element. Calculated as baseWidth * scale factor
     *  @height - height of the element. Calculated as baseHeight * scale factor
     *  @border - size of a border
     *  @columnIndex - index of the column in the DB, starts with 0, used to calculate in and out points of the table.
     *  @x - x coordinate of the upper-left corner of the table. Coordinate is in global coordinate system
     *  @y - y coordinate of the upper-left corner of the table. Coordinate is in global coordinate system
     *  @inX - x coordinate of an input point. The Point that connection line connected starts from. Coordinate is in Table's coordinate system
     *  @inY - y coordinate of an input point. The Point that connection line connected starts from. Coordinate is in Table's coordinate system
     *  @outX - x coordinate of an output point. The Point that connection line leads to. 
     *  @outY - y coordinate of an output point. The Point that connection line leads to.
     *  @self - d3 object representing the column.
     *  
     */

    angular.module('customizerApp')
        .factory('DBColumnModelDrawable', DBColumnModelDrawable);

    function DBColumnModelDrawable($rootScope, CONSTANTS, $log, ModelManager) {

        var DBColumnModelDrawable = function(context, entity, baseWidth, baseHeight, border, columnIndex, tableWidth) {
            Object.defineProperties(this, {
                'context': {
                    enumerable: false,
                    writable: false,
                    value: context
                },
                'entity': {
                    enumerable: false,
                    writable: true,
                    value: entity
                },
                'tableWidth': {
                    enumerable: false,
                    writable: false,
                    value: tableWidth
                },
                'baseWidth': {
                    enumerable: false,
                    writable: false,
                    value: baseWidth
                },
                'baseHeight': {
                    enumerable: false,
                    writable: false,
                    value: baseHeight
                },
                'width': {
                    enumerable: false,
                    writable: true,
                    value: 0
                },
                'height': {
                    enumerable: false,
                    writable: true,
                    value: 0
                },
                'border': {
                    enumerable: false,
                    writable: false,
                    value: border
                },
                'columnIndex': {
                    enumerable: false,
                    writable: true,
                    value: columnIndex
                },
                'x': {
                    enumerable: false,
                    writable: true,
                    value: 0
                },
                'y': {
                    enumerable: false,
                    writable: true,
                    value: 0
                },
                'inX': {
                    enumerable: false,
                    writable: true,
                    value: 0
                },
                'inY': {
                    enumerable: false,
                    writable: true,
                    value: 0
                },
                'outX': {
                    enumerable: false,
                    writable: true,
                    value: 0
                },
                'outY': {
                    enumerable: false,
                    writable: true,
                    value: 0
                },
                'self': {
                    enumerable: false,
                    writable: true,
                    value: undefined
                }
            });
            this.init();
            this.draw();
            this.decorate();
        };

        DBColumnModelDrawable.prototype = {
            x: function(d) {
                return d.x;
            },
            y: function(d) {
                return d.y;
            },

            init: function() {


                var text = this.context.append('text').text(this.entity.name)
                    .attr('class', 'column-text');
                var textBox = text.node().getBBox();

                this.width = textBox.width + textBox.width * 0.2 > this.baseWidth ? textBox.width + textBox.width * 0.2 : this.baseWidth;
                this.height = this.baseHeight;


                this.x = this.tableWidth + (this.border / 2) * (this.columnIndex + 1);
                this.y = 0;

                var inOutX = (this.x + this.width / 2);
                var inY = this.height / 2;
                var outY = this.height / 2;

                this.inX = inOutX;
                this.outX = inOutX;
                this.inY = inY;
                this.outY = outY;

                text.remove();

                $log.debug('Initialized a column wth name :' + this.entity.name + ', x : ' + this.x + ', y : ' + this.y + ', width : ' + this.width + ', height : ' + this.height);

            },

            draw: function() {
                var thiz = this;
                var table = thiz.context.data()[0];
                var hasConnection = table.findConnectionsForColumn(this.entity.name).length > 0;
                this.self = this.context.append('rect')
                    .data([this]);

                this.self.attr('x', function(d, i) {
                        return d.x;
                    })
                    .attr('y', function(d) {
                        return d.y;
                    })
                    .attr('width', this.width)
                    .attr('height', this.height)
                    .classed('excluded', this.entity.excluded)
                    .classed('hasConnection', hasConnection)
                    .classed('column', true)
                    .on('click', function (d) {
                        thiz.setActive();
                    })
                    .on('dblclick', function(d) {
                        ModelManager.setSelectedColumn(d);
                        var table = thiz.context.data()[0];
                        ModelManager.setSelectedTable(table);
                        thiz.setActive();
                        $rootScope.$broadcast(CONSTANTS.APP.EVENT.COLUMN_INERACTED, { column: d });
                        d3.event.stopPropagation();
                    });
            },
            decorate: function() {
                var thiz = this;
                var decoration = this.context.append('svg:foreignObject').data([this]);
                decoration.attr('width', 20)
                    .attr('height', 20)
                    .attr('x', function(d, i) {
                        return d.x + 2;
                    })
                    .attr('y', function(d) {
                        return d.y;
                    })
                    .append('xhtml:span')
                    .attr('class', 'icomoon icon-key')
                    .classed('hidden', function(d) {
                        return !d.entity.isKey;
                    });

                this.textElement = this.context.append('text').data([this]);
                this.textElement.text(function(d) {
                    return d.entity.name;
                })
                    .attr('x', function(d, i) {
                        var textBBox = d3.select(this).node().getBBox();
                        return thiz.tableWidth + (thiz.width - textBBox.width) / 2;
                    })
                    .attr('y', function(d, i) {
                        var textBBox = d3.select(this).node().getBBox();
                        return thiz.baseHeight / 2 + textBBox.height / 4;
                    })
                    .attr('class', 'column-text')
                    .on("click", function() {
                        thiz.setActive();
                    })
                    .on('dblclick', function(d) {
                        ModelManager.setSelectedColumn(d);
                        var table = thiz.context.data()[0];
                        ModelManager.setSelectedTable(table);
                        thiz.setActive();
                        $rootScope.$broadcast(CONSTANTS.APP.EVENT.COLUMN_INERACTED, { column: d });
                        d3.event.stopPropagation();
                    });
            },
            update: function (entity, columnIndex) {
                this.entity = entity;
                this.columnIndex = columnIndex;
                this.refresh();
                return this;
            },
            refresh: function () {
                this.remove();
                this.init();
                this.draw();
                this.decorate();
            },
            remove: function() {
                this.self.remove();
                this.textElement.remove();
            },
            setActive: function () {
                var thiz = this;
                var classed = thiz.self.attr('class').indexOf('active') === -1;
                if (classed) {
                    d3.selectAll('.column').classed('active', false);
                }
                thiz.self.classed('active', classed);
                d3.event.stopPropagation();
            }
        };


        return DBColumnModelDrawable;
    }

})();
