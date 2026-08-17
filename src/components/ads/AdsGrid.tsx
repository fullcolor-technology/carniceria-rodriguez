import { motion } from "framer-motion"
import { staggerContainer, staggerItemScale } from "@/utils/motion";
import { ADS } from "@/utils/constants";
import Image from "next/image";

export const AdsGrid = () => {
    return (
        <motion.div {...staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ADS.map((ad) => (
                <motion.article
                    key={ad.title}
                    variants={staggerItemScale}
                    className="relative min-h-75 rounded-lg overflow-hidden flex items-end text-white hover:shadow-lg transition-shadow duration-300 border border-[#1D3D72]/25"
                >
                    <Image
                        src={ad.img}
                        alt={ad.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                    />

                    <div className="absolute inset-0 bg-linear-to-b from-[#1D3D72]/5 from-25% to-[#0F162D]/92" />

                    <div className="relative p-5 space-y-2.5">
                        <span className="inline-block bg-[#E52329] font-display font-semibold text-xs lg:text-sm uppercase px-5 py-1.5 rounded-md">
                            {ad.badge}
                        </span>
                        <h3 className="font-display font-bold text-xl lg:text-2xl uppercase">
                            {ad.title}
                        </h3>
                        <p className="text-sm lg:text-base text-white">
                            {ad.desc}
                        </p>
                    </div>
                </motion.article>
            ))}
        </motion.div>
    )
}
