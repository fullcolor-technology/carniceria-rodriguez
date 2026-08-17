import { motion } from "framer-motion"
import { staggerContainer, staggerItemScale } from "@/utils/motion";
import { PRODUCTS } from "@/utils/constants";
import Link from "next/link";
import Image from "next/image";
import { HiOutlineArrowLongRight } from "react-icons/hi2";

export const Productsgrid = () => {

    return (
        <motion.div {...staggerContainer} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
                <motion.article
                    key={product.title}
                    variants={staggerItemScale}
                    className="group overflow-hidden rounded-lg bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
                >
                    <div className="relative aspect-5/3 overflow-hidden">
                        <Image
                            src={product.img}
                            alt={product.alt}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.07]"
                        />
                    </div>

                    <div className="space-y-5 p-5">
                        <h3 className="font-display font-semibold text-lg lg:text-xl uppercase text-[#1D3D72]">
                            {product.title}
                        </h3>
                        <p className="text-sm lg:text-base text-[#1D3D72]/75">
                            {product.desc}
                        </p>
                        <Link href="#contacto"
                            className="inline-flex items-center gap-2 font-display font-semibold uppercase text-xs lg:text-sm text-[#E52329] hover:text-[#CF1C22] transition-colors duration-300"
                        >
                            {product.cta}
                            <HiOutlineArrowLongRight className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>
                </motion.article>
            ))}
        </motion.div>
    )
}
