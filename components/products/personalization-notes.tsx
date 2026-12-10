"use client";

import { useId, useState } from "react";

export function PersonalizationNotes() {
  const [notes, setNotes] = useState("");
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
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        aria-describedby={helperId}
        rows={6}
        placeholder="Por ejemplo: el nombre en letra script y una paleta en tonos pastel."
        className="mt-3 w-full resize-y border border-ink/20 bg-white px-3 py-2 text-sm text-ink placeholder:text-ink/40 transition-colors hover:border-ink focus-visible:border-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
      />
    </div>
  );
}
