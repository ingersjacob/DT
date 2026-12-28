import { useEffect, useRef, type ReactNode } from 'react';
import type { OpenDialog } from '../dialogs/dialogs';

/** A modal window. Escape closes it, and so does a click outside it unless the dialog says otherwise. */
export function DialogFrame({ dialog, children }: { dialog: OpenDialog; children: ReactNode }) {
    const element = useRef<HTMLDialogElement>(null);
    const pressedOutside = useRef(false);

    useEffect(() => {
        const current = element.current!;
        current.showModal();
        return () => current.close();
    }, []);

    return (
        <dialog
            ref={element}
            className={`dialog ${dialog.small ? 'dialog-small' : ''} ${dialog.kind === 'entity' ? 'dialog-wide' : ''}`}
            onCancel={(event) => {
                if (event.target === element.current) {
                    event.preventDefault();
                    dialog.close();
                }
            }}
            onPointerDown={(event) => {
                pressedOutside.current = event.target === element.current;
            }}
            onClick={(event) => {
                if (dialog.closeOnBackdrop && pressedOutside.current && event.target === element.current) {
                    dialog.close();
                }
            }}
        >
            <div className="dialog-content">{children}</div>
        </dialog>
    );
}

export const DialogTitle = ({ children }: { children: ReactNode }) => <h2 className="h4 mb-3">{children}</h2>;

export const DialogButtons = ({ children }: { children: ReactNode }) => (
    <div className="d-flex justify-content-end gap-2 mt-3">{children}</div>
);
