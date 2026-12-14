import { Footer } from "@/components/ui/Footer";
import { Header } from "@/components/ui/Header";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import { Metadata, Viewport } from "next";
import { SITE } from "@/utils/constants";
import { StructuredData } from "@/components/seo/StructuredData";
import { SEASON } from "@/utils/season";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-oswald",   
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Carnicería",
  keywords: [
    "carnicería",
    "carnicería en Tonalá",
    "carnicería Tonalá Jalisco",
    "carnicería Mercado Municipal Tonalá",
    "carne de res Tonalá",
    "carne de cerdo Tonalá",
    "cortes de carne",
    "bistec de res",
    "chuleta de res",
    "carne molida",
    "carne para asar",
    "carne para cocido",
    "chambarete",
    "carne fresca",
    "mayoreo de carne",
    "Carnicería Rodríguez",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.shortDescription,
    images: [
      {
        url: SITE.ogImage,
        type: SITE.ogImageType,
        width: SITE.ogImageWidth,
        height: SITE.ogImageHeight,
        alt: SITE.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.shortDescription,
    images: [{ url: SITE.ogImage, alt: SITE.ogImageAlt }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#1D3D72",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" data-season={SEASON.active ?? undefined} className={`${oswald.variable} ${inter.variable} text-[#1D3D72]`}>
      <body className="min-h-full flex flex-col font-sans overflow-x-hidden">
        <StructuredData />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}