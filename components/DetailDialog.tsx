"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface DetailDialogProps {
  open: boolean;
  titleId: string;
  onClose: (options?: { restoreFocus?: boolean }) => void;
  children: ReactNode;
}

export function DetailDialog({
  open,
  titleId,
  onClose,
  children,
}: DetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      returnFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.classList.add("menu-open");
      closeButtonRef.current?.focus();

      return () => {
        document.body.classList.remove("menu-open");
        if (dialog.open) {
          dialog.close();
        }
      };
    } else {
      document.body.classList.remove("menu-open");
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [open]);

  const handleClose = (restoreFocus: boolean) => {
    const dialog = dialogRef.current;
    document.body.classList.remove("menu-open");
    if (dialog?.open) {
      dialog.close();
    }
    const returnTarget = returnFocusRef.current;
    returnFocusRef.current = null;
    onClose({ restoreFocus });
    if (restoreFocus) {
      returnTarget?.focus();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        handleClose(true);
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          handleClose(true);
        }
      }}
    >
      <button
        ref={closeButtonRef}
        type="button"
        className="close-dialog"
        aria-label="Close details"
        onClick={() => handleClose(true)}
      >
        ×
      </button>
      {children}
    </dialog>
  );
}
