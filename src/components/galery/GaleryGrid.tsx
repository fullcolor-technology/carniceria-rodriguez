import { GALERY_ITEMS } from "@/utils/constants"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { staggerContainer, staggerItemScale } from "@/utils/motion";

export const GaleryGrid = () => {
    return (
        <motion.div {...staggerContainer} className="grid grid-cols-1 sm:grid-cols-12 gap-5">
            {GALERY_ITEMS.map((item) => (
                <motion.figure key={item.title} variants={staggerItemScale} className={`group relative overflow-hidden hover:shadow-lg transition-shadow duration-300 rounded-lg border border-[#1D3D72]/25 ${item.className} `}>
                    <Link
                        href="#contacto"
                        aria-label={`${item.title} — Ir a contacto para hacer tu pedido`}
                        className="relative block h-full w-full"
                    >
                        <Image
                            src={item.img}
                            alt={item.alt}
                            fill
                            sizes={item.sizes}
                            className="object-cover saturate-[0.92] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                        />
                    </Link>

                    <figcaption className="pointer-events-none absolute inset-0 flex flex-col justify-end p-5 bg-linear-to-b from-[#1D3D72]/5 from-25% to-[#0F162D]/92 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                        <span className="text-xs lg:text-sm font-display font-semibold uppercase text-[#D4A437]">
                            {item.tag}
                        </span>
                        <h3 className="mt-1.5 font-semibold font-display text-base lg:text-lg uppercase text-white">
                            {item.title}
                        </h3>
                    </figcaption>
                </motion.figure>
            ))}
        </motion.div>
    )
}
