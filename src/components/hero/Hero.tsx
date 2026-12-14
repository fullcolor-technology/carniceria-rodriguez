"use client"

import Link from "next/link";
import { useEffect, useState } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { primaryButton, secondaryButton } from "@/utils/styles/button";
import { motion } from "framer-motion"
import { staggerContainerOnLoad, staggerItem } from "@/utils/motion";
import Image from "next/image";
import { isSeason } from "@/utils/season";

export const Hero = ({ }) => {

    const SLIDES = [
        { src: "/media/11.webp", alt: "Mostrador de Carnicería Rodríguez con carne fresca colgada", cap: "Carne fresca todos los días" },
        { src: "/media/8.webp", alt: "Local de la carnicería en el Mercado Municipal de Tonalá", cap: "Local 21 · Mercado Municipal de Tonalá" },
        { src: "/media/4.webp", alt: "Chuletas de res con hueso sobre tabla de madera", cap: "Cortes de res para tu asador" },
    ];

    const [active, setActive] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setActive((prev) => (prev + 1) % SLIDES.length)
        }, 5200)

        return () => clearInterval(interval)
    }, [active, SLIDES.length])

    const prev = () => setActive((p) => (p - 1 + SLIDES.length) % SLIDES.length)
    const next = () => setActive((p) => (p + 1) % SLIDES.length)

    return (
        <div className="relative isolate min-h-[clamp(640px,100dvh,800px)] flex items-center overflow-hidden bg-[#1D3D72] ">

            {/* diagonal rojo */}
            <div className="absolute inset-0 -z-10 opacity-[0.16] bg-[linear-gradient(115deg,#E52329_0_26%,transparent_26.2%)]" />

            {/* resplandor dorado */}
            <div className="absolute -bottom-44 -right-44 -z-10 w-130 h-130 bg-[radial-gradient(circle,rgba(212,164,55,0.22),transparent_68%)]" />

            <motion.div {...staggerContainerOnLoad} className={`relative max-w-7xl mx-auto px-5 ${isSeason("christmas") ? "pt-38 lg:pt-28" : "pt-26 lg:pt-16"} pb-10 lg:pb-0 flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-16 w-full `}>

                <div className="flex flex-col gap-5 items-start justify-center">
                    <motion.h1 id="inicio-title" variants={staggerItem} className="max-w-3xl font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[1.15] text-white font-display uppercase">
                        Carne de <span className="text-[#D4A437]">res</span> y{" "}
                        <span className="text-[#D4A437]">cerdo</span> de la mejor{" "}
                        calidad en Tonalá.
                    </motion.h1>

                    <motion.p variants={staggerItem} className="max-w-lg text-base lg:text-lg text-white leading-relaxed">
                        Seis décadas cortando carne fresca en el Mercado Municipal de Tonalá. Elige tu pieza, dinos el corte y te lo preparamos en el momento.
                    </motion.p>

                    <motion.div variants={staggerItem} className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 w-full sm:w-auto">
                        <Link
                            href="#contacto"
                            className={`${primaryButton} inline-flex items-center justify-center`}
                        >
                            Hacer mi Pedido
                        </Link>
                        <Link
                            href="#productos"
                            className={`${secondaryButton} inline-flex items-center justify-center`}
                        >
                            Ver Productos
                        </Link>
                    </motion.div>

                </div>

                <motion.div variants={staggerItem} className="w-full max-w-auto mx-auto shrink-0 lg:w-1/2 lg:mx-0">
                    <div className="relative p-5">
                        <span className="absolute left-0 top-0 z-20 bg-[#E52329] text-white font-display font-medium uppercase tracking-[0.12em] text-xs lg:text-sm px-5 py-2.5 rounded-lg shadow-lg">
                            Desde hace 65 años
                        </span>

                        <div className="relative aspect-[4/3.2] overflow-hidden rounded-lg border-4 border-white/25 shadow-lg">
                            {SLIDES.map((s, i) => (
                                <div
                                    key={s.src}
                                    aria-hidden={i !== active}
                                    className={`absolute inset-0 transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`}
                                >
                                    <Image
                                        src={s.src}
                                        alt={s.alt}
                                        fill
                                        priority={i === 0}
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="object-cover"
                                    />
                                    <span className="absolute inset-x-0 bottom-0 px-5 pr-[38%] sm:pr-5 pb-4 pt-9 bg-linear-to-t from-[#071226]/90 to-transparent text-white font-display font-semibold uppercase tracking-wide text-sm lg:text-base">
                                        {s.cap}
                                    </span>
                                </div>
                            ))}

                            <button
                                onClick={prev}
                                aria-label="Anterior"
                                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 grid place-items-center p-2.5 rounded-full bg-white/15 text-white cursor-pointer backdrop-blur-sm transition-colors hover:bg-[#E52329]"
                            >
                                <HiChevronLeft className="w-3.5 h-3.5 xl:w-4.5 xl:h-4.5" />
                            </button>
                            <button
                                onClick={next}
                                aria-label="Siguiente"
                                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 grid place-items-center p-2.5 rounded-full bg-white/15 text-white cursor-pointer backdrop-blur-sm transition-colors hover:bg-[#E52329]"
                            >
                                <HiChevronRight className="w-3.5 h-3.5 xl:w-4.5 xl:h-4.5" />
                            </button>
                        </div>

                        <div className="absolute bottom-0 right-0 z-10 w-1/3 aspect-square overflow-hidden rounded-lg border-4 border-white shadow-lg">
                            <Image
                                src="/media/21.webp"
                                alt="Logotipo iluminado de Carnicería Rodríguez"
                                fill
                                sizes="(max-width: 1024px) 33vw, 17vw"
                                className="object-cover"
                            />
                        </div>
                    </div>

                    {/* puntos */}
                    <div className="flex gap-2.5 pt-2.5 pl-5">
                        {SLIDES.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActive(i)}
                                aria-label={`Ir al slide ${i + 1}`}
                                aria-current={i === active}
                                className={`h-1 cursor-pointer transition-all rounded-lg ${i === active ? "w-12 bg-[#D4A437]" : "w-8 bg-white/25"}`}
                            />
                        ))}
                    </div>
                </motion.div>

            </motion.div>

        </div>
    )
}