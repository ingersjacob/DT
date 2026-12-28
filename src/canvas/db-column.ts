import { hide } from '../core/lib/objects';
import { emit } from '../core/events';
import * as d3 from './d3';
import { CONSTANTS } from '../core/data/constants';
import { modelManager } from '../core/services/model-manager';

export const HEADER_HEIGHT = 40;
export const ROW_HEIGHT = 28;
const NAME_X = 34;
const PADDING = 14;
const NAME_TYPE_GAP = 24;

/** The type as people write it, for instance `varchar(80)`. */
function describeType({ type, length }: any): string {
    const name = String(type ?? '')
        .trim()
        .toLowerCase();
    const size = String(length ?? '').replace(/[()]/g, '');
    return size && /char|decimal/.test(name) ? `${name}(${size})` : name;
}

/**
 *  One line of a table: a key icon, the name of the column and its type.
 *  @context - The group of the table.
 *  @entity - The column.
 *  @columnIndex - index of the column in the table, starts with 0.
 *  @x, y - upper-left corner of the line, in the coordinates of the table.
 *  @width - the width of the table. Each line is as wide.
 *  @self - d3 object of the area of the line.
 */
export class DBColumnModelDrawable {
    context: any;
    entity: any;
    width: any;
    height: any;
    columnIndex: any;
    x: any;
    y: any;
    self: any;
    textElement: any;
    typeElement: any;
    decoration: any;

    constructor(context: any, entity: any, columnIndex: any) {
        this.context = context;
        this.entity = entity;
        this.width = 0;
        this.height = ROW_HEIGHT;
        this.columnIndex = columnIndex;
        this.x = 0;
        this.y = HEADER_HEIGHT + columnIndex * ROW_HEIGHT;
        this.self = undefined;
        this.textElement = undefined;
        this.typeElement = undefined;
        this.decoration = undefined;
        // Tables are copied and compared. The drawing details must stay out of that.
        hide(
            this,
            'context',
            'entity',
            'width',
            'height',
            'columnIndex',
            'x',
            'y',
            'self',
            'textElement',
            'typeElement',
            'decoration',
        );
        this.draw();
        this.decorate();
    }

    /** The width the table needs to show this line. */
    getNeededWidth(): number {
        const measure = (text: any) => text.node().getBBox().width;
        return NAME_X + measure(this.textElement) + NAME_TYPE_GAP + measure(this.typeElement) + PADDING;
    }

    /** Called when the width of the table is known. */
    setWidth(width: number) {
        this.width = width;
        this.self.attr('width', width);
        this.typeElement.attr('x', width - PADDING);
    }

    draw() {
        const table = this.context.data()[0];
        const hasConnection = table.findConnectionsForColumn(this.entity.name).length > 0;

        this.self = this.context.append('rect').data([this]);

        this.self
            .attr('x', this.x)
            .attr('y', this.y)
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
        const middle = this.y + this.height / 2;
        this.decoration = this.context.append('svg:foreignObject').data([this]);
        this.decoration
            .attr('width', 18)
            .attr('height', 18)
            .attr('x', 10)
            .attr('y', middle - 9)
            .append('xhtml:span')
            .attr('class', 'icomoon icon-key')
            .classed('hidden', (d: any) => {
                return !d.entity.isKey;
            });

        const addText = (text: string, className: string) =>
            this.context.append('text').data([this]).text(text).attr('y', middle).attr('dy', '0.35em').attr('class', className);
        this.textElement = addText(this.entity.name, 'column-text').attr('x', NAME_X);
        this.typeElement = addText(describeType(this.entity), 'column-type').attr('x', this.width - PADDING);
    }

    update(entity: any, columnIndex: any) {
        this.entity = entity;
        this.columnIndex = columnIndex;
        this.y = HEADER_HEIGHT + columnIndex * ROW_HEIGHT;
        this.refresh();
        return this;
    }

    refresh() {
        this.remove();
        this.draw();
        this.decorate();
    }

    remove() {
        this.self.remove();
        this.decoration.remove();
        this.textElement.remove();
        this.typeElement.remove();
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
