"use client";

import { useEffect, useRef, useState } from "react";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

export function ClearCartConfirmation({
  onConfirm,
}: {
  onConfirm: () => void;
}) {
  const [isConfirming, setIsConfirming] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const shouldRestoreTriggerFocus = useRef(false);

  useEffect(() => {
    if (isConfirming) {
      cancelRef.current?.focus();
      return;
    }

    if (shouldRestoreTriggerFocus.current) {
      shouldRestoreTriggerFocus.current = false;
      triggerRef.current?.focus();
    }
  }, [isConfirming]);

  if (!isConfirming) {
    return (
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsConfirming(true)}
        className={`inline-flex min-h-11 min-w-11 items-center justify-center border border-ink/20 bg-white px-4 text-sm font-medium text-ink/70 transition-colors hover:border-ink hover:text-ink ${focusRing}`}
      >
        Vaciar carrito
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label="Confirmar vaciar carrito"
      className="flex flex-col gap-2"
    >
      <p className="text-sm text-ink/75">¿Querés vaciar el carrito?</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            onConfirm();
            setIsConfirming(false);
          }}
          className={`inline-flex min-h-11 min-w-11 items-center justify-center border border-red-300 bg-red-50 px-4 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 ${focusRing}`}
        >
          Sí, vaciar
        </button>
        <button
          ref={cancelRef}
          type="button"
          onClick={() => {
            shouldRestoreTriggerFocus.current = true;
            setIsConfirming(false);
          }}
          className={`inline-flex min-h-11 min-w-11 items-center justify-center border border-ink/20 bg-white px-4 text-sm font-medium text-ink transition-colors hover:border-ink ${focusRing}`}
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
