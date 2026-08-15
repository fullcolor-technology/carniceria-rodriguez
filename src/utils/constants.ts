import { FaWhatsapp } from "react-icons/fa6";
import { HiClock, HiOutlineLocationMarker, HiOutlineMail, HiOutlinePhone } from "react-icons/hi";

export const SITE = {
    name: "Carnicería Rodríguez",
    url: "https://carniceriarodriguez.com",
    locale: "es_MX",
    title: "Carnicería Rodríguez | Carne de res y cerdo en Tonalá, Jalisco",
    description:
        "Carnicería con 65 años de tradición en el Local 21 del Mercado Municipal de Tonalá, Jalisco. Carne de res y cerdo fresca: bistec, chuleta, molida, cocido y cortes al momento. Pedidos por WhatsApp.",
    shortDescription:
        "65 años de tradición en el Mercado Municipal de Tonalá. Carne de res y cerdo fresca, cortada al momento. Haz tu pedido por WhatsApp.",
    // Tarjeta de vista previa (WhatsApp, Facebook, X): 1200x630, la proporción 1.91:1 que esperan.
    // JPG y no WebP: WhatsApp no renderiza vistas previas en WebP.
    ogImage: "/og-image.jpg",
    ogImageType: "image/jpeg",
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: "Local de Carnicería Rodríguez en el Mercado Municipal de Tonalá, con carne fresca colgada y vitrinas refrigeradas",
} as const;

export const BUSINESS = {
    legalName: "Carnicería Rodríguez",
    email: "carniceriawrodriguez@gmail.com",
    phone: "+523336831931",
    whatsapp: "+523319547715",
    address: {
        street: "Hidalgo No. 20, Local 21, Interior Mercado Municipal, Plaza Principal",
        locality: "Tonalá",
        region: "Jalisco",
        country: "MX",
    },
    foundingYear: 1961,
} as const;

export const NAV_LINKS = [
    { href: "#inicio", label: "Inicio" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#productos", label: "Productos" },
    { href: "#anuncios", label: "Anuncios" },
    { href: "#galeria", label: "Galería" },
    { href: "#contacto", label: "Contacto" },
]

export const PRODUCTS = [
    {
        img: "/media/2.webp",
        alt: "Bistec de res recién cortado sobre tabla",
        title: "Bistec de Res",
        desc: "Bistec suave, cortado del grosor que lo pidas, listo para el sartén o el asador.",
        cta: "Pedir por WhatsApp",
    },
    {
        img: "/media/4.webp",
        alt: "Chuletas de res con hueso sobre tabla de madera",
        title: "Chuleta y Cortes con Hueso",
        desc: "Chuleta de res y cortes con hueso, con el punto de grasa justo para la parrilla.",
        cta: "Pedir por WhatsApp",
    },
    {
        img: "/media/6.webp",
        alt: "Pieza de pulpa de res sobre tabla",
        title: "Pulpa y Pierna de Res",
        desc: "Piezas enteras de pulpa y pierna, ideales para milanesa, bistec o para cortar a tu medida.",
        cta: "Pedir por WhatsApp",
    },
    {
        img: "/media/7.webp",
        alt: "Corte grande de carne de res con verduras",
        title: "Cortes para Asar",
        desc: "Falda, diezmillo y cortes grandes para la carne asada del fin de semana.",
        cta: "Pedir por WhatsApp",
    },
    {
        img: "/media/9.webp",
        alt: "Surtido de cortes de res para cocido",
        title: "Cocido y Chambarete",
        desc: "Chambarete, retazo y hueso con tuétano para tu caldo de res o el cocido del domingo.",
        cta: "Pedir por WhatsApp",
    },
    {
        img: "/media/10.webp",
        alt: "Carne molida de res y carne en cubos para guisar",
        title: "Molida y Carne para Guisar",
        desc: "Molida de res al momento y carne en cubos para guisados, albóndigas y picadillo.",
        cta: "Pedir por WhatsApp",
    },
]

export const ADS = [
    {
        img: "/media/8.webp",
        alt: "Local de Carnicería Rodríguez en el Mercado Municipal de Tonalá",
        badge: "Todos los días",
        title: "Abierto Lunes a Domingo",
        desc: "Nos encuentras de 7:00 a 16:00 hrs en el Local 21 del Mercado Municipal, en la plaza principal de Tonalá.",
    },
    {
        img: "/media/11.webp",
        alt: "Mostrador con carne fresca colgada y vitrina refrigerada",
        badge: "Al momento",
        title: "El Corte que Nos Pidas",
        desc: "Dinos el grosor y la cantidad: cortamos, molemos y limpiamos tu carne frente a ti, en el momento.",
    },
    {
        img: "/media/3.webp",
        alt: "Cortes de res con hueso listos para pedido grande",
        badge: "Mayoreo",
        title: "Pedidos Grandes y Eventos",
        desc: "Precio especial por volumen para fondas, taquerías, carnes asadas y reuniones familiares.",
    },
];


export const GALERY_ITEMS = [
    {
        img: "/media/19.webp",
        alt: "Fachada de la carnicería con sus dos letreros iluminados",
        tag: "Fachada",
        title: "Local 21, plaza principal",
        className: "aspect-[4/3] sm:col-span-8",
        sizes: "(max-width: 640px) 100vw, (max-width: 1152px) 66vw, 740px",
    },
    {
        img: "/media/11.webp",
        alt: "Mostrador de Carnicería Rodríguez con carne colgada y vitrinas",
        tag: "Mostrador · Local 21",
        title: "Carne fresca del día",
        className: "aspect-[3/4] sm:aspect-auto sm:col-span-4",
        sizes: "(max-width: 640px) 100vw, (max-width: 1152px) 33vw, 370px",
    },
    {
        img: "/media/8.webp",
        alt: "Pasillo del Mercado Municipal de Tonalá frente a la carnicería",
        tag: "Mercado Municipal",
        title: "Aquí nos encuentras",
        className: "aspect-[4/3] sm:col-span-6",
        sizes: "(max-width: 640px) 100vw, (max-width: 1152px) 50vw, 550px",
    },
    {
        img: "/media/14.webp",
        alt: "Vista lateral del local de Carnicería Rodríguez",
        tag: "Nuestro local",
        title: "Dos mostradores para atenderte",
        className: "aspect-[4/3] sm:col-span-6",
        sizes: "(max-width: 640px) 100vw, (max-width: 1152px) 50vw, 550px",
    },
    {
        img: "/media/5.webp",
        alt: "Letrero iluminado de Carnicería Rodríguez",
        tag: "65 años",
        title: "El letrero de siempre",
        className: "aspect-[4/3] sm:col-span-6",
        sizes: "(max-width: 640px) 100vw, (max-width: 1152px) 50vw, 550px",
    },
    {
        img: "/media/17.webp",
        alt: "Vista en ángulo de la fachada de Carnicería Rodríguez",
        tag: "Tonalá, Jalisco",
        title: "En el corazón del mercado",
        className: "aspect-[4/3] sm:col-span-6",
        sizes: "(max-width: 640px) 100vw, (max-width: 1152px) 50vw, 550px",
    },
]

export const WHATSAPP_NUMBER = "523319547715";

export const CONTACT_LINKS = [
    {
        href: "https://wa.me/523319547715",
        external: true,
        icon: FaWhatsapp,
        label: "WhatsApp",
        value: "+52 33 1954 7715",
    },
    {
        href: "tel:+523336831931",
        external: false,
        icon: HiOutlinePhone,
        label: "Teléfono",
        value: "+52 33 3683 1931",
    },
    {
        href: "mailto:carniceriawrodriguez@gmail.com",
        external: false,
        icon: HiOutlineMail,
        label: "Correo",
        value: "carniceriawrodriguez@gmail.com",
    },
    {
        href: null,
        icon: HiOutlineLocationMarker,
        label: "Ubicación",
        value: "Hidalgo No.20 Local 21 Int. Mdo. Mpal Plaza Principal Tonalá, Jalisco",
    },
    {
        href: null,
        icon: HiClock,
        label: "Horario",
        value: "Lun a Dom · 7:00 a 16:00 hrs",
    },
];

export const BUSINESS_HOURS = {
    timeZone: "America/Mexico_City",
    opensAt: 7,
    closesAt: 16,
};
