import { describe, expect, it } from 'vitest';
import * as _ from '../../src/core/lib/collections';
import { formatDate, formatTime, vsprintf } from '../../src/core/lib/format';
import { copy, equals, hide } from '../../src/core/lib/objects';

// These helpers keep the behaviour of lodash 3 and AngularJS, which the ported code depends on.

describe('collections', () => {
    const states = [
        { STATE: 'a', id: 1 },
        { STATE: 'b', id: 2 },
    ];

    it('finds by property and value, as lodash 3 did', () => {
        expect(_.find(states, 'STATE', 'b')).toBe(states[1]);
        expect(_.find(states, 'STATE', 'c')).toBeUndefined();
        expect(_.find(states, (state: any) => state.id === 1)).toBe(states[0]);
        expect(_.find(undefined, () => true)).toBeUndefined();
    });

    it('stops forEach when the callback returns false', () => {
        const seen: number[] = [];
        _.forEach([1, 2, 3], (value: number) => {
            seen.push(value);
            return value !== 2;
        });
        expect(seen).toEqual([1, 2]);
    });

    it('accepts missing lists', () => {
        expect(_.map(undefined, String)).toEqual([]);
        expect(_.filter(null, Boolean)).toEqual([]);
        expect(_.keys(undefined)).toEqual([]);
        expect(() => _.forEach(undefined, () => {})).not.toThrow();
    });

    it('removes from the list itself and returns what was removed', () => {
        const list = [1, 2, 3, 4];
        expect(_.remove(list, (value: number) => value % 2 === 0)).toEqual([2, 4]);
        expect(list).toEqual([1, 3]);
    });

    it('groups by property', () => {
        expect(_.groupBy(states, 'STATE')).toEqual({ a: [states[0]], b: [states[1]] });
    });
});

describe('copy and equals', () => {
    it('copies deeply and keeps the prototype and circular references', () => {
        class Node {
            child: any = { value: 1 };
            self: any = this;
        }
        const node = new Node();
        const result = copy(node);
        expect(result).toBeInstanceOf(Node);
        expect(result.child).not.toBe(node.child);
        expect(result.child).toEqual({ value: 1 });
        expect(result.self).toBe(result);
    });

    it('compares deeply, ignoring functions, as angular.equals did', () => {
        expect(equals({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })).toBe(true);
        expect(equals({ a: 1, run() {} }, { a: 1 })).toBe(true);
        expect(equals({ a: 1 }, { a: '1' })).toBe(false);
        expect(equals(NaN, NaN)).toBe(true);
    });

    it('leaves hidden fields out', () => {
        const target = { shown: 1, hidden: 2 };
        hide(target, 'hidden');
        expect(target.hidden).toBe(2);
        expect(Object.keys(target)).toEqual(['shown']);
    });
});

describe('format', () => {
    it('fills in templates', () => {
        expect(vsprintf('%s %s something', ['who', 'sings'])).toBe('who sings something');
        expect(vsprintf('100%% %s', ['sure'])).toBe('100% sure');
    });

    it('formats dates and times the way the files store them', () => {
        const date = new Date(2026, 0, 2, 3, 4);
        expect(formatDate(date)).toBe('2026-01-02');
        expect(formatTime(date)).toBe('03.04');
    });
});
