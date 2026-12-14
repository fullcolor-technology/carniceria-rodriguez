"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { HamburgerButton } from "./HamburgerButton"
import { MobileNav } from "./MobileNav"
import { useHeader } from "@/hooks/useHeader"
import { FaWhatsapp } from "react-icons/fa6";
import { primaryButton } from "@/utils/styles/button"
import { NAV_LINKS } from "@/utils/constants"
import { Logo } from "./Logo"
import { isSeason } from "@/utils/season"
import { ChristmasLights } from "../season/ChristmasLights"
import { ChristmasBar } from "../season/ChristmasBar"

export const Header = () => {
    const { menuVisible, activeSection, hamburgerRef, actions } = useHeader()
    const pathname = usePathname()
    const isHome = pathname === "/"
    const sectionHref = (hash: string) => (isHome ? hash : `/${hash}`)

    return (
        <header className="fixed top-0 inset-x-0 z-50 font-display border-b-3 border-[#E52329] bg-white transition-all duration-300">

            {isSeason("christmas") && <ChristmasBar href={sectionHref("#contacto")} />}

            {isSeason("christmas") && (
                <ChristmasLights
                    className={`absolute inset-x-0 top-full transition-opacity duration-300 ${menuVisible ? "opacity-0" : "opacity-100"}`}
                />
            )}

            <div className="relative max-w-7xl px-5 h-18 mx-auto flex justify-between items-center gap-4 transition-all duration-300">

                <div className="flex items-center justify-start shrink-0">
                    <div className="w-11 xl:w-13 shrink-0 transition-transform duration-300 hover:scale-[1.03]">
                        <Link href="/" className="no-underline" aria-label="Ir al inicio">
                            <Logo />
                        </Link>
                    </div>
                </div>

                <div className="hidden lg:flex grow justify-center">
                    <nav aria-label="Navegación principal">
                        <ul role="list" className="flex items-center gap-10">
                            {NAV_LINKS.map((link) => {
                                const isActive = link.href === `#${activeSection}`

                                return (
                                    <li key={link.href}>
                                        <Link
                                            href={sectionHref(link.href)}
                                            aria-current={isActive ? "page" : undefined}
                                            className={`group relative text-sm xl:text-base font-medium uppercase tracking-wider transition-colors duration-300 ${isActive ? "text-[#1D3D72]" : "text-[#005292]"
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

                <div className="flex items-center justify-end shrink-0">
                    <div className="hidden lg:flex">
                        <Link
                            href={sectionHref("#contacto")}
                            className={`${primaryButton} text-xs! xl:text-sm! flex items-center gap-2.5`}
                        >
                            <FaWhatsapp className="w-3.5 h-3.5 xl:w-4.5 xl:h-4.5" />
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
                sectionHref={sectionHref}
            />
        </header>
    )
}