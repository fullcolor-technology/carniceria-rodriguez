import Link from "next/link"
import { HiSparkles } from "react-icons/hi2"

type ChristmasBarProps = {
    href: string
}

export const ChristmasBar = ({ href }: ChristmasBarProps) => {
    return (
        <div className="h-8 bg-[#E52329] text-white">
            <div className="max-w-7xl h-full mx-auto px-5 flex items-center justify-center gap-2.5 font-display text-[11px] sm:text-xs uppercase tracking-[0.14em]">
                <HiSparkles aria-hidden className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5 shrink-0 text-[#D4A437]" />

                <p className="truncate">
                    ¡Felices fiestas!
                    <span className="hidden sm:inline"> · Haz tu pedido para la cena de Navidad y Año Nuevo</span>
                </p>

                <Link href={href} className="shrink-0 font-semibold underline underline-offset-2 decoration-[#D4A437] hover:text-[#D4A437] transition-colors duration-300">
                    Pedir aquí
                </Link>

                <HiSparkles aria-hidden className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5 shrink-0 text-[#D4A437]" />
            </div>
        </div>
    )
}
