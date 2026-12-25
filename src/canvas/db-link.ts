import { hide } from '../core/lib/objects';
import { emit } from '../core/events';
import { CONSTANTS } from '../core/data/constants';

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

export class DBTableDrawableLink {
    context: any;
    object: any;
    subject: any;
    from: any;
    to: any;
    link: any;
    x1: any;
    y1: any;
    isJoin: any;
    isInclusion: any;
    x2: any;
    y2: any;
    isReverce: any;
    type: any;

    constructor(
        context: any,
        object: any,
        subject: any,
        from: any,
        to: any,
        isJoin: any,
        isInclusion: any,
        isReverce: any,
        type: any,
    ) {
        this.context = context;
        this.object = object;
        this.subject = subject;
        this.from = from;
        this.to = to;
        this.link = undefined;
        this.x1 = 0;
        this.y1 = 0;
        this.isJoin = isJoin;
        this.isInclusion = isInclusion;
        this.x2 = 0;
        this.y2 = 0;
        this.isReverce = isReverce;
        this.type = type;
        // Tables keep their links, and tables are copied and compared. The drawing details must stay out of that.
        hide(
            this,
            'context',
            'object',
            'subject',
            'from',
            'to',
            'link',
            'x1',
            'y1',
            'x2',
            'y2',
            'isJoin',
            'isInclusion',
            'isReverce',
            'type',
        );
        this.init();
        this.draw();
    }

    /**
     *   Updates coordinates of the end of the link-line. The start point do not need to be updated
     *   as it will be moved with the context.
     */
    update() {
        const x1 = this.from.outX;
        const y1 = this.subject.y > this.object.y ? 2 * this.from.outY : 0;
        const x2 = this.to.inX + this.subject.x - this.object.x;
        const yAlpha = this.subject.y > this.object.y ? 0 : 2 * this.to.inY;
        const y2 = yAlpha + this.subject.y - this.object.y;
        this.link.attr('x1', x1).attr('y1', y1);
        this.link.attr('x2', x2).attr('y2', y2);
    }

    init() {
        this.x1 = this.from.outX;
        this.y1 = this.subject.y > this.object.y ? 2 * this.from.outY : 0;
        const y2Alpha = this.subject.y > this.object.y ? 0 : 2 * this.to.inY;
        this.x2 = this.to.inX + this.subject.x - this.object.x;
        this.y2 = y2Alpha + this.subject.y - this.object.y;
    }

    draw() {
        if (this.isReverce) {
            //nothing should be added if this is a reverce link
            return;
        }

        const line = this.context.append('line').data([this]);

        line.attr('x1', (d: any) => {
            return d.x1;
        })
            .attr('y1', (d: any) => {
                return d.y1;
            })
            .attr('x2', (d: any) => {
                return d.x2;
            })
            .attr('y2', (d: any) => {
                return d.y2;
            })
            .attr('stroke-width', 4)
            .classed('link-line active', true);

        line.on('dblclick', () => {
            emit(CONSTANTS.APP.EVENT.ENTITY_DRAGGED_AND_DROPPED, this);
        });

        //$log.debug('Adding link from (' + this.x1 + ', ' + this.y1 + '), to (' + this.x2 + ', ' + this.y2 + ')');

        this.link = line;
    }
}
