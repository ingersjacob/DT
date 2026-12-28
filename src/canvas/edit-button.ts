/** What can be edited by double-clicking it. */
const EDITABLE = '.dbtable, .column, .eshp, .link-line';
/** Time to reach the button after leaving the shape, which matters for thin lines. */
const HIDE_DELAY_MS = 500;
const MARGIN = 4;
/** A second click within this time belongs to the first one. Otherwise it would land outside the new dialog and close it. */
const DOUBLE_CLICK_MS = 250;

/**
 * Shows a button on the table, column, entity or line under the pointer. It does the same as double-clicking there.
 * It has to be hidden when the shapes move.
 */
export function addEditButton(container: HTMLElement, label: string): { hide(): void; remove(): void } {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'edit-button';
    button.title = label;
    button.setAttribute('aria-label', label);
    button.tabIndex = -1; // it only exists for the pointer
    button.hidden = true;
    container.append(button);

    let shape: Element | null = null;
    let hiding: ReturnType<typeof setTimeout> | undefined;
    let opening: ReturnType<typeof setTimeout> | undefined;

    const hide = () => {
        clearTimeout(hiding);
        hiding = undefined;
        button.hidden = true;
        shape = null;
    };

    const show = (target: Element) => {
        clearTimeout(hiding);
        hiding = undefined;
        if (target === shape) {
            return;
        }
        shape = target;
        const box = target.getBoundingClientRect();
        const origin = container.getBoundingClientRect();
        // Small enough to leave most of the shape free for dragging.
        const size = target.matches('.link-line') ? 22 : Math.min(22, Math.max(12, Math.min(box.width, box.height) - 2 * MARGIN));
        const inCorner = target.matches('.dbtable, .column');
        const x = inCorner ? box.right - size - MARGIN : box.left + (box.width - size) / 2;
        // On the edge of an entity, so that its name stays readable.
        const y = target.matches('.eshp') ? box.bottom - size / 2 : box.top + (box.height - size) / 2;
        button.style.width = button.style.height = `${size}px`;
        button.style.transform = `translate(${x - origin.left}px, ${y - origin.top}px)`;
        button.hidden = false;
    };

    const onPointerOver = (event: PointerEvent) => {
        const target = event.target as Element;
        if (event.buttons !== 0 || event.pointerType === 'touch') {
            return;
        }
        if (target === button) {
            clearTimeout(hiding);
            hiding = undefined;
            return;
        }
        const editable = target.closest(EDITABLE);
        if (editable) {
            show(editable);
        } else if (shape) {
            hiding ??= setTimeout(hide, HIDE_DELAY_MS);
        }
    };
    const onPointerDown = (event: PointerEvent) => {
        if (event.target !== button) {
            hide();
        }
    };
    const onClick = (event: MouseEvent) => {
        const target = shape;
        const open = () => {
            hide();
            const { clientX, clientY } = event;
            target?.dispatchEvent(
                new MouseEvent('dblclick', { bubbles: true, cancelable: true, view: window, clientX, clientY }),
            );
        };
        clearTimeout(opening);
        if (event.detail > 1) {
            open();
        } else {
            opening = setTimeout(open, DOUBLE_CLICK_MS);
        }
    };

    container.addEventListener('pointerover', onPointerOver);
    container.addEventListener('pointerdown', onPointerDown, true);
    container.addEventListener('pointerleave', hide);
    container.addEventListener('wheel', hide, { capture: true, passive: true });
    button.addEventListener('click', onClick);

    const remove = () => {
        clearTimeout(hiding);
        clearTimeout(opening);
        container.removeEventListener('pointerover', onPointerOver);
        container.removeEventListener('pointerdown', onPointerDown, true);
        container.removeEventListener('pointerleave', hide);
        container.removeEventListener('wheel', hide, { capture: true });
        button.remove();
    };
    return { hide, remove };
}
