import { describe, expect, it } from 'vitest';
import {
    boundsOf,
    findFreePlace,
    fitScale,
    layoutTables,
    ROW_GAP,
    separateTables,
    type Box,
    type Size,
} from '../../src/canvas/table-layout';

const VIEW = { width: 1200, height: 700 };
const table = (columns: number, width = 200): Size => ({ width, height: 46 + 28 * columns });
const overlap = (a: Box, b: Box) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
const countOverlaps = (boxes: Box[]) => boxes.flatMap((a, i) => boxes.slice(i + 1).filter((b) => overlap(a, b))).length;
const layout = (sizes: Size[], links: [number, number][] = [], view = VIEW): Box[] =>
    layoutTables(sizes, links, view).map((position, i) => ({ ...sizes[i], ...position }));
/** Which column each table is in, counted from the left. */
const columnsOf = (boxes: Box[]) => {
    const xs = [...new Set(boxes.map((box) => box.x))].sort((a, b) => a - b);
    return boxes.map((box) => xs.indexOf(box.x));
};

describe('layoutTables', () => {
    it('places nothing when there are no tables', () => {
        expect(layout([])).toEqual([]);
    });

    it('places one table at the start', () => {
        expect(layout([table(3)])).toEqual([{ x: 0, y: 0, ...table(3) }]);
    });

    it('does not let tables overlap, also when there are many and some are very tall', () => {
        const sizes = Array.from({ length: 150 }, (_, i) => table(i % 50 === 0 ? 200 : (i * 7) % 30, 170 + ((i * 37) % 200)));
        const links = sizes.map((_, i): [number, number] => [i, (i * 7) % sizes.length]);
        const boxes = layout(sizes, links);
        expect(boxes).toHaveLength(150);
        expect(countOverlaps(boxes)).toBe(0);
    });

    it('puts connected tables in columns next to each other, with the one in the middle between the others', () => {
        const columns = columnsOf(layout([table(4), table(4), table(3), table(3)], [[0, 1], [1, 2], [2, 3]])); // prettier-ignore
        for (const i of [0, 1, 2]) {
            expect(Math.abs(columns[i] - columns[i + 1])).toBe(1);
        }
    });

    it('does not lead a connection past other tables when there is room for another column', () => {
        // the tables of NMUSIC02
        const sizes = [8, 14, 10, 12, 10, 3, 3, 15, 5, 5, 14, 5].map((columns) => table(columns, 215));
        const links: [number, number][] = [[2, 0], [3, 8], [4, 5], [4, 6], [4, 9]]; // prettier-ignore
        const columns = columnsOf(layout(sizes, links, { width: 1120, height: 514 }));
        links.forEach(([a, b]) => expect(Math.abs(columns[a] - columns[b])).toBe(1));
    });

    it('never puts connected tables in the same column', () => {
        const links: [number, number][] = [[0, 5], [5, 3], [1, 2]]; // prettier-ignore
        const columns = columnsOf(layout(Array(20).fill(table(8)), links));
        links.forEach(([a, b]) => expect(columns[a]).not.toBe(columns[b]));
        expect(new Set(columns).size).toBeLessThan(20); // others do share columns
    });

    it('uses the shape of the view, and ignores where the tables were', () => {
        const sizes = Array.from({ length: 12 }, (_, i) => ({ ...table(3 + i), x: i * 1000, y: 0 }));
        const wide = boundsOf(layout(sizes, [], { width: 2000, height: 500 }))!;
        const high = boundsOf(layout(sizes, [], { width: 700, height: 1500 }))!;
        expect(wide.width).toBeGreaterThan(wide.height * 2);
        expect(high.height).toBeGreaterThan(high.width);
        expect(fitScale(boundsOf(layout(sizes))!, VIEW)).toBeGreaterThan(0.5);
    });

    it('accepts a table connected to itself, and a view without size', () => {
        expect(countOverlaps(layout([table(1), table(1)], [[0, 0]], { width: 1, height: 1 }))).toBe(0);
    });
});

describe('findFreePlace', () => {
    it('starts at the start', () => {
        expect(findFreePlace(table(1), [], VIEW)).toEqual({ x: 0, y: 0 });
    });

    it('uses room next to a table, and otherwise goes below', () => {
        const taken = [{ x: 0, y: 0, ...table(1, 500) }];
        expect(findFreePlace(table(1, 300), taken, VIEW)).toEqual({ x: 600, y: 0 });
        expect(findFreePlace(table(1, 900), taken, VIEW)).toEqual({ x: 0, y: table(1).height + ROW_GAP });
    });

    it('keeps away from tables that were dragged anywhere', () => {
        const taken: Box[] = [];
        for (let i = 0; i < 40; i++) {
            taken.push({ x: ((i * 531) % 900) - 300, y: (i * 137) % 1500, ...table(2) });
            const place = { ...findFreePlace(table(3), taken, VIEW), ...table(3) };
            expect(taken.some((box) => overlap(box, place))).toBe(false);
            expect(place.x).toBeGreaterThanOrEqual(boundsOf(taken)!.x);
        }
    });
});

describe('separateTables', () => {
    const box = (x: number, y: number, height: number): Box => ({ x, y, width: 200, height });
    const boxes = [box(0, 0, 500), box(0, 300, 200), box(0, 550, 200), box(300, 0, 900)];

    it('moves covered tables down, and the ones after them', () => {
        const moved = separateTables(boxes, () => false);
        expect([...moved]).toEqual([
            [1, { x: 0, y: 536 }],
            [2, { x: 0, y: 772 }],
        ]);
    });

    it('leaves fixed tables where they are', () => {
        const moved = separateTables(boxes, (index) => index === 1);
        expect(moved.has(1)).toBe(false);
        expect(countOverlaps(boxes.map((other, i) => ({ ...other, ...moved.get(i) })))).toBe(0);
    });

    it('moves nothing when nothing is covered', () => {
        expect(separateTables([boxes[0], boxes[3]], () => false).size).toBe(0);
    });
});
