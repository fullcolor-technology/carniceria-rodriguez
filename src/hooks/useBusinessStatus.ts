import { useSyncExternalStore } from "react";
import { BUSINESS_HOURS } from "@/utils/constants";

const MINUTE = 60_000

const getMinutesAtShop = () => {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: BUSINESS_HOURS.timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
    }).formatToParts(new Date())

    const part = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0)

    return part("hour") * 60 + part("minute")
}

const getServerSnapshot = () => null

const subscribe = (onStoreChange: () => void) => {
    const id = window.setInterval(onStoreChange, MINUTE)

    return () => window.clearInterval(id)
}

const to12h = (hour: number) => {
    const suffix = hour >= 12 ? "pm" : "am"

    return `${hour % 12 === 0 ? 12 : hour % 12}:00 ${suffix}`
}

export const useBusinessStatus = () => {
    const minutes = useSyncExternalStore<number | null>(subscribe, getMinutesAtShop, getServerSnapshot)

    if (minutes === null) return null

    const isOpen =
        minutes >= BUSINESS_HOURS.opensAt * 60 && minutes < BUSINESS_HOURS.closesAt * 60

    return {
        isOpen,
        label: isOpen
            ? `Abierto ahora · cierra ${to12h(BUSINESS_HOURS.closesAt)}`
            : `Cerrado · abre ${to12h(BUSINESS_HOURS.opensAt)}`,
    }
}
