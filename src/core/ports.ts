/** What the core needs from the outside world. The UI plugs in real implementations at start-up. */
export interface Ports {
    notifyError(message: unknown, title?: string): void;
    /** With `stay`, the message remains until it is clicked. */
    notifyWarning(message: string, title?: string, stay?: boolean): void;
    notifySuccess(message: string, title?: string): void;
    confirm(title: string, message: string): Promise<boolean>;
    saveTextFile(filename: string, content: string): void;
}

const missing = (name: string) => () => {
    throw new Error(`Port "${name}" is not connected`);
};

export const ports: Ports = {
    notifyError: missing('notifyError'),
    notifyWarning: missing('notifyWarning'),
    notifySuccess: missing('notifySuccess'),
    confirm: missing('confirm'),
    saveTextFile: missing('saveTextFile'),
};

export const connectPorts = (implementation: Partial<Ports>): void => {
    Object.assign(ports, implementation);
};
