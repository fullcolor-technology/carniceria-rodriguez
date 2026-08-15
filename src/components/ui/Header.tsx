"use client"

import Link from "next/link"
import { HamburgerButton } from "./HamburgerButton"
import { MobileNav } from "./MobileNav"
import { useHeader } from "@/hooks/useHeader"
import { FaWhatsapp } from "react-icons/fa6";
import { primaryButton } from "@/utils/styles/button"
import { NAV_LINKS } from "@/utils/constants"
import { Logo } from "./Logo"

export const Header = () => {
    const { menuVisible, activeSection, hamburgerRef, actions } = useHeader()

    return (
        <header className="fixed top-0 inset-x-0 z-50 font-display border-b-3 border-[#E52329] bg-white transition-all duration-300">

            <div className="relative max-w-7xl px-4 h-18 mx-auto flex justify-between items-center gap-4 transition-all duration-300">

                <div className="flex items-center justify-start shrink-0">
                    <div className="w-10 xl:w-12 shrink-0 transition-transform duration-300 hover:scale-[1.03]">
                        <Link href="/" className="no-underline" aria-label="Ir al inicio">
                            <Logo />
                        </Link>
                    </div>
                </div>

                <div className="hidden lg:flex grow justify-center">
                    <nav aria-label="Navegación principal">
                        <ul role="list" className="flex items-center gap-8">
                            {NAV_LINKS.map((link) => {
                                const isActive = link.href === `#${activeSection}`

                                return (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            aria-current={isActive ? "page" : undefined}
                                            className={`group relative text-sm 2xl:text-base font-medium uppercase tracking-wider transition-colors duration-300 ${isActive ? "text-[#1D3D72]" : "text-[#005292]"
                                                }`}
                                        >
                                            {link.label}
                                            <span
                                                className={`absolute left-0 -bottom-1 h-0.5 bg-[#E52329] transition-all duration-300 group-hover:w-full ${isActive ? "w-full" : "w-0"
                                                    }`}
                                            />
                                        </Link>
                                    </li>
                                )
                            })}
                        </ul>
                    </nav>
                </div>

                <div className="flex items-center justify-end gap-1 shrink-0">
                    <div className="hidden lg:flex items-center gap-1">
                        <Link
                            href="#contacto"
                            className={`${primaryButton} flex items-center gap-2`}
                        >
                            <FaWhatsapp className="w-3.5 h-3.5 2xl:w-4.5 2xl:h-4.5" />
                            Pedir Ahora
                        </Link>
                    </div>

                    <div className="lg:hidden">
                        <HamburgerButton
                            ref={hamburgerRef}
                            open={menuVisible}
                            toggleMenu={actions.toggleMenu}
                        />
                    </div>
                </div>
            </div>

            <MobileNav
                menuVisible={menuVisible}
                activeSection={activeSection}
                toggleMenu={actions.toggleMenu}
            />
        </header>
    )
}