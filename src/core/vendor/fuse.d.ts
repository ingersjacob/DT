/** Fuse 2.x, vendored on purpose: newer releases score and rank results differently. */
export default class Fuse<T> {
    constructor(list: T[], options?: { keys?: string[]; threshold?: number });
    search(pattern: string): T[];
}
