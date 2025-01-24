(function() {
    'use strict';

    /**
     *  Class that incapsulates a link (or a connection) between two data tables. Some fields are immutable and 
     *          some could be changed.  
     *  @context - d3 context to draw the link on. Immutable object.
     *  @object - object that connection starts from. Is a DBTableModelDrawableEntity instance. Immutable object.
     *  @subject - object that connection leads to. Is a DBTableModelDrawableEntity instance. Immutable object.
     *  @from - the column which connection starts from. Is a DBColumnModelDrawable instance. Immutable object.
     *  @to - the column which connection leads to Immutable object. Is a DBColumnModelDrawable instance. Immutable object.
     *  @isJoin - a boolean which shows if the connection is a join. Mutable object.
     *  @isInclusion - a boolean which shows if the connection is an inclusion. Mutable object.
     *  @link - d3 object of line that represents conncetion on the canvas. Used to make graphic manipulation
     *          easier. The class incapsulates selection of the link for instance which will use the link object. Immutable object.
     *  @x1 - x coordinate of the start point of the connection.
     *  @y1 - y coordinate of the start point of the connection.
     *  @x2 - x coordinate of the end point of the connection.
     *  @y2 - y coordinate of the end point of the connection.
     *  @isReverce - shows if this connection is a back link from a child to parent. This link used to update links coordinates
     *               if child is moving around.
     *  @type - must be eather LANGUAGE.DEPENDENCY.SUBSET or LANGUAGE.DEPENDENCY.SUPERSET .

     *  
     */

    angular.module('customizerApp')
        .factory('DBTableDrawableLink', DBTableDrawableLink);

    function DBTableDrawableLink($rootScope, CONSTANTS, $log) {

        var DBTableDrawableLink = function(context, object, subject, from, to, isJoin, isInclusion, isReverce, type ) {
            Object.defineProperties(this, {
                'context': {
                    enumerable: false,
                    writable: false,
                    value: context
                },
                'object': {
                    enumerable: false,
                    writable: false,
                    value: object
                },
                'subject': {
                    enumerable: false,
                    writable: false,
                    value: subject
                },
                'from': {
                    enumerable: false,
                    writable: false,
                    value: from
                },
                'to': {
                    enumerable: false,
                    writable: false,
                    value: to
                },
                'link': {
                    enumerable: false,
                    writable: true,
                    value: undefined
                },
                'x1': {
                    enumerable: false,
                    writable: true,
                    value: 0
                },
                'y1': {
                    enumerable: false,
                    writable: true,
                    value: 0
                },
                'isJoin': {
                    enumerable: false,
                    writable: true,
                    value: isJoin
                },
                'isInclusion': {
                    enumerable: false,
                    writable: true,
                    value: isInclusion
                },
                'x2': {
                    enumerable: false,
                    writable: true,
                    value: 0
                },
                'y2': {
                    enumerable: false,
                    writable: true,
                    value: 0
                },
                'isReverce': {
                    enumerable: false,
                    writable: true,
                    value: isReverce
                },
                'type': {
                    enumerable: false,
                    writable: true,
                    value: type
                }
            });
            this.init();
            this.draw();
        };

        DBTableDrawableLink.prototype = {
            x: function(d) {
                return d.x;
            },
            y: function(d) {
                return d.y;
            },
            /**
            *   Updates coordinates of the end of the link-line. The start point do not need to be updated 
            *   as it will be moved with the context.
            */
            update: function(dx, dy) {
                var x1 = this.from.outX;
                var y1 = this.subject.y > this.object.y ? 2 * this.from.outY : 0;
                var x2 = this.to.inX + this.subject.x - this.object.x;
                var yAlpha = this.subject.y > this.object.y ? 0 : 2 * this.to.inY;
                var y2 =  yAlpha + this.subject.y - this.object.y;
                this.link.attr('x1', x1).attr('y1', y1);
                this.link.attr('x2', x2).attr('y2', y2);
            },
            init: function() {
                this.x1 = this.from.outX;
                this.y1 = this.subject.y > this.object.y ? 2 * this.from.outY : 0;
                var y2Alpha = this.subject.y > this.object.y ? 0 : 2 * this.to.inY;
                this.x2 = this.to.inX + this.subject.x - this.object.x;
                this.y2 = y2Alpha + this.subject.y - this.object.y;
            },
            draw: function() {
                if (this.isReverce) {
                    //nothing should be added if this is a reverce link
                    return;
                }
                var thiz = this;
                var line = this.context
                    .append('line').data([this]);

                line.attr("x1", function(d) {
                        return d.x1;
                    })
                    .attr("y1", function(d) {
                        return d.y1;
                    })
                    .attr("x2", function(d) {
                        return d.x2;
                    })
                    .attr("y2", function(d) {
                        return d.y2;
                    }).attr("stroke-width", 4)
                    .classed('link-line active', true);

                line.on("dblclick", function(d) {
                    $rootScope.$broadcast(CONSTANTS.APP.EVENT.ENTITY_DRAGGED_AND_DROPPED, thiz);
                });

                //$log.debug('Adding link from (' + this.x1 + ', ' + this.y1 + '), to (' + this.x2 + ', ' + this.y2 + ')');

                this.link = line;
            }
        }

        return DBTableDrawableLink;
    }

})();
