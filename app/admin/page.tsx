import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Administración — coolbymood",
  description:
    "Panel de administración de coolbymood. Disponible en una próxima etapa.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section
      aria-labelledby="administracion"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6"
    >
      <h1
        id="administracion"
        className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
      >
        Administración
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/70">
        El panel de administración estará disponible en una próxima etapa.
      </p>
    </section>
  );
}
