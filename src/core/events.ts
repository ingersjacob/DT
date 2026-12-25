import { guard, run } from './runtime';

type Handler = (...args: any[]) => void;

const handlers = new Map<string, Handler[]>();

/** Event names are in `CONSTANTS.APP.EVENT`. Returns a function that removes the handler. */
export function on(event: string, handler: Handler): () => void {
    handlers.set(event, [...(handlers.get(event) ?? []), handler]);
    return () => {
        handlers.set(
            event,
            (handlers.get(event) ?? []).filter((other) => other !== handler),
        );
    };
}

/** Handlers run at once, in the order they were added. One that fails is logged and does not stop the rest. */
export function emit(event: string, ...args: unknown[]): void {
    run(() => handlers.get(event)?.forEach((handler) => guard(() => handler(...args))));
}
