/** Where tables go in the database diagram. Only sizes and connections matter here, nothing is drawn. */

export interface Size {
    width: number;
    height: number;
}
export interface Position {
    x: number;
    y: number;
}
export type Box = Position & Size;

/** Space between tables next to each other, and between rows. The connections run between the rows. */
export const COLUMN_GAP = 40;
export const ROW_GAP = 60;

const WIDTHS_TO_TRY = 40;

/** How much a diagram has to shrink to fit in the view. Never more than 1: it is not enlarged. */
export function fitScale(size: Size, view: Size): number {
    return Math.min(1, view.width / size.width, view.height / size.height);
}

/** The smallest box around all the given ones, or `undefined` when there are none. */
export function boundsOf(boxes: Box[]): Box | undefined {
    if (boxes.length === 0) {
        return undefined;
    }
    const x = Math.min(...boxes.map((box) => box.x));
    const y = Math.min(...boxes.map((box) => box.y));
    return {
        x,
        y,
        width: Math.max(...boxes.map((box) => box.x + box.width)) - x,
        height: Math.max(...boxes.map((box) => box.y + box.height)) - y,
    };
}

/** Whether the boxes are closer to each other than the gaps between tables. */
function areTooClose(a: Box, b: Box): boolean {
    return (
        a.x < b.x + b.width + COLUMN_GAP &&
        b.x < a.x + a.width + COLUMN_GAP &&
        a.y < b.y + b.height + ROW_GAP &&
        b.y < a.y + a.height + ROW_GAP
    );
}

/**
 * Places all tables in rows, starting at 0, 0, so that they can be shown as large as possible in the view.
 * Connected tables are put in rows close to each other, but not in the same row, where the line would cross other tables.
 * @param links pairs of indexes of connected tables
 */
export function layoutTables(sizes: Size[], links: [number, number][], view: Size): Position[] {
    if (sizes.length === 0) {
        return [];
    }
    const neighbours = sizes.map(() => new Set<number>());
    for (const [a, b] of links) {
        if (a !== b) {
            neighbours[a].add(b);
            neighbours[b].add(a);
        }
    }
    const order = orderByConnections(neighbours);

    const narrowest = Math.max(...sizes.map((size) => size.width));
    const widest = sizes.reduce((sum, size) => sum + size.width + COLUMN_GAP, 0);
    let best: Position[] = [];
    let bestScale = -Infinity;
    for (let i = 0; i <= WIDTHS_TO_TRY; i++) {
        const maxWidth = narrowest * (widest / narrowest) ** (i / WIDTHS_TO_TRY);
        const positions = placeInRows(sizes, neighbours, order, maxWidth);
        const scale = fitScale(boundsOf(positions.map((position, index) => ({ ...position, ...sizes[index] })))!, view);
        if (scale > bestScale) {
            [best, bestScale] = [positions, scale];
        }
    }
    return best;
}

/** Each next table is the one with the most connections to those before it, then the one with the most in total. */
function orderByConnections(neighbours: Set<number>[]): number[] {
    const order: number[] = [];
    const waiting = new Set(neighbours.keys());
    const connectedToPlaced = neighbours.map(() => 0);
    while (waiting.size > 0) {
        const [next] = [...waiting].sort(
            (a, b) => connectedToPlaced[b] - connectedToPlaced[a] || neighbours[b].size - neighbours[a].size || a - b,
        );
        waiting.delete(next);
        order.push(next);
        neighbours[next].forEach((other) => connectedToPlaced[other]++);
    }
    return order;
}

function placeInRows(sizes: Size[], neighbours: Set<number>[], order: number[], maxWidth: number): Position[] {
    const rows: { width: number; tables: number[] }[] = [];
    for (const table of order) {
        const { width } = sizes[table];
        const row = rows.find(
            (other) => other.width + COLUMN_GAP + width <= maxWidth && !other.tables.some((t) => neighbours[table].has(t)),
        );
        if (row) {
            row.width += COLUMN_GAP + width;
            row.tables.push(table);
        } else {
            rows.push({ width, tables: [table] });
        }
    }

    const positions: Position[] = [];
    let y = 0;
    for (const { tables } of rows) {
        let x = 0;
        for (const table of tables) {
            positions[table] = { x, y };
            x += sizes[table].width + COLUMN_GAP;
        }
        y += Math.max(...tables.map((table) => sizes[table].height)) + ROW_GAP;
    }
    return positions;
}

/** Finds the highest free place, and the leftmost one at that height, that does not make the diagram wider than the view. */
export function findFreePlace(size: Size, taken: Box[], view: Size): Position {
    const bounds = boundsOf(taken);
    if (!bounds) {
        return { x: 0, y: 0 };
    }
    const right = bounds.x + Math.max(bounds.width, view.width);
    const xs = [bounds.x, ...taken.map((box) => box.x + box.width + COLUMN_GAP)].sort((a, b) => a - b);
    const ys = taken.flatMap((box) => [box.y, box.y + box.height + ROW_GAP]).sort((a, b) => a - b);
    for (const y of ys) {
        for (const x of xs) {
            const isFree = !taken.some((box) => areTooClose({ x, y, ...size }, box));
            if (isFree && (x === bounds.x || x + size.width <= right)) {
                return { x, y };
            }
        }
    }
    return { x: bounds.x, y: bounds.y + bounds.height + ROW_GAP };
}

/**
 * Returns new positions for tables that are covered, for instance because the table to their left became wider.
 * Where possible they move to the right.
 * @param isFixed whether a table has to stay where it is
 */
export function separateTables(boxes: Box[], isFixed: (index: number) => boolean): Map<number, Position> {
    const moved = new Map<number, Position>();
    const overlaps = (a: Box, b: Box) =>
        a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
    const indexes = [...boxes.keys()];
    const placed = indexes.filter(isFixed).map((index) => boxes[index]);

    for (const index of indexes.filter((i) => !isFixed(i)).sort((a, b) => boxes[a].x - boxes[b].x)) {
        const box = { ...boxes[index] };
        // Every step goes past at least one table, so this ends.
        for (let other; (other = placed.find((p) => overlaps(box, p)));) {
            box.x = other.x + other.width + COLUMN_GAP;
        }
        if (box.x !== boxes[index].x) {
            moved.set(index, { x: box.x, y: box.y });
        }
        placed.push(box);
    }
    return moved;
}
