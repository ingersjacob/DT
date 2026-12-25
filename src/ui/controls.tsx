import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import * as _ from '../core/lib/collections';
import { run } from '../core/runtime';
import { RemoveIcon } from './icons';

interface TextFieldProps {
    value: string | null | undefined;
    /** Gets the text without leading and trailing spaces. */
    onChange: (value: string) => void;
    id?: string;
    placeholder?: string;
    maxLength?: number;
    disabled?: boolean;
    invalid?: boolean;
    'aria-label'?: string;
}

const useTrimmedText = ({ value, onChange }: TextFieldProps) => {
    const [typed, setTyped] = useState(value ?? '');
    const current = String(value ?? '');
    if (typed.trim() !== current.trim()) {
        setTyped(current); // The value was changed somewhere else.
    }
    return {
        value: typed,
        onChange: (event: { target: { value: string } }) => {
            setTyped(event.target.value);
            const text = event.target.value.trim();
            if (text !== current) {
                run(() => onChange(text));
            }
        },
    };
};

export function TextInput({ invalid, ...props }: TextFieldProps) {
    return <input {...props} type="text" className={`form-control ${invalid ? 'is-invalid' : ''}`} {...useTrimmedText(props)} />;
}

export function TextArea({ invalid: _invalid, ...props }: TextFieldProps) {
    return <textarea {...props} className="form-control" {...useTrimmedText(props)} />;
}

interface NumberInputProps {
    value: number | '' | null | undefined;
    /** Gets `null` for an empty field and `undefined` for a value that is not valid. */
    onChange: (value: number | null | undefined) => void;
    onValidChange: (valid: boolean) => void;
    pattern?: RegExp;
    disabled?: boolean;
    'aria-label'?: string;
}

export function NumberInput({ value, onChange, onValidChange, pattern, ...props }: NumberInputProps) {
    const asText = (number: NumberInputProps['value']) => String(number ?? '');
    const [typed, setTyped] = useState({ text: asText(value), value, valid: true });
    const [touched, setTouched] = useState(false);
    // The value can also be changed elsewhere; what was typed is then out of date.
    const isCurrent = Object.is(typed.value, value);
    return (
        <input
            {...props}
            type="number"
            step="any"
            className={`form-control ${isCurrent && !typed.valid && touched ? 'is-invalid' : ''}`}
            value={isCurrent ? typed.text : asText(value)}
            onBlur={() => setTouched(true)}
            onChange={(event) => {
                const text = event.target.value;
                const valid = !event.target.validity.badInput && (text === '' || !pattern || pattern.test(text));
                const number = !valid ? undefined : text === '' ? null : Number(text);
                setTyped({ text, value: number, valid });
                onValidChange(valid);
                run(() => onChange(number));
            }}
        />
    );
}

interface CheckProps {
    type: 'checkbox' | 'radio';
    label: ReactNode;
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
    name?: string;
}

export function Check({ type, label, checked, onChange, disabled, name }: CheckProps) {
    const id = useId();
    return (
        <div className="form-check">
            <input
                className="form-check-input"
                id={id}
                type={type}
                name={name}
                checked={checked}
                disabled={disabled}
                onChange={(event) => {
                    const isChecked = event.target.checked;
                    run(() => onChange(isChecked));
                }}
            />
            <label className="form-check-label" htmlFor={id}>
                {label}
            </label>
        </div>
    );
}

interface RadioGroupProps {
    value: string | null;
    options: { value: string; label: ReactNode; disabled?: boolean }[];
    onChange: (value: string) => void;
}

export function RadioGroup({ value, options, onChange }: RadioGroupProps) {
    const name = useId();
    return options.map((option) => (
        <Check
            key={option.value}
            type="radio"
            name={name}
            label={option.label}
            disabled={option.disabled}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
        />
    ));
}

interface ButtonProps {
    onClick: () => void;
    children: ReactNode;
    kind?: 'secondary' | 'primary' | 'success' | 'warning' | 'danger';
    block?: boolean;
    disabled?: boolean;
}

export function Button({ onClick, children, kind = 'secondary', block, disabled }: ButtonProps) {
    const color = kind === 'secondary' ? 'btn-outline-dark' : `btn-${kind}`;
    return (
        <button type="button" className={`btn ${color} ${block ? 'w-100' : ''}`} disabled={disabled} onClick={() => run(onClick)}>
            {children}
        </button>
    );
}

export interface MenuItem {
    label: ReactNode;
    onSelect: () => void;
    disabled?: boolean;
}

interface DropdownProps {
    label: ReactNode;
    items: MenuItem[];
    className: string;
    disabled?: boolean;
    'aria-label'?: string;
}

export function Dropdown({ label, items, className, disabled, ...props }: DropdownProps) {
    const [open, setOpen] = useState(false);
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) {
            return;
        }
        const onPointerDown = (event: PointerEvent) => {
            if (!container.current?.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault(); // Closes the menu but not the dialog it is in.
                setOpen(false);
            }
        };
        document.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('keydown', onKeyDown, true);
        return () => {
            document.removeEventListener('pointerdown', onPointerDown, true);
            document.removeEventListener('keydown', onKeyDown, true);
        };
    }, [open]);

    return (
        <div className="dropdown" ref={container}>
            <button
                {...props}
                type="button"
                className={`dropdown-toggle ${className}`}
                aria-expanded={open}
                disabled={disabled}
                onClick={() => setOpen(!open)}
            >
                {label}
            </button>
            <ul className={`dropdown-menu ${open ? 'show' : ''}`}>
                {items.map((item, index) => (
                    <li key={index}>
                        <button
                            type="button"
                            className="dropdown-item"
                            disabled={item.disabled}
                            onClick={() => {
                                setOpen(false);
                                run(item.onSelect);
                            }}
                        >
                            {item.label}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

interface SelectListProps<Item> {
    elements: Item[] | null | undefined;
    presentation?: (item: Item) => ReactNode;
    /** Says which items are highlighted. Without it, `selections` is kept up to date and used. */
    isActive?: (item: Item) => boolean;
    selections?: Item[];
    selectable?: boolean;
    onSelect?: (item: Item) => void;
    onDoubleClick?: (item: Item) => void;
    /** Adds a remove button to each item. */
    onRemove?: (item: Item) => void;
}

export function SelectList<Item>({
    elements,
    presentation = (item) => String(item),
    isActive,
    selections,
    selectable = true,
    onSelect,
    onDoubleClick,
    onRemove,
}: SelectListProps<Item>) {
    const [selected] = useState<Item[]>(() => selections ?? []);
    const active = isActive ?? ((item: Item) => selected.includes(item));

    const select = (item: Item) => {
        if (!selectable) {
            return;
        }
        onSelect?.(item);
        if (_.remove(selected, (other) => other === item).length === 0) {
            selected.push(item);
        }
    };

    return (
        <ul className="list-group">
            {(elements ?? []).map((item, index) => (
                <li
                    key={index}
                    className={`list-group-item list-group-item-action ${active(item) ? 'active' : ''}`}
                    onClick={() => run(() => select(item))}
                    onDoubleClick={() => run(() => onDoubleClick?.(item))}
                >
                    {presentation(item)}
                    {onRemove && (
                        <button
                            type="button"
                            className="remove-icon"
                            aria-label="Remove"
                            onClick={(event) => {
                                event.stopPropagation();
                                run(() => onRemove(item));
                                // The item that takes the removed one's place is selected, as it always was.
                                if (index < (elements ?? []).length) {
                                    run(() => select(elements![index]));
                                }
                            }}
                        >
                            <RemoveIcon />
                        </button>
                    )}
                </li>
            ))}
        </ul>
    );
}

/** A label with its field next to it. */
export const Field = ({ label, children }: { label: ReactNode; children: ReactNode }) => (
    <div className="row mb-3">
        <div className="col-sm-3 col-form-label">{label}</div>
        <div className="col-sm-9">{children}</div>
    </div>
);
