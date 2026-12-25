import { emit } from '../core/events';
import * as d3 from './d3';
import { CONSTANTS } from '../core/data/constants';
import * as _ from '../core/lib/collections';
import { isUndefined } from '../core/lib/objects';

/**
 *  Generic class that represents an entity that can be drawn on d3 canvas.
 *  The class incapsulates rutine with connections and links, draging, clicking e.t.c.
 */
export abstract class AbstractDrawableEntity {
    context: any;
    entity: any;
    lastCollisionWith: any;
    opts: any;
    connections: any;
    self: any;
    x: any;
    y: any;

    constructor(context: any, entity: any, opts: any) {
        this.context = context;
        this.entity = entity;
        this.lastCollisionWith = undefined;
        this.opts = opts;
        this.connections = [];
        this.self = null;
    }

    removeAllConnections() {
        _.forEach(this.connections, (connection: any) => {
            connection.link.remove();
            if (connection.subject.entity !== this.entity) {
                const subject = connection.subject;
                subject.removeReverceConnection(this);
            } else {
                const object = connection.object;
                object.removeReverceConnection(this);
            }
        });

        this.connections = [];
    }

    /**
     *       Will remove connection between two entities
     */
    removeConnection(subject: any, ..._columns: any[]) {
        let index = -1;

        const connection = _.find(this.connections, (connection: any, i: any) => {
            index = i;
            return connection.object === this && connection.subject === subject;
        });

        if (isUndefined(connection)) {
            throw 'No connection found between entities ' + this.entity.name + ' and ' + subject.entity.name;
        }

        connection.link.remove();
        _.pullAt(this.connections, index);
        subject.removeReverceConnection(this);
    }

    /**
     *       Remove reverce connection from object. Called when a connection is remove between objects
     *       to cleanup links from both sides.
     */
    removeReverceConnection(object: any, ..._columns: any[]) {
        let index = -1;

        const connection = _.find(this.connections, (connection: any, i: any) => {
            index = i;
            return (
                (connection.subject === this && connection.object === object) ||
                (connection.object === this && connection.subject === object)
            );
        });

        if (isUndefined(connection)) {
            throw 'No connection found between entities ' + object.entity.name + ' and ' + this.entity.name;
        }

        _.pullAt(this.connections, index);
    }

    deactivate() {
        this.self.classed('active', false);
        this.self.classed('searched', false);
    }

    activate() {
        this.self.classed('active', true);
        this.self.classed('searched', false);
    }

    searched() {
        this.self.classed('searched', true);
    }

    /** Draws the shape and returns its group element. */
    abstract createShape(x: number, y: number, drag: any): any;
    abstract updateConnections(dx?: number, dy?: number): void;
    abstract ifCollide(): any;

    markSelected(_isCreatedManually: any) {}

    /** Subclasses call this at the end of their constructor, once their own fields are set. */
    init() {
        const thiz = this;
        const drag = d3.drag<SVGGElement, any>().subject((_event, d) => d);

        this.x = this.opts.x || 100;
        this.y = this.opts.y || 100;

        drag.on('drag', function (event: any, d: any) {
            d.x = event.x;
            d.y = event.y;

            this.parentElement!.appendChild(this);

            d3.select(this).attr('transform', 'translate(' + d.x + ',' + d.y + ')');
            thiz.updateConnections(event.dx, event.dy);

            thiz.lastCollisionWith = thiz.ifCollide();
        });

        drag.on('end', function (_event: any, d: any) {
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
                const lastCollision = thiz.lastCollisionWith;
                thiz.lastCollisionWith = undefined;
                emit(CONSTANTS.APP.EVENT.ENTITY_DRAGGED_AND_DROPPED, { object: thiz, subject: lastCollision });
            }
        });

        this.self = this.createShape(this.x, this.y, drag);
        this.self.classed('entity active', true);
        this.markSelected(this.opts.x);
    }

    remove() {
        this.self.remove();
    }
}
