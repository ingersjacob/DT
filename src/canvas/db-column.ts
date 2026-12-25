import { hide } from '../core/lib/objects';
import { emit } from '../core/events';
import * as d3 from './d3';
import { CONSTANTS } from '../core/data/constants';
import { modelManager } from '../core/services/model-manager';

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
export class DBColumnModelDrawable {
    context: any;
    entity: any;
    tableWidth: any;
    baseWidth: any;
    baseHeight: any;
    width: any;
    height: any;
    border: any;
    columnIndex: any;
    x: any;
    y: any;
    inX: any;
    inY: any;
    outX: any;
    outY: any;
    self: any;
    textElement: any;
    decoration: any;

    constructor(context: any, entity: any, baseWidth: any, baseHeight: any, border: any, columnIndex: any, tableWidth: any) {
        this.context = context;
        this.entity = entity;
        this.tableWidth = tableWidth;
        this.baseWidth = baseWidth;
        this.baseHeight = baseHeight;
        this.width = 0;
        this.height = 0;
        this.border = border;
        this.columnIndex = columnIndex;
        this.x = 0;
        this.y = 0;
        this.inX = 0;
        this.inY = 0;
        this.outX = 0;
        this.outY = 0;
        this.self = undefined;
        hide(
            this,
            'context',
            'entity',
            'tableWidth',
            'baseWidth',
            'baseHeight',
            'width',
            'height',
            'border',
            'columnIndex',
            'x',
            'y',
            'inX',
            'inY',
            'outX',
            'outY',
            'self',
        );
        this.init();
        this.draw();
        this.decorate();
    }

    init() {
        const text = this.context.append('text').text(this.entity.name).attr('class', 'column-text');
        const textBox = text.node().getBBox();

        this.width = textBox.width + textBox.width * 0.2 > this.baseWidth ? textBox.width + textBox.width * 0.2 : this.baseWidth;
        this.height = this.baseHeight;

        this.x = this.tableWidth + (this.border / 2) * (this.columnIndex + 1);
        this.y = 0;

        const inOutX = this.x + this.width / 2;
        const inY = this.height / 2;
        const outY = this.height / 2;

        this.inX = inOutX;
        this.outX = inOutX;
        this.inY = inY;
        this.outY = outY;

        text.remove();
    }

    draw() {
        const table = this.context.data()[0];
        const hasConnection = table.findConnectionsForColumn(this.entity.name).length > 0;

        this.self = this.context.append('rect').data([this]);

        this.self
            .attr('x', (d: any) => {
                return d.x;
            })
            .attr('y', (d: any) => {
                return d.y;
            })
            .attr('width', this.width)
            .attr('height', this.height)
            .classed('excluded', this.entity.excluded)
            .classed('hasConnection', hasConnection)
            .classed('column', true)
            .on('click', (event: any) => {
                this.setActive(event);
            })
            .on('dblclick', (event: any, d: any) => {
                modelManager.setSelectedColumn(d);
                const table = this.context.data()[0];
                modelManager.setSelectedTable(table);
                this.setActive(event);
                emit(CONSTANTS.APP.EVENT.COLUMN_INERACTED, { column: d });
                event.stopPropagation();
            });
    }

    decorate() {
        const thiz = this;
        this.decoration = this.context.append('svg:foreignObject').data([this]);
        this.decoration
            .attr('width', 20)
            .attr('height', 20)
            .attr('x', (d: any) => {
                return d.x + 2;
            })
            .attr('y', (d: any) => {
                return d.y;
            })
            .append('xhtml:span')
            .attr('class', 'icomoon icon-key')
            .classed('hidden', (d: any) => {
                return !d.entity.isKey;
            });

        this.textElement = this.context.append('text').data([this]);
        this.textElement
            .text((d: any) => {
                return d.entity.name;
            })
            .attr('x', function (this: SVGTextElement) {
                const textBBox = this.getBBox();
                return thiz.tableWidth + (thiz.width - textBBox.width) / 2;
            })
            .attr('y', function (this: SVGTextElement) {
                const textBBox = this.getBBox();
                return thiz.baseHeight / 2 + textBBox.height / 4;
            })
            .attr('class', 'column-text')
            .on('click', (event: any) => {
                thiz.setActive(event);
            })
            .on('dblclick', (event: any, d: any) => {
                modelManager.setSelectedColumn(d);
                const table = thiz.context.data()[0];
                modelManager.setSelectedTable(table);
                thiz.setActive(event);
                emit(CONSTANTS.APP.EVENT.COLUMN_INERACTED, { column: d });
                event.stopPropagation();
            });
    }

    update(entity: any, columnIndex: any) {
        this.entity = entity;
        this.columnIndex = columnIndex;
        this.refresh();
        return this;
    }

    refresh() {
        this.remove();
        this.init();
        this.draw();
        this.decorate();
    }

    remove() {
        this.self.remove();
        this.decoration.remove();
        this.textElement.remove();
    }

    setActive(event: any) {
        const classed = this.self.attr('class').indexOf('active') === -1;

        if (classed) {
            d3.selectAll('.column').classed('active', false);
        }

        this.self.classed('active', classed);
        event.stopPropagation();
    }
}
