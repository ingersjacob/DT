/**
 * Object helpers that keep the exact semantics the application logic was written against
 * (originally AngularJS 1.4). In particular `equals` ignores functions and `$`-prefixed keys,
 * and both `equals` and `copy` only see enumerable properties.
 */

export const isUndefined = (value: unknown): value is undefined => typeof value === 'undefined';
export const isDefined = <T>(value: T | undefined): value is T => typeof value !== 'undefined';
export const isObject = (value: unknown): value is Record<string, any> => value !== null && typeof value === 'object';
export const isArray = (value: unknown): value is any[] => Array.isArray(value);

/** Makes properties non-enumerable so that copying, comparing and serialising skip them. */
export function hide(target: object, ...names: string[]): void {
    for (const name of names) {
        Object.defineProperty(target, name, { enumerable: false });
    }
}

export function equals(a: any, b: any): boolean {
    if (a === b) return true;
    if (a === null || b === null) return false;
    if (Number.isNaN(a) && Number.isNaN(b)) return true;
    if (typeof a !== 'object' || typeof b !== 'object') return false;

    if (isArray(a)) {
        return isArray(b) && a.length === b.length && a.every((item, i) => equals(item, b[i]));
    }
    if (a instanceof Date) return b instanceof Date && equals(a.getTime(), b.getTime());
    if (a instanceof RegExp) return b instanceof RegExp && a.toString() === b.toString();
    if (isArray(b) || b instanceof Date || b instanceof RegExp) return false;

    const seen = new Set<string>();
    for (const key in a) {
        if (key.startsWith('$') || typeof a[key] === 'function') continue;
        if (!equals(a[key], b[key])) return false;
        seen.add(key);
    }
    for (const key in b) {
        if (!seen.has(key) && !key.startsWith('$') && isDefined(b[key]) && typeof b[key] !== 'function') return false;
    }
    return true;
}

/** Deep copy that keeps prototypes and handles circular references. */
export function copy<T>(source: T): T {
    const copies = new Map<object, unknown>();

    const copyValue = (value: any): any => {
        if (!isObject(value)) return value;
        if (copies.has(value)) return copies.get(value);
        if (value instanceof Date) return new Date(value.getTime());
        if (value instanceof RegExp) return new RegExp(value.source, value.flags);

        const result: any = isArray(value) ? [] : Object.create(Object.getPrototypeOf(value));
        copies.set(value, result);
        for (const key of Object.keys(value)) {
            result[key] = copyValue(value[key]);
        }
        return result;
    };

    return copyValue(source);
}
