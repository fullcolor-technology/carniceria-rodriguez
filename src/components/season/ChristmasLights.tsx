import { cn } from "@/utils/cn"
import type { CSSProperties } from "react"

// Suficientes tramos para cubrir pantallas anchas; el sobrante se recorta.
const SEGMENTS = 44
const BULB_COLORS = ["#E52329", "#D4A437", "#2FA35A"]

type ChristmasLightsProps = {
    className?: string
    /** Color del cable (usa currentColor). */
    wireClassName?: string
}

export const ChristmasLights = ({ className, wireClassName = "text-[#1D3D72]/60" }: ChristmasLightsProps) => {
    return (
        <div aria-hidden className={cn("pointer-events-none flex overflow-hidden", className)}>
            {Array.from({ length: SEGMENTS }, (_, i) => (
                <div key={i} className="relative h-7 w-14 shrink-0">
                    {/* cable */}
                    <svg viewBox="0 0 56 28" className={cn("absolute inset-0 h-full w-full", wireClassName)} fill="none">
                        <path d="M0 2 Q28 16 56 2" stroke="currentColor" strokeWidth="1.5" />
                    </svg>

                    {/* foco */}
                    <span
                        className="absolute left-1/2 top-2 flex -translate-x-1/2 flex-col items-center"
                        style={{ rotate: `${i % 2 === 0 ? -8 : 8}deg`, transformOrigin: "top center" }}
                    >
                        <span className="h-1.5 w-1.5 rounded-[1px] bg-[#1D3D72]/80" />
                        <span
                            className="h-3.5 w-2.5 rounded-[50%_50%_50%_50%/40%_40%_60%_60%] bg-(--bulb) shadow-[0_0_10px_2px_color-mix(in_srgb,var(--bulb)_65%,transparent)] motion-safe:animate-[twinkle_2.4s_ease-in-out_infinite]"
                            style={{
                                "--bulb": BULB_COLORS[i % BULB_COLORS.length],
                                animationDelay: `${(i % 5) * 0.45}s`,
                                animationDuration: `${2 + (i % 3) * 0.6}s`,
                            } as CSSProperties}
                        />
                    </span>
                </div>
            ))}
        </div>
    )
}
