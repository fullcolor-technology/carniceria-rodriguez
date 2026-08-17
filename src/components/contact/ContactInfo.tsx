import { motion } from "framer-motion"
import { slideInRightInView } from "@/utils/motion";
import { CONTACT_LINKS } from "@/utils/constants";
import Link from "next/link";

export const ContactInfo = () => {
    return (
        <motion.div {...slideInRightInView} className="relative isolate overflow-hidden flex flex-col gap-5 bg-[#1D3D72] rounded-lg shadow-lg px-5 py-10 border border-white/25 w-full md:w-1/2">

            <div className="absolute -bottom-44 -right-44 -z-10 w-130 h-130 bg-[radial-gradient(circle,rgba(212,164,55,0.22),transparent_68%)]" />

            <div className="flex flex-col gap-2.5">
                <h3 className="text-white font-semibold font-display uppercase text-xl lg:text-2xl">Pide facil y rapido</h3>
                <p className="text-sm lg:text-base text-white/75">
                    Atendemos tus pedidos todos los días en horario de tienda.
                </p>
            </div>

            <div className="grid divide-y divide-white/25 border-y border-white/25">
                {CONTACT_LINKS.map((item) =>
                    item.href ? (
                        <Link
                            key={item.label}
                            href={item.href}
                            target={item.external ? "_blank" : undefined}
                            rel={item.external ? "noopener noreferrer" : undefined}
                            className="flex items-center gap-5 py-5 text-white transition-all duration-200 hover:pl-2 hover:text-white"
                        >
                            <span className="flex-none text-white">
                                <item.icon className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5" />
                            </span>

                            <span>
                                <span className="block font-display text-[10px] lg:text-xs tracking-[0.3em] uppercase text-white/75">
                                    {item.label}
                                </span>

                                <span className="text-xs lg:text-sm">
                                    {item.value}
                                </span>
                            </span>
                        </Link>
                    ) : (
                        <div
                            key={item.label}
                            className="flex items-center gap-5 py-5 text-white"
                        >
                            <span className="flex-none text-white">
                                <item.icon className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5" />
                            </span>

                            <span>
                                <span className="block font-display text-[10px] lg:text-xs tracking-[0.3em] uppercase text-white/75">
                                    {item.label}
                                </span>

                                <span className="text-xs lg:text-sm">
                                    {item.value}
                                </span>
                            </span>
                        </div>
                    )
                )}
            </div>
        </motion.div>
    )
}
