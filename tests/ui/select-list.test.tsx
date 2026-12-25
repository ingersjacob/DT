// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { SelectList } from '../../src/ui/controls';

// Ported by hand from the old select-list.directive.test.js.

(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

function render(props: Parameters<typeof SelectList<string>>[0]) {
    const container = document.createElement('div');
    const root = createRoot(container);
    const draw = () => act(() => root.render(<SelectList<string> {...props} />));
    draw();
    const click = (element: Element) => {
        act(() => element.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    };
    document.body.appendChild(container);
    return { draw, click, items: () => [...container.querySelectorAll('.list-group-item')], container };
}

describe('SelectList', () => {
    it('adds a clicked item to the selections and highlights it', () => {
        const selections: string[] = [];
        const list = render({ elements: ['one', 'two'], selections });
        list.click(list.items()[0]);
        list.draw();
        expect(selections).toEqual(['one']);
        expect(list.items().map((item) => item.classList.contains('active'))).toEqual([true, false]);
    });

    it('uses the given rule to decide what is highlighted', () => {
        const isActive = vi.fn((item: string) => item === 'two');
        const list = render({ elements: ['one', 'two'], isActive });
        expect(isActive).toHaveBeenCalled();
        expect(list.items().map((item) => item.classList.contains('active'))).toEqual([false, true]);
    });

    it('calls onRemove from the remove button', () => {
        const onRemove = vi.fn();
        const list = render({ elements: ['one', 'two'], selections: [], onRemove });
        list.click(list.container.querySelector('.remove-icon')!);
        expect(onRemove).toHaveBeenCalledWith('one');
    });
});
