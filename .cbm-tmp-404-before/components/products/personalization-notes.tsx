"use client";

import { useId } from "react";

export type PersonalizationNotesProps = {
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
};

export function PersonalizationNotes({
  value,
  onChange,
  invalid = false,
}: PersonalizationNotesProps) {
  const fieldId = useId();
  const helperId = `${fieldId}-helper`;

  return (
    <div>
      <label
        htmlFor={fieldId}
        className="font-display text-base font-semibold text-ink"
      >
        Contanos tu idea
      </label>
      <p id={helperId} className="mt-1 text-sm text-ink/60">
        Diseño, texto, colores o referencias que quieras que tengamos en cuenta.
      </p>
      <textarea
        id={fieldId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-describedby={helperId}
        aria-invalid={invalid ? true : undefined}
        rows={6}
        placeholder="Por ejemplo: el nombre en letra script y una paleta en tonos pastel."
        className="mt-3 w-full resize-y border border-ink/20 bg-white px-3 py-2 text-sm text-ink placeholder:text-ink/40 transition-colors hover:border-ink focus-visible:border-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
      />
    </div>
  );
}
