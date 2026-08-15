import Image from "next/image"

export const Logo = () => {
    return (
        <Image
            src="/logo.webp"
            alt="Logo Carnicería Rodríguez"
            width={1080}
            height={1080}
            className="w-full h-auto"
            priority
        />
    )
}
