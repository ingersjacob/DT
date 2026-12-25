/**
 * Immutable 3.x, vendored on purpose: its Set iteration order decides the order of the relationship
 * list, and which entry is picked when a file is opened. Newer releases iterate in another order.
 */
export interface Set<T> {
    size: number;
    union(other: Set<T>): Set<T>;
    toJS(): T[];
}
export const Set: <T = any>(items?: T[]) => Set<T>;
