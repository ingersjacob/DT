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

/** Space between tables next to each other, where the connections run, and between tables below each other. */
export const COLUMN_GAP = 100;
export const ROW_GAP = 36;

const HEIGHTS_TO_TRY = 40;
/** How much smaller the tables may become to avoid that a connection has to pass a column of other tables. */
const DETOUR_COST = 0.1;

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
 * Places all tables in columns, starting at 0, 0, so that they can be shown as large as possible in the view.
 * Connected tables are put in columns close to each other, but not in the same one, where the line would go around other tables.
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

    const lowest = Math.max(...sizes.map((size) => size.height));
    const highest = sizes.reduce((sum, size) => sum + size.height + ROW_GAP, 0);
    let best: Position[] = [];
    let bestScore = -Infinity;
    for (let i = 0; i <= HEIGHTS_TO_TRY; i++) {
        const maxHeight = lowest * (highest / lowest) ** (i / HEIGHTS_TO_TRY);
        for (const avoidDetours of [false, true]) {
            const { positions, detours } = placeInColumns(sizes, neighbours, order, maxHeight, avoidDetours);
            const scale = fitScale(boundsOf(positions.map((position, index) => ({ ...sizes[index], ...position })))!, view);
            const score = scale / (1 + DETOUR_COST * detours);
            if (score > bestScore) {
                [best, bestScore] = [positions, score];
            }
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

function placeInColumns(
    sizes: Size[],
    neighbours: Set<number>[],
    order: number[],
    maxHeight: number,
    avoidDetours: boolean,
): { positions: Position[]; detours: number } {
    interface Column {
        height: number;
        tables: number[];
    }
    const columns: Column[] = [];
    const columnOf = new Map<number, Column>();

    for (const table of order) {
        const { height } = sizes[table];
        const connected = [...neighbours[table]].flatMap((other) => columnOf.get(other) ?? []);
        /** How far the table would be from those it is connected to, in the column at the given index. */
        const distance = (index: number) => connected.reduce((sum, other) => sum + Math.abs(columns.indexOf(other) - index), 0);

        const [nearest] = columns
            .map((column, index) => ({ column, distance: distance(index) }))
            .filter(({ column }) => column.height + ROW_GAP + height <= maxHeight && !connected.includes(column))
            .sort((a, b) => a.distance - b.distance);
        let column = nearest?.column;
        const distanceInNewColumn = Math.min(distance(-1), distance(columns.length));
        if (column && !(avoidDetours && nearest.distance > distanceInNewColumn)) {
            column.height += ROW_GAP + height;
            column.tables.push(table);
        } else {
            column = { height, tables: [table] };
            if (distance(-1) < distance(columns.length)) {
                columns.unshift(column);
            } else {
                columns.push(column);
            }
        }
        columnOf.set(table, column);
    }

    const positions: Position[] = [];
    const place = ({ tables }: Column) => {
        let y = 0;
        for (const table of tables) {
            positions[table] = { x: 0, y };
            y += sizes[table].height + ROW_GAP;
        }
    };
    columns.forEach(place);

    // Connected tables at about the same height give fewer lines that cross. Tables without connections go last.
    const middleOfNeighbours = (table: number) => {
        const middles = [...neighbours[table]].map((other) => positions[other].y + sizes[other].height / 2);
        return middles.length > 0 ? middles.reduce((sum, middle) => sum + middle, 0) / middles.length : Infinity;
    };
    for (const column of [...columns, ...columns.toReversed()]) {
        const wanted = new Map(column.tables.map((table) => [table, middleOfNeighbours(table)]));
        column.tables.sort((a, b) => (wanted.get(a) === wanted.get(b) ? 0 : wanted.get(a)! - wanted.get(b)!));
        place(column);
    }

    let x = 0;
    for (const { tables } of columns) {
        tables.forEach((table) => (positions[table].x = x));
        x += Math.max(...tables.map((table) => sizes[table].width)) + COLUMN_GAP;
    }
    // Each connection is counted from both ends.
    const indexOf = (table: number) => columns.indexOf(columnOf.get(table)!);
    const detours = neighbours
        .flatMap((others, table) => [...others].map((other) => Math.abs(indexOf(table) - indexOf(other)) - 1))
        .reduce((sum, passed) => sum + passed / 2, 0);
    return { positions, detours };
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
 * Returns new positions for tables that are covered, for instance because the table above them got more columns.
 * They move down.
 * @param isFixed whether a table has to stay where it is
 */
export function separateTables(boxes: Box[], isFixed: (index: number) => boolean): Map<number, Position> {
    const moved = new Map<number, Position>();
    const overlaps = (a: Box, b: Box) =>
        a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
    const indexes = [...boxes.keys()];
    const placed = indexes.filter(isFixed).map((index) => boxes[index]);

    for (const index of indexes.filter((i) => !isFixed(i)).sort((a, b) => boxes[a].y - boxes[b].y)) {
        const box = { ...boxes[index] };
        // Every step goes past at least one table, so this ends.
        for (let other; (other = placed.find((p) => overlaps(box, p)));) {
            box.y = other.y + other.height + ROW_GAP;
        }
        if (box.y !== boxes[index].y) {
            moved.set(index, { x: box.x, y: box.y });
        }
        placed.push(box);
    }
    return moved;
}
