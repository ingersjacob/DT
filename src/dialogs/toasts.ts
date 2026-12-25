import { run } from '../core/runtime';

export interface Toast {
    id: number;
    kind: 'danger' | 'warning' | 'success';
    title: string;
    message: string;
    /** Remains until it is clicked. */
    stay: boolean;
}

const VISIBLE_MS = 5000;

let nextId = 1;
let toasts: Toast[] = [];

export const getToasts = (): readonly Toast[] => toasts;

export const removeToast = (id: number): void => {
    run(() => {
        toasts = toasts.filter((toast) => toast.id !== id);
    });
};

export const showToast = (kind: Toast['kind'], message: unknown, title = '', stay = false): void => {
    const id = nextId++;
    run(() => {
        toasts = [...toasts, { id, kind, title, message: String(message ?? ''), stay }];
    });
    if (!stay) {
        setTimeout(() => removeToast(id), VISIBLE_MS);
    }
};
