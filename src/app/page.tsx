import { AboutUs } from "@/components/aboutUs/AboutUs";
import { Ads } from "@/components/ads/Ads";
import { Contact } from "@/components/contact/Contact";
import { Galery } from "@/components/galery/Galery";
import { Hero } from "@/components/hero/Hero";
import { OurProducts } from "@/components/ourProducts/OurProducts";

export default function HomePage() {
  return (
    <>
      <section id="inicio" aria-labelledby="inicio-title">
        <Hero />
      </section>

      <section id="nosotros" aria-labelledby="nosotros-title" className="py-15 lg:py-20 bg-white">
        <AboutUs />
      </section>

      <section id="productos" aria-labelledby="productos-title" className="py-15 lg:py-20 bg-[#F2F1F0]">
        <OurProducts />
      </section>

      <section id="anuncios" aria-labelledby="anuncios-title" className="py-15 lg:py-20 bg-white">
        <Ads />
      </section>

      <section id="galeria" aria-labelledby="galeria-title" className="py-15 lg:py-20 bg-[#F2F1F0]">
        <Galery />
      </section>

      <section id="contacto" aria-labelledby="contacto-title" className="py-15 lg:py-20 bg-white">
        <Contact />
      </section>
    </>
  );
}
