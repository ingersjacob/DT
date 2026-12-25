import { copy, equals } from './lib/objects';

/**
 * The update cycle shared by the dialogs, the canvas and the UI.
 *
 * Every user action goes through `run`. When the outermost action ends, all watches are settled and
 * the subscribers (the UI) are told to redraw. Watch listeners therefore never run in the middle of an action.
 */

interface Watch {
    get: () => unknown;
    listener: (value: any, previous: any) => void;
    deep: boolean;
    last: unknown;
    started: boolean;
}

const MAX_PASSES = 10;

/** A group of watches that lives as long as the dialog (or tab) that owns it. */
export class Watches {
    private watches: Watch[] = [];
    private children = new Set<Watches>();

    /** Calls `listener` once at the start with both arguments equal, then after each change. Returns a stop function. */
    watch<T>(get: () => T, listener: (value: T, previous: T) => void, deep = false): () => void {
        const watch: Watch = { get, listener, deep, last: undefined, started: false };
        this.watches.push(watch);
        return () => {
            this.watches = this.watches.filter((other) => other !== watch);
        };
    }

    child(): Watches {
        const child = new Watches();
        this.children.add(child);
        return child;
    }

    remove(child: Watches): void {
        this.children.delete(child);
    }

    settle(): void {
        for (let pass = 0; pass < MAX_PASSES; pass++) {
            if (!this.check()) {
                return;
            }
        }
        console.error(`Watches did not settle after ${MAX_PASSES} passes`);
    }

    private check(): boolean {
        let changed = false;
        for (const watch of [...this.watches]) {
            if (!this.watches.includes(watch)) {
                continue;
            }
            const value = watch.get();
            if (watch.started && (watch.deep ? equals(value, watch.last) : Object.is(value, watch.last))) {
                continue;
            }
            const previous = watch.started ? watch.last : value;
            watch.started = true;
            watch.last = watch.deep ? copy(value) : value;
            changed = true;
            guard(() => watch.listener(value, previous));
        }
        for (const child of [...this.children]) {
            if (this.children.has(child) && child.check()) {
                changed = true;
            }
        }
        return changed;
    }
}

export const rootWatches = new Watches();

const subscribers = new Set<() => void>();
let version = 0;
let depth = 0;

export const subscribe = (subscriber: () => void): (() => void) => {
    subscribers.add(subscriber);
    return () => subscribers.delete(subscriber);
};

/** Changes after every action, so the UI knows when to redraw. */
export const getVersion = (): number => version;

/** Runs `action`; a failure is logged and does not stop the caller. */
export function guard<T>(action: () => T): T | undefined {
    try {
        return action();
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export function run<T>(action: () => T): T | undefined {
    depth++;
    try {
        return guard(action);
    } finally {
        if (depth === 1) {
            rootWatches.settle();
        }
        depth--;
        if (depth === 0) {
            version++;
            subscribers.forEach((subscriber) => subscriber());
        }
    }
}
