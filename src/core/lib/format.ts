/** Fills `%s` placeholders from a list. `%%` prints a percent sign. */
export function vsprintf(template: string, args: unknown[]): string {
    let index = 0;
    return template.replace(/%(%|s)/g, (_match, kind: string) => {
        if (kind === '%') return '%';
        if (index >= args.length) return 'undefined';
        const value = args[index++];
        return String(typeof value === 'function' ? value() : value);
    });
}

const pad = (value: number): string => String(value).padStart(2, '0');

/** `YYYY-MM-DD` in local time. */
export const formatDate = (date: Date): string => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** `HH.mm` in local time. */
export const formatTime = (date: Date): string => `${pad(date.getHours())}.${pad(date.getMinutes())}`;
