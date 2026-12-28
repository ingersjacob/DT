import { emit } from '../core/events';
import { CONSTANTS } from '../core/data/constants';
import { LANGUAGE } from '../core/data/language';
import { AbstractDrawableEntity } from './drawable-entity';
import type { Box } from './table-layout';
import { modelManager } from '../core/services/model-manager';
import * as _ from '../core/lib/collections';
import { isDefined } from '../core/lib/objects';

const { NOUN, VERB, ADJECTIVE, PROPER_NAME } = LANGUAGE.WORD_TYPE;

/** The size of each shape, used to tell whether shapes overlap, and where the name goes in it. */
const SHAPES: Record<string, { width: number; height: number; textWidth: number; textY: number }> = {
    empty: { width: 88, height: 88, textWidth: 76, textY: 0 },
    [NOUN]: { width: 124, height: 64, textWidth: 106, textY: 0 },
    [VERB]: { width: 116, height: 72, textWidth: 100, textY: 0 },
    [ADJECTIVE]: { width: 124, height: 96, textWidth: 92, textY: 24 },
    [PROPER_NAME]: { width: 120, height: 64, textWidth: 98, textY: 0 },
};
const FONT_SIZE = 15;
const SMALLEST_FONT_SIZE = 9;
/** About the width of a letter, compared to the font size. The canvas can be hidden, so texts cannot be measured. */
const LETTER_WIDTH = 0.56;

/** Splits a long name in two at the separator that is nearest to the middle. */
function splitName(name: string, maxLetters: number): string[] {
    if (name.length <= maxLetters) {
        return [name];
    }
    const middle = name.length / 2;
    const [split] = [...name.matchAll(/[-_ .]/g)]
        .map((match) => match.index + 1)
        .filter((index) => index < name.length)
        .sort((a, b) => Math.abs(a - middle) - Math.abs(b - middle));
    return split === undefined ? [name] : [name.slice(0, split), name.slice(split)];
}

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
        const shape = this.findShape();
        if (shape === undefined) {
            throw 'Got term with no type!';
        }
        this.self.selectAll('.eshp').attr('visibility', 'hidden');
        this.self.selectAll('.eshp_' + shape).attr('visibility', 'visible');
        this.width = SHAPES[shape].width;
        this.height = SHAPES[shape].height;
        this.showName(SHAPES[shape]);
    }

    private findShape(): string | undefined {
        const { entity } = this;
        if (!entity.terms || entity.terms.length === 0) {
            return 'empty';
        }
        if (entity.isNoun()) {
            return NOUN;
        }
        if (entity.isVerb()) {
            return VERB;
        }
        if (entity.isAdjective()) {
            return ADJECTIVE;
        }
        return entity.isProperName() ? PROPER_NAME : undefined;
    }

    private showName({ textWidth, textY }: { textWidth: number; textY: number }) {
        const name = String(this.entity.name);
        const lines = splitName(name, Math.floor(textWidth / (FONT_SIZE * LETTER_WIDTH)));
        const longest = Math.max(...lines.map((line) => line.length));
        const fontSize = Math.max(SMALLEST_FONT_SIZE, Math.min(FONT_SIZE, textWidth / (longest * LETTER_WIDTH)));

        this.self
            .select('text')
            .style('font-size', fontSize + 'px')
            .selectAll('tspan')
            .attr('x', 0)
            .attr('y', (_data: unknown, index: number) => textY + (index - (lines.length - 1) / 2) * fontSize * 1.15)
            .attr('dy', '0.35em')
            .text((_data: unknown, index: number) => lines[index] ?? '');
    }

    createShape(x: any, y: any, drag: any) {
        const newg = this.context.append('g');

        drag.on('start', (_event: any, d: any) => {
            this.onEntitySelected(d);
        });

        newg.attr('transform', 'translate(' + x + ',' + y + ')').call(drag);

        newg.data([{ x: x, y: y }]);

        const addShape = (element: string, type: string) => newg.append('svg:' + element).attr('class', 'eshp eshp_' + type);
        addShape('circle', 'empty').attr('r', 44);
        addShape('ellipse', NOUN).attr('rx', 62).attr('ry', 32);
        addShape('polygon', VERB).attr('points', '-58,0 -34,-36 34,-36 58,0 34,36 -34,36');
        addShape('polygon', ADJECTIVE).attr('points', '-62,44 0,-52 62,44');
        addShape('path', PROPER_NAME).attr('d', 'M-60,-32L-60,32L28,32Q92,0,28,-32Z');

        newg.on('dblclick', (event: any) => {
            emit(CONSTANTS.APP.EVENT.ENTITY_INTERACTED, this.entity);
            event.stopPropagation();
        });

        const name = newg.append('text').attr('class', 'entity-name');
        name.append('tspan').text(this.entity.name);
        name.append('tspan'); // for the rest of a long name

        // The shape is chosen once the element is in place.
        setTimeout(() => this.refresh());

        return newg;
    }

    /** The area of the shape, in the coordinates of the diagram. */
    getBox(): Box {
        const { x, y } = this.self.datum();
        const { width, height } = SHAPES[this.findShape() ?? 'empty'];
        return { x: x - width / 2, y: y - height / 2, width, height };
    }

    ifCollide() {
        return modelManager.ifEntityCollide(this);
    }

    isInside(external: any) {
        const x = external.x;
        const y = external.y;

        const width = external.width;
        const height = external.height;

        const thisX = this.self.datum().x;
        const thisY = this.self.datum().y;

        const thisWidth = this.width;
        const thisHeight = this.height;

        const collisionByX =
            (x >= thisX && x - width / 2 <= thisX + thisWidth / 2) || (x <= thisX && x + width / 2 >= thisX - thisWidth / 2);

        const collisionByY =
            (y >= thisY && y - height / 2 <= thisY + thisHeight / 2) || (y <= thisY && y + height / 2 >= thisY - thisHeight / 2);

        return collisionByX && collisionByY;
    }

    updateConnections() {
        _.forEach(this.connections, (connection: any) => {
            const object = connection.object;
            const subject = connection.subject;
            const link = connection.link;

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

        const line = this.linkContext.append('line');

        line.attr('x1', this.self.datum().x)
            .attr('y1', this.self.datum().y)
            .attr('x2', entityWrapper.self.datum().x)
            .attr('y2', entityWrapper.self.datum().y)
            .classed('link-line active', true);

        line.on('dblclick', (event: any) => {
            emit(CONSTANTS.APP.EVENT.CONNECTION_SELECTED, { object: this, subject: entityWrapper });
            event.stopPropagation();
        });

        var connection: any = {
            object: this,
            subject: entityWrapper,
            link: line,
        };

        this.connections.push(connection);
        entityWrapper.addConnectionParent(this, line);
    }

    addConnectionParent(object: any, link: any) {
        const connection: any = {
            object: object,
            subject: this,
            link: link,
            isReverce: true,
        };
        this.connections.push(connection);
    }

    markSelected(isCreatedManually: any) {
        if (isCreatedManually) {
            this.self.classed('selected', true);
            const indicatedEntity = modelManager.getIndicatedEntity();
            if (indicatedEntity) {
                indicatedEntity.self.classed('selected', false);
            }
            modelManager.setIndicatedEntity(this);
        }
    }

    onEntitySelected(d: any) {
        d.startX = d.x;
        d.startY = d.y;
        const indicatedEntity = modelManager.getIndicatedEntity();

        if (this === indicatedEntity) {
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
