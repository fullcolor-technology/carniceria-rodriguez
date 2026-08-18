import type { Metadata } from "next";
import Link from "next/link";
import { primaryButton } from "@/utils/styles/button";

export const metadata: Metadata = {
  title: "Página no encontrada",
  description:
    "La página que buscas no existe o cambió de dirección. Vuelve al inicio de Carnicería Rodríguez o haz tu pedido por WhatsApp.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFoundPage() {
  return (
    <section aria-labelledby="error-title" className="relative isolate min-h-[clamp(640px,100dvh,800px)] flex items-center overflow-hidden bg-[#1D3D72]">

      {/* diagonal rojo */}
      <div className="absolute inset-0 -z-10 opacity-[0.16] bg-[linear-gradient(115deg,#E52329_0_26%,transparent_26.2%)]" />

      <div className="relative max-w-7xl mx-auto px-5 py-26 flex flex-col gap-5 items-center text-center w-full">

        <p className="font-display font-extrabold leading-none text-[clamp(5rem,18vw,9rem)] tracking-tight text-[#D4A437]">
          404
        </p>

        <h1 id="error-title" className="font-extrabold font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-white uppercase">
          Página no encontrada
        </h1>

        <p className="max-w-md text-base lg:text-lg text-white/80 leading-relaxed">
          La dirección que buscas no existe o cambió de lugar.
        </p>

        <Link href="/" className={`${primaryButton} inline-flex items-center justify-center mt-2.5`}>
          Volver al Inicio
        </Link>

      </div>

    </section>
  );
}
