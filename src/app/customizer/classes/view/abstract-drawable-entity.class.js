(function() {
    'use strict';

    /**
     *  Generic class that represents an entity that can be drawn on d3 canvas.
     *  The class incapsulates rutine with connections and links, draging, clicking e.t.c.
     */

    angular.module('customizerApp')
        .factory('AbstractDrawableEntity', AbstractDrawableEntity);

    function AbstractDrawableEntity($rootScope, CONSTANTS, $log) {

        var AbstractDrawableEntity = function(context, entity, opts) {
            Object.defineProperties(this, {
                'context': {
                    enumerable: true,
                    writable: true,
                    value: context
                },
                'entity': {
                    enumerable: true,
                    writable: true,
                    value: entity
                },
                'lastCollisionWith': {
                    enumerable: true,
                    writable: true,
                    value: undefined
                },
                'opts': {
                    enumerable: true,
                    writable: true,
                    value: opts
                },
                'connections': {
                    enumerable: true,
                    writable: true,
                    value: []
                },
                'self': {
                    enumerable: true,
                    writable: true,
                    value: null
                }
            });
            this.init();
        };

        AbstractDrawableEntity.prototype = {
            getX: function(d) {
                return d.x;
            },
            getY: function(d) {
                return d.y;
            },
            onConnectionMoved: function(connection, dx, dy) {

                var thiz = this;
                thiz.self.selectAll('line').attr('x2', function(d, i) {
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

            removeAllConnections : function() {
                var thiz = this;
                _.forEach(this.connections, function(connection) {
                    connection.link.remove();
                    if(connection.subject.entity !== thiz.entity) {
                        var subject = connection.subject;
                        subject.removeReverceConnection(thiz);
                    } else {
                        var object = connection.object;
                        object.removeReverceConnection(thiz);
                    }

                });

                this.connections = [];

            },
            /**
             *       Will remove connection between two entities
             */
            removeConnection: function(subject) {
                var thiz = this;
                var index = -1;

                var connection = _.find(this.connections, function(connection, i) {
                    index = i;
                    return connection.object === thiz && connection.subject === subject;
                });

                if (angular.isUndefined(connection)) {
                    throw 'No connection found between entities ' + this.entity.name + ' and ' + subject.entity.name;
                }
                $log.debug('removing link ' + connection.link);

                connection.link.remove();
                _.pullAt(this.connections, index);

                subject.removeReverceConnection(this);
            },
            /**
             *       Remove reverce connection from object. Called when a connection is remove between objects 
             *       to cleanup links from both sides. 
             */
            removeReverceConnection: function(object) {
                var thiz = this;
                var index = -1;
                var connection = _.find(this.connections, function(connection, i) {
                    index = i;
                    return (connection.subject === thiz && connection.object === object) || (connection.object === thiz && connection.subject === object);
                });

                if (angular.isUndefined(connection)) {
                    throw 'No connection found between entities ' + object.entity.name + ' and ' + this.entity.name;

                    return;
                }

                _.pullAt(this.connections, index);

            },            
            deactivate: function() {
                $log.debug('deactivating entity : ' + this.entity.name);
                this.self.classed('active', false);
                this.self.classed('searched', false);
            },
            activate: function() {
                $log.debug('activating entity : ' + this.entity.name);
                this.self.classed('active', true);
                this.self.classed('searched', false);
            },
            searched: function() {
                $log.debug('searched entity : ' + this.entity.name);
                this.self.classed('searched', true);
            },
            init: function() {

                var thiz = this;
                var drag = d3.drag().subject(Object);
                
                this.x = this.opts.x || 100;
                this.y = this.opts.y || 100;
    
                drag.on('drag', function(d) {
                    if (!d3.event) {
                        return;
                    }
        
                    d.x = d3.event.x;
                    d.y = d3.event.y;
        
                    this.parentElement.appendChild(this);
        
        
                    d3.select(this).attr('transform', 'translate(' + d.x + ',' + d.y + ')');
                    thiz.updateConnections(d3.event.dx, d3.event.dy);
        
                    thiz.lastCollisionWith = thiz.ifCollide();
        
                    //console.log('Entity with name ' + thiz.entity.name + ' collided with ' + (thiz.lastCollisionWith ? thiz.lastCollisionWith.entity.name : null));
        
                });

                drag.on("end", function(d) {
                    if (d.startX === undefined || d.startY === undefined) {
                        return;
                    }

                    if (thiz.lastCollisionWith) {
                        d.x = d.startX;
                        d.y = d.startY;
                        d3.select(this).attr('transform', 'translate(' + d.startX + ',' + d.startY + ')');
                        thiz.updateConnections(d.startX - d.x, d.startY - d.y);
                        
                        d.startX = undefined;
                        d.startY = undefined;
                        var lastCollision = thiz.lastCollisionWith;
                        thiz.lastCollisionWith = undefined;
                        $rootScope.$broadcast(CONSTANTS.APP.EVENT.ENTITY_DRAGGED_AND_DROPPED, { object: thiz, subject: lastCollision });
                    }
                });
    
                this.self = this.createShape(this.x, this.y, drag);
                this.self.classed('entity active', true);
                this.markSelected && this.markSelected(this.opts.x);
            },
            remove: function() {
                this.self.remove();
            }
        };


        return AbstractDrawableEntity;
    }

})();