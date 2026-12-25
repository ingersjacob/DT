/**
 * Collection helpers with the exact semantics the application logic was written against
 * (originally lodash 3): they accept null/undefined collections, read the length once before
 * iterating, `forEach` stops when the callback returns `false`, and `find`/`filter` accept the
 * `('property', value)` and `({ property: value })` shorthands.
 */

type Collection = any;
type Callback = (value: any, key: any, collection: any) => any;

const isArrayLike = (c: any): boolean =>
    c !== null && c !== undefined && typeof c !== 'function' && Number.isInteger(c.length) && c.length >= 0;

const matcher = (predicate: any, value?: unknown): Callback => {
    if (typeof predicate === 'function') return predicate;
    if (typeof predicate === 'string') {
        return value === undefined ? (item) => item?.[predicate] : (item) => item != null && isEqual(item[predicate], value);
    }
    return (item) => item != null && Object.keys(predicate).every((key) => isEqual(item[key], predicate[key]));
};

export function forEach(collection: Collection, callback: Callback): any {
    if (collection === null || collection === undefined) return collection;
    if (isArrayLike(collection)) {
        const length = collection.length;
        for (let i = 0; i < length; i++) {
            if (callback(collection[i], i, collection) === false) break;
        }
        return collection;
    }
    for (const key of Object.keys(collection)) {
        if (callback(collection[key], key, collection) === false) break;
    }
    return collection;
}

export function forEachRight(list: any[] | null | undefined, callback: Callback): void {
    if (!list) return;
    for (let i = list.length - 1; i >= 0; i--) {
        if (callback(list[i], i, list) === false) break;
    }
}

export function forIn(object: any, callback: Callback): void {
    for (const key in object) {
        if (callback(object[key], key, object) === false) break;
    }
}

export function find(collection: Collection, predicate: any, value?: unknown): any {
    const test = matcher(predicate, value);
    let found: any;
    forEach(collection, (item, key, all) => {
        if (test(item, key, all)) {
            found = item;
            return false;
        }
        return true;
    });
    return found;
}

export function findIndex(list: any[] | null | undefined, predicate: Callback): number {
    const length = list ? list.length : 0;
    for (let i = 0; i < length; i++) {
        if (predicate(list![i], i, list)) return i;
    }
    return -1;
}

export function filter(collection: Collection, predicate: any): any[] {
    const test = matcher(predicate);
    const result: any[] = [];
    forEach(collection, (item, key, all) => {
        if (test(item, key, all)) result.push(item);
    });
    return result;
}

export function map(collection: Collection, callback: Callback): any[] {
    const result: any[] = [];
    forEach(collection, (item, key, all) => {
        result.push(callback(item, key, all));
    });
    return result;
}

export const pluck = (collection: Collection, property: string): any[] => map(collection, (item) => item?.[property]);

/** Removes matching elements in place and returns them. */
export function remove(list: any[] | null | undefined, predicate: Callback): any[] {
    if (!list) return [];
    const indexes: number[] = [];
    const removed: any[] = [];
    const length = list.length;
    for (let i = 0; i < length; i++) {
        const item = list[i];
        if (predicate(item, i, list)) {
            removed.push(item);
            indexes.push(i);
        }
    }
    for (let i = indexes.length - 1; i >= 0; i--) list.splice(indexes[i], 1);
    return removed;
}

export function pull(list: any[], value: unknown): any[] {
    remove(list, (item) => Object.is(item, value));
    return list;
}

export function pullAt(list: any[], index: number): void {
    if (index >= 0 && index < list.length) list.splice(index, 1);
}

export function uniq(list: any[] | null | undefined, property?: string): any[] {
    if (!list) return [];
    const seen = new Set<unknown>();
    return list.filter((item) => {
        const key = property === undefined ? item : item?.[property];
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
}

/** Unique values of all array arguments; arguments that are not arrays are ignored. */
export const union = (...lists: any[]): any[] => uniq(lists.filter(Array.isArray).flat(1));
export const difference = (list: any[], excluded: any[]): any[] =>
    (list || []).filter((item) => !(excluded || []).includes(item));
export const intersection = (a: any[], b: any[]): any[] => uniq(a).filter((item) => b.includes(item));

export const keys = (object: any): string[] => (object === null || object === undefined ? [] : Object.keys(object));
export const values = (object: any): any[] => keys(object).map((key) => object[key]);
export const pairs = (object: any): any[][] => keys(object).map((key) => [key, object[key]]);

export function groupBy(collection: Collection, property: string): Record<string, any[]> {
    const groups: Record<string, any[]> = {};
    forEach(collection, (item) => {
        const key = String(item[property]);
        if (Object.hasOwn(groups, key)) groups[key].push(item);
        else groups[key] = [item];
    });
    return groups;
}

export function omit(object: any, names: string[]): any {
    return Object.fromEntries(Object.entries(object).filter(([key]) => !names.includes(key)));
}

/** Folds an object into a new accumulator of the same kind. */
export function transform(object: any, callback: (result: any, value: any, key: any, object: any) => any): any {
    const result: any = Array.isArray(object) ? [] : {};
    forEach(object, (value, key) => callback(result, value, key, object));
    return result;
}

export function isEqual(a: any, b: any): boolean {
    if (Object.is(a, b) || a === b) return true;
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const keysA = Object.keys(a);
    return keysA.length === Object.keys(b).length && keysA.every((key) => Object.hasOwn(b, key) && isEqual(a[key], b[key]));
}
