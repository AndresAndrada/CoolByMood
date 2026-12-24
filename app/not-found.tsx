import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página no encontrada — coolbymood" };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden bg-neutral-950 px-6 py-24 text-neutral-100">
      {/* Fondo sutil con cuadrícula y resplandor radial */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.08),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
        {/* Badge de estado */}
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/80 px-3.5 py-1 text-xs font-medium tracking-wider text-neutral-300 uppercase backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
          Error 404
        </span>

        {/* Número 404 protagonista */}
        <h1 className="bg-gradient-to-b from-white via-neutral-200 to-neutral-600 bg-clip-text text-8xl font-bold tracking-tighter text-transparent sm:text-9xl">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Página no encontrada
        </h2>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400 sm:text-base">
          No encontramos la página que buscás. Revisá la dirección o volvé al catálogo.
        </p>

        {/* Acciones principales */}
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            Volver al inicio
          </Link>
          <Link
            href="/products"
            className="inline-flex w-full items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900/70 px-5 py-2.5 text-sm font-medium text-neutral-200 transition hover:border-neutral-700 hover:bg-neutral-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 sm:w-auto"
          >
            Ver productos
          </Link>
        </div>
      </div>
    </section>
  );
}
