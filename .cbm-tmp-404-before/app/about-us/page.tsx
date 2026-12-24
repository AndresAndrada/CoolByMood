import type { Metadata } from "next";

import { BrandStory } from "@/components/about-us/brand-story";
import { DeliveryWhatsapp } from "@/components/about-us/delivery-whatsapp";
import { ProcessStickers } from "@/components/about-us/process-stickers";
import { ProcessSublimation } from "@/components/about-us/process-sublimation";

export const metadata: Metadata = {
  title: "Nosotros — coolbymood",
  description:
    "Conocé coolbymood: taller de personalización en Córdoba. Sublimación sobre textiles y objetos, stickers a medida y envíos a domicilio en Córdoba con coordinación por WhatsApp.",
};

export default function AboutUsPage() {
  return (
    <>
      <section
        aria-labelledby="nosotros"
        className="mx-auto max-w-6xl px-4 pb-8 pt-14 sm:px-6 sm:pt-16"
      >
        <h1
          id="nosotros"
          className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          Nosotros
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/70">
          Somos un taller de personalización en Córdoba. Te contamos cómo
          trabajamos, qué hacemos con textiles, objetos y stickers, y cómo
          coordinamos la entrega.
        </p>
      </section>

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-16 sm:gap-8 sm:px-6 sm:pb-20">
        <BrandStory />
        <ProcessSublimation />
        <ProcessStickers />
        <DeliveryWhatsapp />
      </div>
    </>
  );
}
