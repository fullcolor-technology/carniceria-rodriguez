"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { slideInLeftInView, slideInRightInView } from "@/utils/motion";

export const AboutUs = () => {
    return (
        <div className="flex flex-col lg:flex-row justify-between items-center gap-10 max-w-7xl mx-auto px-5">

            <motion.div {...slideInLeftInView} className="w-full max-w-auto mx-auto shrink-0 lg:w-1/2">
                <div className="relative p-5">
                    <div className="relative aspect-4/3 overflow-hidden rounded-lg border-4 border-[#1D3D72]/25 shadow-lg">
                        <Image
                            src="/media/14.webp"
                            alt="Local de Carnicería Rodríguez en el Mercado Municipal de Tonalá"
                            fill
                            sizes="(max-width: 1024px) 100vw, 45vw"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="absolute left-0 bottom-0 p-5 flex flex-col items-center text-center justify-center rounded-full bg-[#1D3D72] border-4 border-[#D4A437] text-white font-display leading-none shadow-lg">
                        <b className="block text-lg lg:text-xl text-[#D4A437] font-bold ">65</b>
                        <span className="block mt-1 text-[0.50rem] lg:text-[0.60rem] tracking-[0.14em] uppercase">
                            Años de<br />tradición
                        </span>
                    </div>
                </div>
            </motion.div>

            <motion.div {...slideInRightInView} className="flex flex-col gap-5 w-full lg:w-1/2">
                <p className="inline-flex items-center gap-2.5 font-display text-xs lg:text-sm font-semibold tracking-[0.3em] uppercase text-[#E52329]">
                    <span className="w-7.5 h-0.5 bg-[#E52329]" />
                    Nosotros
                </p>

                <h2 id="nosotros-title" className="font-extrabold font-display text-4xl lg:text-5xl leading-[1.2] uppercase">
                    65 años de tradición en Tonalá
                </h2>

                <p className="text-[#1D3D72]/75 text-base lg:text-lg leading-relaxed">
                    Carnicería Rodríguez nació como un negocio de familia con una idea muy simple: darle a Tonalá carne fresca,
                    bien cortada y a un precio justo. Más de seis décadas después seguimos en el mismo lugar, el Local 21 del Mercado
                    Municipal de la plaza principal, atendiendo con el mismo cuidado del primer día.
                </p>

                <p className="text-[#1D3D72]/75 text-base lg:text-lg leading-relaxed">
                    Trabajamos solo con proveedores de confianza y seleccionamos cada pieza a mano. Nuestros carniceros preparan el corte
                    exacto que necesitas —bistec, molida, cocido o una pieza entera— frente a ti y en el momento, ya sea para la comida
                    diaria o para la carne asada del fin de semana.
                </p>
            </motion.div>
        </div>
    )
}