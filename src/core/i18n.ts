import texts from './data/en.json';

export type TextKey = keyof typeof texts;

/** Returns the text for `key`, with each `{{name}}` replaced from `values`. */
export const t = (key: TextKey, values: Record<string, unknown> = {}): string =>
    texts[key].replace(/\{\{\s*(\w+)\s*\}\}/g, (_match, name: string) => String(values[name] ?? ''));
