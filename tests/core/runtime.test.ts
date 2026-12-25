import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { emit, on } from '../../src/core/events';
import { getVersion, rootWatches, run, subscribe, Watches } from '../../src/core/runtime';

const consoleError = vi.spyOn(console, 'error');
beforeEach(() => void consoleError.mockReset().mockImplementation(() => {}));
afterEach(() => void consoleError.mockReset());

describe('Watches', () => {
    it('calls the listener at the start and after each change', () => {
        const watches = new Watches();
        const listener = vi.fn();
        let value = 'a';
        watches.watch(() => value, listener);
        watches.settle();
        watches.settle();
        value = 'b';
        watches.settle();
        expect(listener.mock.calls).toEqual([
            ['a', 'a'],
            ['b', 'a'],
        ]);
    });

    it('repeats until changes made by listeners have settled', () => {
        const watches = new Watches();
        let first = 0;
        let second = 0;
        watches.watch(
            () => second,
            () => {},
        );
        watches.watch(
            () => first,
            (value) => (second = value * 2),
        );
        first = 2;
        watches.settle();
        expect(second).toBe(4);
    });

    it('gives up on listeners that never settle', () => {
        const watches = new Watches();
        let value = 0;
        watches.watch(
            () => value,
            () => value++,
        );
        watches.settle();
        expect(consoleError).toHaveBeenCalledOnce();
    });

    it('notices changes inside an object only when asked to', () => {
        const watches = new Watches();
        const object = { value: 1 };
        const shallow = vi.fn();
        const deep = vi.fn();
        watches.watch(() => object, shallow);
        watches.watch(() => object, deep, true);
        watches.settle();
        object.value = 2;
        watches.settle();
        expect(shallow).toHaveBeenCalledTimes(1);
        expect(deep).toHaveBeenCalledTimes(2);
    });

    it('stops a removed child', () => {
        const watches = new Watches();
        const child = watches.child();
        const listener = vi.fn();
        child.watch(() => 1, listener);
        watches.remove(child);
        watches.settle();
        expect(listener).not.toHaveBeenCalled();
    });
});

describe('run', () => {
    it('settles and redraws once, after the outermost action', () => {
        const redraw = vi.fn();
        const listener = vi.fn();
        let value = 0;
        const stopWatch = rootWatches.watch(() => value, listener);
        const stopRedraw = subscribe(redraw);
        const version = getVersion();
        run(() => {
            run(() => (value = 1));
            expect(listener).not.toHaveBeenCalled();
            value = 2;
        });
        expect(listener.mock.calls).toEqual([[2, 2]]);
        expect(redraw).toHaveBeenCalledOnce();
        expect(getVersion()).toBe(version + 1);
        stopWatch();
        stopRedraw();
    });

    it('logs a failing action', () => {
        expect(() =>
            run(() => {
                throw new Error('failed');
            }),
        ).not.toThrow();
        expect(consoleError).toHaveBeenCalledOnce();
    });
});

describe('events', () => {
    it('calls handlers at once and in order, even when one fails', () => {
        const seen: string[] = [];
        const stops = [
            on('test', (value) => seen.push(`first ${value}`)),
            on('test', () => {
                throw new Error('failed');
            }),
            on('test', (value) => seen.push(`last ${value}`)),
        ];
        emit('test', 'x');
        expect(seen).toEqual(['first x', 'last x']);
        expect(consoleError).toHaveBeenCalledOnce();

        stops.forEach((stop) => stop());
        emit('test', 'y');
        expect(seen).toHaveLength(2);
    });
});
