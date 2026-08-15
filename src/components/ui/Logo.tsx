import Image from "next/image"

export const Logo = () => {
    return (
        <Image
            src="/logo.webp"
            alt="Logo Carnicería Rodríguez"
            width={320}
            height={320}
            className="w-full h-auto"
            priority
        />
    )
}
