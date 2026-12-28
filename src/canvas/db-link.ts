import { hide } from '../core/lib/objects';
import { emit } from '../core/events';
import { CONSTANTS } from '../core/data/constants';

const MIN_BEND = 36;
const MAX_BEND = 160;

interface Sides {
    left: number;
    right: number;
}

/** Returns the x of both ends, and for each end whether the curve leaves to the left (-1) or to the right (1). */
function chooseSides(start: Sides, end: Sides): [number, number, number, number] {
    if (end.left >= start.right) {
        return [start.right, end.left, 1, -1];
    }
    if (end.right <= start.left) {
        return [start.left, end.right, -1, 1];
    }
    // One is above the other: go around on the side where they are most in line.
    return Math.abs(end.left - start.left) < Math.abs(end.right - start.right)
        ? [start.left, end.left, -1, -1]
        : [start.right, end.right, 1, 1];
}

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
     *          easier. A group with the curve, its ends and a wide invisible curve that is easy to click.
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
    isJoin: any;
    isInclusion: any;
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
        this.isJoin = isJoin;
        this.isInclusion = isInclusion;
        this.isReverce = isReverce;
        this.type = type;
        // Tables keep their links, and tables are copied and compared. The drawing details must stay out of that.
        hide(this, 'context', 'object', 'subject', 'from', 'to', 'link', 'isJoin', 'isInclusion', 'isReverce', 'type');
        this.draw();
    }

    /** Draws the curve again, from the line of one column to that of the other. It moves along with the object. */
    update() {
        if (!this.link) {
            return;
        }
        const own = this.object.getBox();
        const other = this.subject.getBox();
        const start = { left: 0, right: own.width, y: this.from.y + this.from.height / 2 };
        const otherX = other.x - own.x;
        const end = { left: otherX, right: otherX + other.width, y: other.y - own.y + this.to.y + this.to.height / 2 };

        const [x1, x2, out1, out2] = chooseSides(start, end);
        const bend = Math.min(MAX_BEND, Math.max(MIN_BEND, Math.abs(x2 - x1) / 2));
        const curve = `M${x1} ${start.y}C${x1 + out1 * bend} ${start.y} ${x2 + out2 * bend} ${end.y} ${x2} ${end.y}`;

        this.link.selectAll('path').attr('d', curve);
        this.link.select('.link-start').attr('cx', x1).attr('cy', start.y);
        this.link.select('.link-end').attr('cx', x2).attr('cy', end.y);
    }

    draw() {
        if (this.isReverce) {
            //nothing should be added if this is a reverce link
            return;
        }

        const link = this.context.append('g').data([this]);
        link.classed('link-line active', true);
        link.append('path').attr('class', 'link-area');
        link.append('path').attr('class', 'link-curve');
        link.append('circle').attr('class', 'link-start').attr('r', 3.5);
        link.append('circle').attr('class', 'link-end').attr('r', 3.5);

        link.on('dblclick', () => {
            emit(CONSTANTS.APP.EVENT.ENTITY_DRAGGED_AND_DROPPED, this);
        });

        this.link = link;
        this.update();
    }
}
