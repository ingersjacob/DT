import { run } from '../core/runtime';

export interface Toast {
    id: number;
    kind: 'danger' | 'warning' | 'success';
    title: string;
    message: string;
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

export const showToast = (kind: Toast['kind'], message: unknown, title = ''): void => {
    const id = nextId++;
    run(() => {
        toasts = [...toasts, { id, kind, title, message: String(message ?? '') }];
    });
    setTimeout(() => removeToast(id), VISIBLE_MS);
};
