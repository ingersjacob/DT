import { emit } from '../core/events';
import * as d3 from './d3';
import { AbstractDrawableEntity } from './drawable-entity';
import { CONSTANTS } from '../core/data/constants';
import { modelManager } from '../core/services/model-manager';
import { DBColumnModelDrawable } from './db-column';
import { DBTableDrawableLink } from './db-link';
import * as _ from '../core/lib/collections';
import { equals, hide, isUndefined, isDefined } from '../core/lib/objects';

function restoreConnections(connections: any, isJoin: any) {
    const model = modelManager.getDBModel();
    const removeIndexes: any[] = [];
    _.forEach(connections, (link: any, index: any) => {
        try {
            const fromTable = _.find(model, (table: any) => {
                    return equals(table.entity.name, link.object.entity.name);
                }),
                toTable = _.find(model, (table: any) => {
                    return equals(table.entity.name, link.subject.entity.name);
                });

            if (isUndefined(fromTable) || isUndefined(toTable)) {
                throw 'Model is corrupted either to or from model not found!';
            }

            const conn = fromTable.addConnection(toTable, link.from.entity.name, link.to.entity.name, isJoin, !isJoin, link.type);
            conn.update();
        } catch (e) {
            removeIndexes.push(index);
        }
    });

    for (let i = 0; i < removeIndexes.length; i++) {
        connections.splice(removeIndexes[i], 1);
    }
}

function addEntityConnection(resource: any, conn: any) {
    const index = _.findIndex(resource, (res: any) => {
        return (
            res.from.entity.name == conn.from.entity.name &&
            res.object.entity.name === conn.object.entity.name &&
            res.to.entity.name === conn.to.entity.name &&
            res.subject.entity.name === conn.subject.entity.name
        );
    });
    if (index === -1) {
        resource.push(conn);
        return;
    }
    if (index > -1) {
        resource[index] = conn;
    }
}

/**
 *
 * A sibling of AbstractDrawableEntity which will draw an entity of the conceptual model.
 * No-term entity will end up as a circle and so on.
 */
export class DBTableModelDrawableEntity extends AbstractDrawableEntity {
    columns: any;
    totalWidth: any;
    totalHeight: any;
    baseWidth: any;
    baseHeight: any;

    constructor(context: any, entity: any, opts: any) {
        super(context, entity, opts);

        this.columns = [];
        this.totalWidth = 80;
        this.totalHeight = 40;
        this.baseWidth = 80;
        this.baseHeight = 40;
        hide(this, 'columns', 'totalWidth', 'totalHeight', 'baseWidth', 'baseHeight');
        this.init();
    }

    createShape(x: any, y: any, drag: any) {
        const newg = this.context.append('g');
        newg.attr('transform', 'translate(' + x + ',' + y + ')').call(drag);

        let text = newg.append('text').text(this.entity.name).attr('font-family', 'sans-serif').attr('font-size', '16px');
        let textBBox = text.node().getBBox();

        const initWidth = textBBox.width + 20 > this.baseWidth ? textBBox.width + 20 : this.baseWidth;
        this.totalWidth = initWidth;

        text.remove();

        newg.data([this]);

        drag.on('start', (_event: any, d: any) => {
            d.startX = d.x;
            d.startY = d.y;
        });

        this.drawColumns(newg, this.entity.columns, initWidth, this.baseHeight, 2);

        const self = this;
        newg.append('rect')
            .attr('x', 0)
            .attr('y', 0)
            .attr('width', initWidth)
            .attr('height', this.baseHeight)
            .classed('dbtable', true)
            .on('dblclick', function (this: SVGRectElement, event: any) {
                const currentSelected = modelManager.getSelectedTable();

                d3.select(this).classed('active', !d3.select(this).classed('active'));

                if (isDefined(currentSelected) && currentSelected !== null) {
                    currentSelected.self.selectAll('.dbtable').classed('active', false);
                }

                modelManager.setSelectedTable(self);

                emit(CONSTANTS.APP.EVENT.DB_TABLE_INTERACTED, self);
                event.stopPropagation();
            });

        text = newg.append('text').text(this.entity.name).attr('font-family', 'sans-serif').attr('font-size', '16px');
        textBBox = text.node().getBBox();
        text.attr('x', -textBBox.width / 2 + initWidth / 2);
        text.attr('y', this.baseHeight / 2 + textBBox.height / 4);

        // Keeps wheel and double-click over a table from zooming the whole canvas.
        const zoom = d3.zoom<SVGGElement, any>().scaleExtent([1, 10]);

        newg.call(zoom);

        return newg;
    }

    refresh() {
        const columns = _.map(this.columns, (c: any) => {
            return c.entity;
        });

        this.removeColumns(columns);
        this.drawColumns(this.self, this.entity.columns, this.baseWidth, this.baseHeight, 2, 0);
        restoreConnections(this.entity.joins, true);
        restoreConnections(this.entity.inclusions, false);

        _.forEach(this.connections, (conn: any) => {
            conn.update();
        });

        this.self.selectAll('.column').classed('hiddencolumn', (d: any) => {
            return d.entity.hidden;
        });

        this.self.selectAll('span').classed('hidden', (d: any) => {
            return !d.entity.isKey;
        });

        this.self.select('text').text(this.entity.name);
    }

    ifCollide() {
        return modelManager.ifTableCollide(this);
    }

    /*
     *   Will find if point is inside the area of table node. The area
     *   starts at the left upper corner of the table icon, the width
     *   is the total width, summ of the table icon's width plus widths of
     *   all the columns. The height is the height of the table icon.
     *   @x x coordinate of the point in question
     *   @y y coordinate of the point in question
     */

    isInside(x: any, y: any) {
        const thisX = this.self.datum().x;
        const thisY = this.self.datum().y;

        const collisionByX =
            (x >= thisX && x <= thisX + this.totalWidth) ||
            (x + this.totalWidth >= thisX && x + this.totalWidth <= thisX + this.totalWidth);

        const collisionByY =
            (y >= thisY && y <= thisY + this.totalHeight) ||
            (y + this.totalHeight >= thisY && y + this.totalHeight <= thisY + this.totalHeight);
        return collisionByX && collisionByY;
    }

    updateConnections() {
        _.forEach(this.connections, (connection: any) => {
            connection.update();
        });
    }

    findConnectionsForColumn(columnName: any) {
        return _.filter(this.connections, (connection: any) => {
            return (
                (connection.object === this || connection.subject === this) &&
                (connection.from.entity.name === columnName || connection.to.entity.name === columnName)
            );
        });
    }

    /*
     *   Will connect this DBTable object to the subject DBTable
     *   @subject to which object to connect. Instance of DBTableModelDrawableEntity.
     *   @from from which column do we connect in this object. Is a String that holds name of the column.
     *   @to to which column do we connect in the subject. Is a String that holds name of the column.
     *   @isJoin shows if this connection is a join, could be undefined which means that we do not know
     *   @isInclusion shows if this connection is an inclusion, could be undefined which means that we do not know
     */
    addConnection(subject: any, from: any, to: any, isJoin: any, isInclusion: any, type: any) {
        let connection = _.find(this.connections, (connection: any) => {
            return (
                connection.object === this &&
                connection.subject === subject &&
                connection.from.entity.name === from &&
                connection.to.entity.name === to
            );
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

        const fromData = _.find(this.columns, (data: any) => {
            return equals(data.entity.name, from);
        });

        if (isUndefined(fromData)) {
            throw 'FROM : Column ' + from + ' is not found in the table ' + this.entity.name;
        }

        const toData = _.find(subject.columns, (data: any) => {
            return equals(data.entity.name, to);
        });

        if (isUndefined(toData)) {
            throw 'TO : Column ' + from + ' is not found in the table ' + this.entity.name;
        }

        connection = new DBTableDrawableLink(this.self, this, subject, fromData, toData, isJoin, isInclusion, false, type);
        this.connections.push(connection);

        if (isJoin) {
            this.entity.joins = this.entity.joins || [];
            addEntityConnection(this.entity.joins, connection);
        }

        if (isInclusion) {
            this.entity.inclusions = this.entity.inclusions || [];
            addEntityConnection(this.entity.inclusions, connection);
        }

        subject.addConnectionParent(this, fromData, toData, isJoin, isInclusion, connection.link);
        return connection;
    }

    /**
     *       Will add a reverce connection to the parent object. The connection will be marked
     *       with flag isReverce set to true to easily recignize such duplicates from
     *       regular connections.
     */
    addConnectionParent(object: any, fromData: any, toData: any, isJoin: any, isInclusion: any, link: any, type?: any) {
        const connection = new DBTableDrawableLink(this.self, object, this, fromData, toData, isJoin, isInclusion, true, type);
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
    }

    /**
     *       Will remove connection between two coumns
     */
    removeConnection(subject: any, from?: any, to?: any) {
        let index = -1;

        const connection = _.find(this.connections, (connection: any, i: any) => {
            index = i;
            return (
                connection.object === this &&
                connection.subject === subject &&
                connection.from.entity.name === from &&
                connection.to.entity.name === to
            );
        });

        if (isUndefined(connection)) {
            throw (
                'No connection found between tables ' +
                this.entity.name +
                ' and ' +
                subject.entity.name +
                ' from ' +
                from +
                ' to ' +
                to
            );
        }

        connection.link.remove();
        _.pullAt(this.connections, index);
        subject.removeReverceConnection(this, from, to);
    }

    /**
     *       Remove reverce connection from object. Called when a connection is remove between objects
     *       to cleanup links from both sides.
     */
    removeReverceConnection(object: any, from?: any, to?: any) {
        let index = -1;

        const connection = _.find(this.connections, (connection: any, i: any) => {
            index = i;
            return (
                connection.subject === this &&
                connection.object === object &&
                connection.from.entity.name === from &&
                connection.to.entity.name === to
            );
        });

        if (isUndefined(connection)) {
            throw (
                'No connection found between tables ' +
                object.entity.name +
                ' and ' +
                this.entity.name +
                ' from ' +
                from +
                ' to ' +
                to
            );
        }

        _.pullAt(this.connections, index);
    }

    deactivate() {
        this.self.classed('active', false);

        _.forEach(this.connections, (connection: any) => {
            if (connection.isReverce) {
                connection.link.classed('active', false);
            }
        });
    }

    activate() {
        this.self.classed('active', true);

        _.forEach(this.connections, (connection: any) => {
            if (connection.isReverce) {
                connection.link.classed('active', true);
            }
        });
    }

    drawColumns(context: any, columns: any, baseWidth: any, baseHeight: any, border: any, startIndex?: any) {
        if (!columns || !columns.length) {
            return;
        }

        let columnIndex = startIndex || 0;

        _.forEach(columns, (column: any) => {
            const columnWrapper = new DBColumnModelDrawable(
                context,
                column,
                baseWidth,
                baseHeight,
                border,
                columnIndex,
                this.totalWidth,
            );
            this.totalWidth += columnWrapper.width;
            this.columns.push(columnWrapper);
            columnIndex++;
        });
    }

    removeColumns(columns: any) {
        if (!columns) return;
        const connections = this.connections;

        _.forEach(this.columns, (columnModel: any) => {
            const isRemoved = _.find(columns, (c: any) => {
                return c.name === columnModel.entity.name;
            });
            if (isRemoved) {
                const objectConnections = _.filter(connections, (conn: any) => {
                    return this.entity.name === conn.object.entity.name && conn.from.entity.name === columnModel.entity.name;
                });
                _.forEach(objectConnections, (conn: any) => {
                    this.removeConnection(conn.subject, conn.from.entity.name, conn.to.entity.name);
                });
                const subjectConnections = _.filter(connections, (conn: any) => {
                    return this.entity.name === conn.subject.entity.name && conn.to.entity.name === columnModel.entity.name;
                });
                _.forEach(subjectConnections, (conn: any) => {
                    conn.object.removeConnection(conn.subject, conn.from.entity.name, conn.to.entity.name);
                });
                columnModel.remove();
                this.totalWidth -= columnModel.width;
            }
        });

        _.forEach(columns, (column: any) => {
            _.remove(this.columns, (columnModel: any) => {
                return columnModel.entity.name === column.name;
            });
        });
    }

    remove() {
        const columns = _.map(this.columns, (c: any) => {
            return c.entity;
        });
        this.removeColumns(columns);
        AbstractDrawableEntity.prototype.remove.call(this);
    }
}
