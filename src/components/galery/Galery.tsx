"use client"

import { GaleryGrid } from "./GaleryGrid"
import { motion } from "framer-motion"
import { staggerContainer, staggerItem } from "@/utils/motion";

export const Galery = () => {
    return (
        <div className="flex flex-col gap-10 max-w-7xl mx-auto px-4">

            <motion.div {...staggerContainer} className="flex flex-col gap-5 max-w-2xl">
                <motion.span variants={staggerItem} className="inline-flex items-center gap-2.5 font-display text-xs lg:text-sm font-semibold tracking-[0.3em] uppercase text-[#E52329]">
                    <span className="w-7.5 h-0.5 bg-[#E52329]" />
                    Galería
                </motion.span>

                <motion.h2 id="galeria-title" variants={staggerItem} className="font-extrabold font-display text-4xl lg:text-5xl leading-[1.2] uppercase">
                    Así es nuestro local
                </motion.h2>

                <motion.p variants={staggerItem} className="text-[#1D3D72]/75 text-base lg:text-lg leading-relaxed">
                    Estamos en el Local 21 del Mercado Municipal de Tonalá, en la plaza principal. Así se ve el mostrador donde te atendemos todos los días.
                </motion.p>
            </motion.div>

            <GaleryGrid />

        </div>
    )
}
