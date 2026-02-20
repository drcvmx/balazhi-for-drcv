import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CollectionHeroDesktop from "@/components/CollectionHeroDesktop";
import CollectionHeroMobile from "@/components/CollectionHeroMobile";
import ProjectGallery from "@/components/ProjectGallery";
import heroImage1 from "@/assets/hero-mobile-1.webp";
import heroImage2 from "@/assets/hero-mobile-2.webp";
import heroImage3 from "@/assets/hero-mobile-3.webp";

const collectionBanners = [heroImage1, heroImage2, heroImage3];

const PiedraNaturalPage = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: "easeOut" as const
      }
    })
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* HERO */}
      <CollectionHeroDesktop
        title="PIEDRA NATURAL"
        titleHighlight="BELLEZA ANCESTRAL"
        subtitle="Mármoles, granitos y piedras naturales extraídas de las mejores canteras. Cada pieza es única e irrepetible."
        badge="COLECCIÓN EXCLUSIVA"
        banners={collectionBanners}
        ctaText="VER MODELOS"
        ctaHref="#productos"
        secondaryCtaText="SOLICITAR COTIZACIÓN"
        secondaryCtaHref="#contacto"
      />
      <CollectionHeroMobile
        title="PIEDRA NATURAL"
        titleHighlight="BELLEZA ANCESTRAL"
        subtitle="Mármoles y granitos de las mejores canteras. Cada pieza es única."
        badge="COLECCIÓN EXCLUSIVA"
        banners={collectionBanners}
        ctaText="VER MODELOS"
        ctaHref="#productos"
        secondaryCtaText="COTIZAR"
        secondaryCtaHref="#contacto"
      />

      {/* INTRO EDITORIAL */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <img
            src="/images/textures/marble-calacatta.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariants}
              custom={0}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden">
              <img
                  src="/images/products/piedra-natural/cantera-marmol.jpg"
                  alt="Cantera de mármol natural"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-4 -left-4 w-16 h-16 border-l-2 border-t-2 border-gold/40" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border-r-2 border-b-2 border-gold/40" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariants}
              custom={1}
              className="relative"
            >
              <div className="border border-gold/20 p-8 md:p-12 bg-card/30 backdrop-blur-sm">
                <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
                  100% Auténtica
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-foreground mb-6 leading-tight">
                  La Naturaleza
                  <span className="text-gold font-medium"> en su Estado Puro</span>
                </h2>
                <div className="w-16 h-[1px] bg-gold/40 mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  La piedra natural es el material más noble y atemporal de la arquitectura. 
                  Formada durante millones de años, cada placa cuenta una historia única 
                  a través de sus vetas, colores y texturas irrepetibles.
                </p>
                <p className="text-muted-foreground/80 leading-relaxed text-sm">
                  Mármoles, granitos, travertinos y ónices seleccionados de canteras 
                  de México, Italia, España y Brasil. Piezas certificadas de origen.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* GALERÍA DE MÁRMOL */}
      <ProjectGallery fixedCategory="marmol" />

      {/* BLOQUE ASPIRACIONAL */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        >
          <img
            src="/images/textures/marble-dark.jpg"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariants}
              custom={0}
              className="relative order-2 md:order-1"
            >
              <div className="aspect-[3/4] overflow-hidden relative">
              <img
                  src="/images/products/piedra-natural/bloque-marmol-natural.jpg"
                  alt="Bloque de mármol natural"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 md:bottom-8 md:-right-8 bg-gold text-primary-foreground px-6 py-4 shadow-2xl">
                <span className="text-3xl md:text-4xl font-display font-bold">∞</span>
                <span className="block text-xs tracking-wider uppercase">Pieza Única</span>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariants}
              custom={1}
              className="order-1 md:order-2"
            >
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-6 block">
                Origen Certificado
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-foreground mb-8 leading-tight">
                Exclusividad
                <span className="block text-gold font-medium">Garantizada</span>
              </h2>
              <div className="w-16 h-[1px] bg-gold/40 mb-8" />
              
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Trabajamos directamente con canteras seleccionadas para garantizar 
                  la autenticidad y calidad de cada pieza. Nuestro equipo viaja 
                  personalmente para elegir los bloques más excepcionales.
                </p>
                
                <ul className="space-y-4">
                {[
                    "Mármoles nacionales e importados",
                    "Selección personalizada de bloques",
                    "Corte y acabado a medida"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground/80">
                      <span className="w-2 h-2 bg-gold rotate-45" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contacto"
                className="inline-flex items-center gap-3 mt-10 px-8 py-4 bg-gold text-primary-foreground hover:bg-gold-light transition-all duration-300 text-sm tracking-[0.15em] uppercase font-medium group"
              >
                Solicitar Cotización
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-card/50 to-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            custom={0}
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
              ¿Listo para comenzar?
            </span>
            <h2 className="text-2xl md:text-4xl font-display font-light text-foreground mb-6">
              Descubra la pieza perfecta
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Visítenos para ver nuestra colección en persona o solicite 
              una asesoría personalizada con nuestros expertos en piedra natural.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/525650516501"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold text-primary-foreground hover:bg-gold-light transition-all duration-300 text-sm tracking-[0.15em] uppercase font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-gold/40 text-gold hover:bg-gold/10 transition-all duration-300 text-sm tracking-[0.15em] uppercase"
              >
                Ver Contacto
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default PiedraNaturalPage;
