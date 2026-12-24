import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { CloseIcon } from "./Icons";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  onEscape?: () => void;
  labelledBy?: string;
  label?: string;
  className?: string;
  interactive?: boolean;
  closeOnBackdrop?: boolean;
  children: ReactNode;
};

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

/**
 * Accessible dialog: portal, focus trap, Escape handling, scroll lock and
 * focus restoration. Nested dialogs can opt out of keyboard handling with
 * `interactive={false}` while a child dialog is open.
 */
export default function Modal({
  open,
  onClose,
  onEscape,
  labelledBy,
  label,
  className = "",
  interactive = true,
  closeOnBackdrop = true,
  children,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  const escapeRef = useRef(onEscape ?? onClose);

  useLockBodyScroll(open);

  useEffect(() => {
    closeRef.current = onClose;
    escapeRef.current = onEscape ?? onClose;
  });

  useEffect(() => {
    if (!open || !interactive) return;

    const panel = panelRef.current;
    const previousFocus = document.activeElement as HTMLElement | null;

    const getFocusable = () => {
      if (!panel) return [] as HTMLElement[];
      return Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (element) => element.offsetParent !== null,
      );
    };

    const first = getFocusable()[0];
    (first ?? panel)?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        escapeRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusable[0];
      const lastElement = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [open, interactive]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div
        className="modal-backdrop absolute inset-0 bg-deep-navy/85 backdrop-blur-md"
        onClick={closeOnBackdrop ? onClose : undefined}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-label={label}
        tabIndex={-1}
        className={`modal-panel relative z-10 w-full outline-none ${className}`}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}

type ModalCloseButtonProps = {
  onClick: () => void;
  className?: string;
};

export function ModalCloseButton({ onClick, className = "" }: ModalCloseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-stone-blue/60 bg-deep-navy text-warm-white transition hover:border-stone-blue hover:bg-stone-blue hover:text-deep-navy active:scale-95 ${className}`}
      aria-label="Tutup dialog"
    >
      <CloseIcon className="h-4 w-4" />
    </button>
  );
}
