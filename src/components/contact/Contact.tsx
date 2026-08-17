"use client"

import { ContactForm } from "./ContactForm"
import { motion } from "framer-motion"
import { staggerContainer, staggerItem } from "@/utils/motion";
import { ContactInfo } from "./ContactInfo";

export const Contact = () => {
    return (
        <div className="flex flex-col gap-10 max-w-7xl mx-auto px-5">

            <motion.div {...staggerContainer} className="flex flex-col gap-5 max-w-2xl">
                <motion.span variants={staggerItem} className="inline-flex items-center gap-2.5 font-display text-xs lg:text-sm font-semibold tracking-[0.3em] uppercase text-[#E52329]">
                    <span className="w-7.5 h-0.5 bg-[#E52329]" />
                    Contacto
                </motion.span>

                <motion.h2 id="contacto-title" variants={staggerItem} className="font-extrabold font-display text-4xl lg:text-5xl leading-[1.2] uppercase">
                    Haz tu pedido por WhatsApp
                </motion.h2>

                <motion.p variants={staggerItem} className="text-[#1D3D72]/75 text-base lg:text-lg leading-relaxed">
                    Escríbenos directo o llena el formulario y tu mensaje se enviará listo a nuestro WhatsApp.
                </motion.p>
            </motion.div>

            <div className="flex flex-col md:flex-row justify-center gap-10">
                <ContactForm />

                <ContactInfo />
            </div>
        </div>
    )
}
