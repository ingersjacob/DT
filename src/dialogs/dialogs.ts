import { rootWatches, run, type Watches } from '../core/runtime';

export interface DialogOptions {
    small?: boolean;
    /** When false, a click outside the dialog does not close it. Escape always does. */
    closeOnBackdrop?: boolean;
}

export interface OpenDialog<Model = any> extends Required<DialogOptions> {
    id: number;
    kind: string;
    model: Model;
    close: (result?: any) => void;
}

/** Closes the dialog. The result is `undefined` when the user cancels. */
export type Close = (result?: any) => void;

let nextId = 1;
let stack: OpenDialog[] = [];

/** Open dialogs, the one on top last. */
export const getDialogs = (): readonly OpenDialog[] => stack;

/** Creates the dialog's model and shows it. The promise gets the value passed to `close`. */
export function openDialog<Result = void>(
    kind: string,
    create: (close: Close, watches: Watches) => unknown,
    options: DialogOptions = {},
): Promise<Result | undefined> {
    const watches = rootWatches.child();
    const id = nextId++;
    return new Promise((resolve) => {
        const close: Close = (result) =>
            run(() => {
                stack = stack.filter((dialog) => dialog.id !== id);
                rootWatches.remove(watches);
                resolve(result);
            });
        run(() => {
            try {
                const model = create(close, watches);
                stack = [...stack, { id, kind, model, close, small: false, closeOnBackdrop: true, ...options }];
            } catch (error) {
                rootWatches.remove(watches);
                throw error;
            }
        });
    });
}

/** Asks for confirmation. Closing the dialog in any other way than OK counts as "no". */
export const confirmDialog = async (title: string, message: string): Promise<boolean> =>
    (await openDialog<boolean>('confirm', (close) => ({
        title,
        message,
        ok: () => close(true),
        cancel: () => close(false),
    }))) === true;
