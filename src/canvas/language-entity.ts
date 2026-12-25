import { emit } from '../core/events';
import { CONSTANTS } from '../core/data/constants';
import { LANGUAGE } from '../core/data/language';
import { AbstractDrawableEntity } from './drawable-entity';
import { modelManager } from '../core/services/model-manager';
import * as _ from '../core/lib/collections';
import { isDefined } from '../core/lib/objects';

/**
     *

     * A sibling of AbstractDrawableEntity which will draw an entity of the conceptual model.
     * No-term entity will end up as a circle and so on.
     */

export class ConceptualModelDrawableEntity extends AbstractDrawableEntity {
    linkContext: any;
    width: any;
    height: any;

    constructor(context: any, linkContext: any, entity: any, opts: any) {
        super(context, entity, opts);
        this.linkContext = linkContext;

        this.init();

    }

    refresh() {
        this.self.selectAll('.eshp_empty').attr('visibility', 'hidden');
        this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.NOUN).attr('visibility', 'hidden');
        this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.VERB).attr('visibility', 'hidden');
        this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.ADJECTIVE).attr('visibility', 'hidden');
        this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.PROPER_NAME).attr('visibility', 'hidden');
        this.self.selectAll('.eshp_other').attr('visibility', 'hidden');
        var thiz = this.entity;
        this.width = 100;
        this.height = 100;
        if (!thiz.terms || thiz.terms.length === 0) {
            this.self.selectAll('.eshp_empty').attr('visibility', 'visible');
        } else if (this.entity.isNoun()) {
            this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.NOUN).attr('visibility', 'visible');
            this.height = 60;
        } else if (this.entity.isVerb()) {
            this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.VERB).attr('visibility', 'visible');
        } else if (this.entity.isAdjective()) {
            this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.ADJECTIVE).attr('visibility', 'visible');
        } else if (this.entity.isProperName()) {
            this.self.selectAll('.eshp_' + LANGUAGE.WORD_TYPE.PROPER_NAME).attr('visibility', 'visible');
        } else {
            throw 'Got term with no type!'
        }
        this.self.select('text').text(thiz.name).attr('x', 0).attr('y', 0).style('text-anchor', 'middle');
    }

    createShape(x: any, y: any, drag: any) {
        var newg = this.context.append('g');

        drag.on('start', (_event: any, d: any) => {
            this.onEntitySelected(d);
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

        newg.on('dblclick', (event: any) => {
            emit(CONSTANTS.APP.EVENT.ENTITY_INTERACTED, this.entity);
            event.stopPropagation();
        });

        var text = newg.append('text').text(this.entity.name).attr('font-family', 'sans-serif').attr('font-size', '20px');

        // The shape is chosen once the element is in place.
        setTimeout(() => this.refresh());

        return newg;
    }

    ifCollide() {
        return modelManager.ifEntityCollide(this);
    }

    isInside(external: any) {
        var x = external.x;
        var y = external.y;

        var width = external.width;
        var height = external.height;

        var thisX = this.self.datum().x;
        var thisY = this.self.datum().y;

        var thisWidth = this.width;
        var thisHeight = this.height;

        
        var collisionByX = (x >= thisX && x - width / 2 <= thisX + thisWidth / 2) || (x <= thisX && x + width / 2 >= thisX - thisWidth / 2);

        var collisionByY = (y >= thisY && y - height / 2 <= thisY + thisHeight / 2) || (y <= thisY && y + height / 2 >= thisY - thisHeight / 2);

        return collisionByX && collisionByY;

    }

    updateConnections() {
        _.forEach(this.connections, (connection: any) => {
            var object = connection.object;
            var subject = connection.subject;
            var link = connection.link;

            link.attr('x1', object.self.datum().x).attr('y1', object.self.datum().y);
            link.attr('x2', subject.self.datum().x).attr('y2', subject.self.datum().y);
        });
    }

    addConnection(entityWrapper: any) {
        var connection = _.find(this.connections, (connection: any) => {
            return connection.object === this && connection.subject === entityWrapper;
        });

        if (isDefined(connection)) {
            return;
        }

        var line = this.linkContext
            .append('line');

        line.attr('x1', this.self.datum().x)
            .attr('y1', this.self.datum().y)
            .attr('x2', entityWrapper.self.datum().x)
            .attr('y2', entityWrapper.self.datum().y)
            .classed('link-line active', true)
            .attr('stroke-width', 4);

        line.on('dblclick', (event: any) => {
            emit(CONSTANTS.APP.EVENT.CONNECTION_SELECTED, { object: this, subject: entityWrapper});
            event.stopPropagation();
        });

        var connection: any = {
            object: this,
            subject: entityWrapper,
            link: line
        };

        this.connections.push(connection);
        entityWrapper.addConnectionParent(this, line);
    }

    addConnectionParent(object: any, link: any) {
        var connection: any = {
            object: object,
            subject: this,
            link: link,
            isReverce: true
        };
        this.connections.push(connection);
    }



    markSelected(isCreatedManually: any) {
        if (isCreatedManually) {
            this.self.classed('selected', true);
            var indicatedEntity = modelManager.getIndicatedEntity();
            if (indicatedEntity) {
                indicatedEntity.self.classed('selected', false);
            }
            modelManager.setIndicatedEntity(this);
        }
    }


    onEntitySelected(d: any) {
        d.startX = d.x;
        d.startY = d.y;
        var indicatedEntity = modelManager.getIndicatedEntity();

        if(this === indicatedEntity) {
            return;
        }

        if (indicatedEntity) {
            indicatedEntity.self.classed('selected', false);
        }

        modelManager.setIndicatedEntity(this);
        this.self.classed('selected', true);
        emit(CONSTANTS.APP.EVENT.ENTITY_SELECTED, { object: this });
    }
}
