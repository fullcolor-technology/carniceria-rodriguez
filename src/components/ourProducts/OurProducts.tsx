"use client"

import { motion } from "framer-motion"
import { staggerContainer, staggerItem } from "@/utils/motion";
import { Productsgrid } from "./ProductsGrid";

export const OurProducts = () => {

  return (
    <div className="flex flex-col gap-10 max-w-7xl mx-auto px-4">

      <motion.div {...staggerContainer} className="flex flex-col gap-5 max-w-2xl">
        <motion.span variants={staggerItem} className="inline-flex items-center gap-2.5 font-display text-xs lg:text-sm font-semibold tracking-[0.3em] uppercase text-[#E52329]">
          <span className="w-7.5 h-0.5 bg-[#E52329]" />
          Productos
        </motion.span>

        <motion.h2 id="productos-title" variants={staggerItem} className="font-extrabold font-display text-4xl lg:text-5xl leading-[1.2] uppercase">
          Lo que encuentras en el mostrador
        </motion.h2>

        <motion.p variants={staggerItem} className="text-[#1D3D72]/75 text-base lg:text-lg leading-relaxed">
          Carne de res y de cerdo cortada al momento: bistec, chuleta, molida, cocido y piezas enteras para lo que necesites.
        </motion.p>
      </motion.div>

      <Productsgrid />
    </div>
  )
}