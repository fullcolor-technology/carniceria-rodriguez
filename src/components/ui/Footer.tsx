import Link from "next/link"
import { FaWhatsapp } from "react-icons/fa6"
import { NAV_LINKS, CONTACT_LINKS } from "@/utils/constants"
import { Logo } from "./Logo"
import { primaryButton } from "@/utils/styles/button"
import { isSeason } from "@/utils/season"
import { ChristmasLights } from "../season/ChristmasLights"

const whatsapp = CONTACT_LINKS.find((c) => c.label === "WhatsApp")

export const Footer = () => {
    const year = new Date().getFullYear()

    return (
        <footer className="relative isolate overflow-hidden bg-[#1D3D72] text-[#EDE9DD]">
            <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#E52329] to-transparent" />
            {/* resplandor dorado */}
            <div className="absolute -bottom-44 -right-44 -z-10 w-130 h-130 bg-[radial-gradient(circle,rgba(212,164,55,0.22),transparent_68%)]" />

            {isSeason("christmas") && (
                <ChristmasLights className="absolute inset-x-0 top-0" wireClassName="text-white/40" />
            )}

            <div className="relative max-w-7xl mx-auto px-5">
                <div className={`flex flex-col gap-5 pb-10 ${isSeason("christmas") ? "pt-14" : "pt-10"} text-center sm:flex-row sm:items-center sm:justify-between sm:text-left`}>
                    <div className="flex flex-col gap-2.5">
                        <span className="inline-flex items-center justify-center gap-2.5 font-display text-xs lg:text-sm font-semibold uppercase tracking-[0.3em] text-[#E52329] sm:justify-start">
                            <span className="h-0.5 w-7.5 bg-[#E52329]" />
                            Haz tu pedido
                        </span>
                        <p className="font-display text-2xl lg:text-3xl leading-[1.2] font-extrabold uppercase text-white">
                            ¿Listo para tu carne asada?
                        </p>
                    </div>

                    {whatsapp && (
                        <Link
                            href={whatsapp.href!}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${primaryButton} inline-flex items-center justify-center gap-2.5 self-center sm:self-auto`}
                        >
                            <FaWhatsapp className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5" />
                            Pedir por WhatsApp
                        </Link>
                    )}
                </div>

                <div className="flex flex-col lg:flex-row gap-10 border-t border-white/25 py-10">
                    <div className="flex flex-col gap-5 items-center lg:items-start w-full lg:w-[40%]">
                        <div className="w-20 lg:w-22 shrink-0 transition-transform duration-300 hover:-translate-y-0.5">
                            <Link href="/" className="no-underline" aria-label="Ir al inicio">
                                <Logo />
                            </Link>
                        </div>

                        <p className="max-w-xs text-sm lg:text-base leading-relaxed text-white/75 text-center lg:text-left">
                            Carne de res y cerdo de la mejor calidad, cortada al momento. 65 años de tradición en el Mercado Municipal de Tonalá, Jalisco.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-10 w-full lg:w-[60%]">
                        <nav aria-label="Navegación del pie de página" className="flex flex-col gap-5 items-center lg:items-start w-full">
                            <span className="inline-flex items-center gap-2.5 font-display text-sm lg:text-base font-semibold uppercase tracking-[0.3em] text-white">
                                <span className="h-0.5 w-6 bg-white" />
                                Secciones
                            </span>
                            <ul role="list" className="flex flex-col gap-2.5 items-center lg:items-start">
                                {NAV_LINKS.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={`/${link.href}`}
                                            className="group relative inline-flex text-sm lg:text-base font-medium tracking-wide text-white/80 transition-colors duration-300 hover:text-white"
                                        >
                                            {link.label}
                                            <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-[#E52329] transition-all duration-300 group-hover:w-full" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div className="flex flex-col gap-5 items-center lg:items-start w-full">
                            <span className="inline-flex items-center gap-2.5 font-display text-sm lg:text-base font-semibold uppercase tracking-[0.3em] text-white">
                                <span className="h-0.5 w-6 bg-white" />
                                Contacto
                            </span>
                            <ul role="list" className="flex flex-col gap-2.5 items-center lg:items-start w-full max-w-xs lg:max-w-none">
                                {CONTACT_LINKS.map((contact) => {
                                    const content = (
                                        <div className="flex items-center gap-5">
                                            <span className="grid place-items-center rounded-md bg-white/10 p-2.5 text-white transition-colors duration-300 group-hover:bg-[#E52329]">
                                                <contact.icon className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5 shrink-0" />
                                            </span>
                                            <span className="flex flex-col">
                                                <span className="font-display text-[10px] lg:text-xs uppercase tracking-[0.2em] text-white/60">
                                                    {contact.label}
                                                </span>
                                                <span className="text-sm lg:text-base text-white/90">
                                                    {contact.value}
                                                </span>
                                            </span>
                                        </div>
                                    )

                                    return (
                                        <li key={contact.label}>
                                            {contact.href ? (
                                                <Link
                                                    href={contact.href}
                                                    target={contact.external ? "_blank" : undefined}
                                                    rel={contact.external ? "noopener noreferrer" : undefined}
                                                    className="group flex transition-transform duration-300 hover:translate-x-1"
                                                >
                                                    {content}
                                                </Link>
                                            ) : (
                                                <span className="group gap-2.5">{content}</span>
                                            )}
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                    </div>

                </div>

                <div className="flex flex-col gap-5 border-t border-white/25 py-5 items-center sm:flex-row sm:justify-between">
                    <p className="text-xs lg:text-sm text-white/75 text-center sm:text-left">
                        © {year} Carnicería Rodríguez. Todos los derechos reservados
                    </p>

                    <p className="block text-xs lg:text-sm text-white/75">
                        Carnicería · Res y Cerdo · Tonalá, Jalisco
                    </p>
                </div>
            </div>
        </footer>
    )
}
