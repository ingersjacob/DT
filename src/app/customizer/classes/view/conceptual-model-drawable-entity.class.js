(function() {
    'use strict';

    /**
     *

     * A sibling of AbstractDrawableEntity which will draw an entity of the conceptual model.
     * No-term entity will end up as a circle and so on.
     */

    angular.module('customizerApp')
        .factory('ConceptualModelDrawableEntity', ConceptualModelDrawableEntity);

    function ConceptualModelDrawableEntity($rootScope, $timeout, $log, CONSTANTS, LANGUAGE, AbstractDrawableEntity, ModelManager) {

        var ConceptualModelDrawableEntity = function(context, linkContext, entity, opts) {
            Object.defineProperties(this, {
                'linkContext': {
                    enumerable: true,
                    writable: true,
                    value: linkContext
                }
            });

            AbstractDrawableEntity.apply(this, [context, entity, opts]);


        };

        ConceptualModelDrawableEntity.prototype = {};


        var methods = {
            refresh: function() {
                this.self.selectAll('.eshp_empty').attr('visibility', 'hidden');
                this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.NOUN).attr('visibility', 'hidden');
                this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.VERB).attr('visibility', 'hidden');
                this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.ADJECTIVE).attr('visibility', 'hidden');
                this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.PROPER_NAME).attr('visibility', 'hidden');
                this.self.selectAll('.eshp_other').attr('visibility', 'hidden');
                var thiz = this.entity;
                $log.debug('Entity ' + this.entity.name + ' has terms : ' + this.entity.terms);
                this.width = 100;
                this.height = 100;
                if (!thiz.terms || thiz.terms.length === 0) {
                    this.self.selectAll('.eshp_empty').attr('visibility', 'visible');
                } else if (this.entity.isNoun()) { //() {
                    this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.NOUN).attr('visibility', 'visible');
                    this.height = 60;
                } else if (this.entity.isVerb()) { //() {
                    this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.VERB).attr('visibility', 'visible');
                } else if (this.entity.isAdjective()) { //() {
                    this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.ADJECTIVE).attr('visibility', 'visible');
                } else if (this.entity.isProperName()) { //() {
                    this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.PROPER_NAME).attr('visibility', 'visible');
                } else {
                    throw 'Got term with no type!'
                }
                this.self.select('text').text(thiz.name).attr('x', 0).attr('y', 0).style('text-anchor', 'middle');
            },
            createShape: function(x, y, drag) {
                var shape = null;
                var thiz = this;

                var newg = this.context.append('g');
                drag.on('start', function (d) {
                    thiz.onEntitySelected(d);
                });
                newg.attr('transform', 'translate(' + x + ',' + y + ')')
                    .call(drag);
                newg.data([{ x: x, y: y }]);

                newg.append('svg:circle')
                    .attr('class', 'eshp eshp_empty')
                    .attr('cx', 0)
                    .attr('cy', 0)
                    .attr('r', 50)
                    .attr('stroke-width', 2)
                    .attr('stroke', 'black');
                newg.append('svg:ellipse')
                    .attr('class', 'eshp eshp_' + LANGUAGE.WORD_TYPE.NOUN)
                    .attr('cx', 0)
                    .attr('cy', 0)
                    .attr('rx', 50)
                    .attr('ry', 30)
                    .attr('stroke-width', 2)
                    .attr('stroke', 'black');
                newg.append('svg:polygon')
                    .attr('class', 'eshp eshp_' + LANGUAGE.WORD_TYPE.VERB)
                    .attr('points', '-50,0 -25,-50 25,-50 50,0 25,50 -25,50')
                    .attr('stroke-width', 2)
                    .attr('stroke', 'black');
                newg.append('svg:polygon')
                    .attr('class', 'eshp eshp_' + LANGUAGE.WORD_TYPE.ADJECTIVE)
                    .attr('points', '-50,50 0,-50 50,50')
                    .attr('stroke-width', 2)
                    .attr('stroke', 'black');
                newg.append('svg:path')
                    .attr('class', 'eshp eshp_' + LANGUAGE.WORD_TYPE.PROPER_NAME)
                    .attr('d', 'M-50,-50L-50,50L25,50Q75,0,25,-50L-50,-50')
                    .attr('stroke-width', 2)
                    .attr('stroke', 'black');
                newg.append('svg:rect')
                    .attr('class', 'eshp eshp_other')
                    .attr('x', -50)
                    .attr('y', -50)
                    .attr('width', 100)
                    .attr('height', 100)
                    .attr('stroke-width', 2)
                    .attr('stroke', 'black');

                newg.on('dblclick', function(d) {
                    $rootScope.$broadcast(CONSTANTS.APP.EVENT.ENTITY_INTERACTED, thiz.entity);
                    d3.event.stopPropagation();
                });

                this.inX = x;
                this.inY = y;

                var text = newg.append('text').text(this.entity.name).attr('font-family', 'sans-serif').attr('font-size', '20px');
                var self = this.self;

                //FF bug NS_ERROR_FAILURE in firefox while use getBBox()
                $timeout(function () {
                    var textBBox = text.node().getBBox();
                    var shapeBBox = newg.node().getBBox();

                    text.attr('x', -(textBBox.width / 2));
                    text.attr('y', textBBox.height / 4);

                    newg.classed('lang_entity');
                    self = newg;
                    thiz.refresh(); //set lements shape
                });

                return newg;
            },
            ifCollide: function() {
                return ModelManager.ifEntityCollide(this);
            },
            isInside: function(external) {
                var x = external.x;
                var y = external.y;
                
                var width = external.width;
                var height = external.height;
                

                var thisX = this.self.datum().x;
                var thisY = this.self.datum().y;
    
                var thisWidth = this.width;
                var thisHeight = this.height;
                
                // console.log('x = ' + x + ' and y = ' + y + ', vs thisX =  ' + thisX + ', thisY = ' + thisY
                //     + ', width = ' + width + ', height = ' + height + ', thisWidth = ' + thisWidth + ', thisHeight = ' + thisWidth);

                var collisionByX = (x >= thisX && x - width / 2 <= thisX + thisWidth / 2) || (x <= thisX && x + width / 2 >= thisX - thisWidth / 2);

                var collisionByY = (y >= thisY && y - height / 2 <= thisY + thisHeight / 2) || (y <= thisY && y + height / 2 >= thisY - thisHeight / 2);

                return collisionByX && collisionByY;

            },

            updateConnections: function(dx, dy) {

                var thiz = this;

                _.forEach(this.connections, function(connection) {
                    var object = connection.object;
                    var subject = connection.subject;
                    var link = connection.link;

                    var x2 = parseInt(link.attr('x2')) + dx * ((-1 * (object === thiz)) || 1);
                    var y2 = parseInt(link.attr('y2')) + dy * ((-1 * (object === thiz)) || 1);

                    link.attr('x1', object.self.datum().x).attr('y1', object.self.datum().y);
                    link.attr('x2', subject.self.datum().x).attr('y2', subject.self.datum().y);
                });
            },
            addConnection: function(entityWrapper, isParent) {
                var thiz = this;

                var connection = _.find(this.connections, function(connection) {
                    return connection.object === thiz && connection.subject === entityWrapper;
                });

                if (angular.isDefined(connection)) {
                    return;
                }

                var line = this.linkContext
                    .append('line');


                line.attr('x1', thiz.self.datum().x)
                    .attr('y1', thiz.self.datum().y)
                    .attr('x2', entityWrapper.self.datum().x)
                    .attr('y2', entityWrapper.self.datum().y)
                    .classed('link-line active', true)
                    .attr('stroke-width', 4);

                line.on('dblclick', function(d) {
                    $rootScope.$broadcast(CONSTANTS.APP.EVENT.CONNECTION_SELECTED, { object: thiz, subject: entityWrapper});
                    d3.event.stopPropagation();
                });


                var connection = {
                    object: this,
                    subject: entityWrapper,
                    link: line
                };

                this.connections.push(connection);
                entityWrapper.addConnectionParent(this, line);

            },
            addConnectionParent: function(object, link) {
                var connection = {
                    object: object,
                    subject: this,
                    link: link,
                    isReverce: true
                };
                this.connections.push(connection);
            },
            deactivate: function() {

                $log.info('deactivating model entity : ' + this.entity.name);
                this.self.classed('active', false);
                this.self.classed('searched', false);

            },
            activate: function() {
                $log.debug('activating entity : ' + this.entity.name);
                this.self.classed('active', true);
                this.self.classed('searched', false);
            },
            markSelected: function(isCreatedManually) {
                if (isCreatedManually) {
                    this.self.classed('selected', true);
                    var indicatedEntity = ModelManager.getIndicatedEntity();
                    if (indicatedEntity) {
                        indicatedEntity.self.classed('selected', false);
                    }
                    ModelManager.setIndicatedEntity(this);
                }
            },
            drawLinks: function() {
                var me = this.self;
                var thiz = this;

                var dx = me.node().getBBox().x;
                var dy = me.node().getBBox().y;
                var data = [];

                _.forEach(this.connections, function(connection) {
                    var xx = (connection.inX - thiz.inX);
                    var yy = (connection.inY - thiz.inY);
                    data.push({ x: xx, y: yy, to: connection });
                });

                var line = me.selectAll('line')
                    .data(data)
                    .enter()
                    .append('line')
                    .attr('x1', 0)
                    .attr('y1', 0)
                    .attr('x2', function(d) {
                        return d.x;
                    })
                    .attr('y2', function(d) {
                        return d.y;
                    })
                    .style('stroke', 'rgb(6, 120, 155)');
            },
            onEntitySelected: function (d) {
                d.startX = d.x;
                d.startY = d.y;

                var thiz = this;

                var indicatedEntity = ModelManager.getIndicatedEntity();

                if(thiz === indicatedEntity) {
                    return;
                }
                
                if (indicatedEntity) {
                    indicatedEntity.self.classed('selected', false);
                }

                ModelManager.setIndicatedEntity(thiz);
                thiz.self.classed('selected', true);
                $rootScope.$broadcast(CONSTANTS.APP.EVENT.ENTITY_SELECTED, { object: thiz });
            }

        };

        angular.extend(ConceptualModelDrawableEntity.prototype, AbstractDrawableEntity.prototype, methods);
        return ConceptualModelDrawableEntity;
    }

})();