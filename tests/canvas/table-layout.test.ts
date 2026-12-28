import { describe, expect, it } from 'vitest';
import { boundsOf, findFreePlace, layoutTables, separateTables, type Box, type Size } from '../../src/canvas/table-layout';

const VIEW = { width: 1200, height: 700 };
const table = (width: number): Size => ({ width, height: 40 });
const overlap = (a: Box, b: Box) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
const countOverlaps = (boxes: Box[]) => boxes.flatMap((a, i) => boxes.slice(i + 1).filter((b) => overlap(a, b))).length;
const layout = (sizes: Size[], links: [number, number][] = [], view = VIEW): Box[] =>
    layoutTables(sizes, links, view).map((position, i) => ({ ...position, ...sizes[i] }));

describe('layoutTables', () => {
    it('places nothing when there are no tables', () => {
        expect(layout([])).toEqual([]);
    });

    it('places one table at the start', () => {
        expect(layout([table(300)])).toEqual([{ x: 0, y: 0, width: 300, height: 40 }]);
    });

    it('does not let tables overlap, also when there are many', () => {
        const sizes = Array.from({ length: 150 }, (_, i) => table(100 + ((i * 379) % 1900)));
        const links = sizes.map((_, i): [number, number] => [i, (i * 7) % sizes.length]);
        const boxes = layout(sizes, links);
        expect(boxes).toHaveLength(150);
        expect(countOverlaps(boxes)).toBe(0);
    });

    it('never puts connected tables in the same row', () => {
        const links: [number, number][] = [[0, 5], [5, 3], [1, 2]]; // prettier-ignore
        const boxes = layout(Array(12).fill(table(200)), links);
        links.forEach(([a, b]) => expect(boxes[a].y).not.toBe(boxes[b].y));
        expect(new Set(boxes.map((box) => box.y)).size).toBeLessThan(12); // others do share rows
    });

    it('puts connected tables in rows next to each other', () => {
        const boxes = layout(Array(6).fill(table(1000)), [[0, 5]]);
        expect(Math.abs(boxes[0].y - boxes[5].y)).toBe(100);
    });

    it('accepts a table connected to itself, and a view without size', () => {
        expect(countOverlaps(layout([table(100), table(100)], [[0, 0]], { width: 1, height: 1 }))).toBe(0);
    });
});

describe('findFreePlace', () => {
    it('starts at the start', () => {
        expect(findFreePlace(table(100), [], VIEW)).toEqual({ x: 0, y: 0 });
    });

    it('uses room next to a table, and otherwise goes below', () => {
        const taken = [{ x: 0, y: 0, ...table(500) }];
        expect(findFreePlace(table(300), taken, VIEW)).toEqual({ x: 540, y: 0 });
        expect(findFreePlace(table(900), taken, VIEW)).toEqual({ x: 0, y: 100 });
    });

    it('keeps away from tables that were dragged anywhere', () => {
        const taken: Box[] = [];
        for (let i = 0; i < 40; i++) {
            taken.push({ x: ((i * 531) % 900) - 300, y: (i * 137) % 1500, ...table(200) });
            const place = { ...findFreePlace(table(250), taken, VIEW), ...table(250) };
            expect(taken.some((box) => overlap(box, place))).toBe(false);
            expect(place.x).toBeGreaterThanOrEqual(boundsOf(taken)!.x);
        }
    });
});

describe('separateTables', () => {
    const boxes = [
        { x: 0, y: 0, ...table(500) },
        { x: 300, y: 0, ...table(200) },
        { x: 550, y: 0, ...table(200) },
        { x: 0, y: 100, ...table(900) },
    ];

    it('moves covered tables to the right, and the ones after them', () => {
        const moved = separateTables(boxes, () => false);
        expect([...moved]).toEqual([
            [1, { x: 540, y: 0 }],
            [2, { x: 780, y: 0 }],
        ]);
    });

    it('leaves fixed tables where they are', () => {
        const moved = separateTables(boxes, (index) => index === 1);
        expect(moved.has(1)).toBe(false);
        expect(countOverlaps(boxes.map((box, i) => ({ ...box, ...moved.get(i) })))).toBe(0);
    });

    it('moves nothing when nothing is covered', () => {
        expect(separateTables([boxes[0], boxes[3]], () => false).size).toBe(0);
    });
});
