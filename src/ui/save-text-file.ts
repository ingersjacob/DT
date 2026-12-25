/** Marks the file as UTF-8. The files have always started with it. */
const BYTE_ORDER_MARK = '\uFEFF';

/** Lets the browser download `content` as a file. */
export function saveTextFile(filename: string, content: string): void {
    const url = URL.createObjectURL(new Blob([BYTE_ORDER_MARK, content], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
