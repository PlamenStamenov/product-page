import { useLayoutEffect, useRef } from 'react';
import { FiX } from 'react-icons/fi';

// The native <dialog> handles focus, the Escape key and the backdrop.
export default function Modal({ className, label, onClose, children }) {
    const ref = useRef(null);

    // A layout effect closes the dialog before React removes it from the page,
    // which lets the browser return focus to the button that opened it.
    useLayoutEffect(() => {
        const dialog = ref.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    return (
        <dialog
            ref={ref}
            className={className}
            aria-label={label}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => event.target === ref.current && onClose()}
        >
            <div className="modal-body">
                <button className="close" onClick={onClose} aria-label="Close">
                    <FiX aria-hidden="true" />
                </button>
                {children}
            </div>
        </dialog>
    );
}
