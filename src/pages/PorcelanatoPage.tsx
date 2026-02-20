import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Eye, Layers, MessageCircle } from "lucide-react";
import { productosData, ProductoBase } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CollectionHeroDesktop from "@/components/CollectionHeroDesktop";
import CollectionHeroMobile from "@/components/CollectionHeroMobile";
import ProductGalleryModal from "@/components/ProductGalleryModal";
import ProjectGallery from "@/components/ProjectGallery";
import heroImage1 from "@/assets/hero-mobile-1.webp";
import heroImage2 from "@/assets/hero-mobile-2.webp";
import heroImage3 from "@/assets/hero-mobile-3.webp";

const collectionBanners = [heroImage1, heroImage2, heroImage3];

const PorcelanatoPage = () => {
  const products = productosData.porcelanato;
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
        ease: "easeOut" as const,
      },
    }),
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* HERO */}
      <CollectionHeroDesktop
        title="PORCELANATO"
        titleHighlight="DISEÑO ITALIANO"
        subtitle="Pisos y revestimientos de porcelanato premium. La perfecta combinación de estética sofisticada y máxima durabilidad."
        badge="COLECCIÓN IMPORTADA"
        banners={collectionBanners}
        ctaText="VER MODELOS"
        ctaHref="#productos"
        secondaryCtaText="SOLICITAR COTIZACIÓN"
        secondaryCtaHref="#contacto"
      />
      <CollectionHeroMobile
        title="PORCELANATO"
        titleHighlight="DISEÑO ITALIANO"
        subtitle="Pisos y revestimientos de porcelanato premium con máxima durabilidad."
        badge="COLECCIÓN IMPORTADA"
        banners={collectionBanners}
        ctaText="VER MODELOS"
        ctaHref="#productos"
        secondaryCtaText="COTIZAR"
        secondaryCtaHref="#contacto"
      />

      {/* INTRO EDITORIAL */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <img src="/images/textures/marble-calacatta.jpg" alt="" className="w-full h-full object-cover" />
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
                  src="/images/products/porcelanato/porcelanato-saint-laurent.jpg"
                  alt="Porcelanato en arquitectura"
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
                <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Tecnología Cerámica</span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-foreground mb-6 leading-tight">
                  Porcelanato de
                  <span className="text-gold font-medium"> Alta Definición</span>
                </h2>
                <div className="w-16 h-[1px] bg-gold/40 mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  El porcelanato representa la evolución más avanzada en revestimientos cerámicos. Fabricado con
                  tecnología de última generación, ofrece reproducciones hiperrealistas de mármoles y piedras naturales.
                </p>
                <p className="text-muted-foreground/80 leading-relaxed text-sm">
                  Alta resistencia al tráfico, absorción de agua prácticamente nula y facilidad de mantenimiento. Ideal
                  para proyectos residenciales y comerciales.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Galería de Proyectos */}
      <ProjectGallery 
        fixedCategory="porcelanato" 
        title={<>Proyectos con <span className="text-gradient-gold font-medium">Porcelanato</span></>}
        subtitle="Pisos y muros que transforman espacios con elegancia y durabilidad excepcional."
      />

      {/* CATÁLOGO PDF */}
      <section id="productos" className="py-20 md:py-28 bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            custom={0}
            className="text-center mb-16"
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Catálogo Importado</span>
            <h2 className="text-3xl md:text-5xl font-display font-light text-foreground mb-4">Nuestros Modelos</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Porcelanatos importados de las mejores fábricas italianas y españolas.
            </p>
            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8" />
          </motion.div>

          {/* PDF Viewer */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            <div className="relative border border-gold/20 bg-card/30 p-2 md:p-4">
              {/* Decorative corners */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-l-2 border-t-2 border-gold/60" />
              <div className="absolute -top-2 -right-2 w-8 h-8 border-r-2 border-t-2 border-gold/60" />
              <div className="absolute -bottom-2 -left-2 w-8 h-8 border-l-2 border-b-2 border-gold/60" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-r-2 border-b-2 border-gold/60" />

              <iframe
                src="https://drive.google.com/file/d/1bNGIdJVBcm4BFAQNFSEEcf-_V88lIyNt/preview"
                className="w-full h-[500px] md:h-[700px] lg:h-[800px]"
                allow="autoplay"
                title="Catálogo Porcelanato BALAZHI"
              />
            </div>

            {/* Download button */}
            <div className="flex justify-center mt-8">
              <a
                href="https://drive.google.com/uc?export=download&id=1bNGIdJVBcm4BFAQNFSEEcf-_V88lIyNt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-primary-foreground hover:bg-gold-light transition-all duration-300 text-sm tracking-[0.15em] uppercase font-medium group"
              >
                <Download className="w-4 h-4" />
                Descargar Catálogo PDF
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BLOQUE ASPIRACIONAL */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0" style={{ transform: `translateY(${scrollY * 0.1}px)` }}>
          <img src="/images/textures/marble-emperador.jpg" alt="" className="w-full h-full object-cover opacity-20" />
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
                  src="/images/products/porcelanato/porcelanato-aristo-rey.jpg"
                  alt="Proyecto con porcelanato"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 md:bottom-8 md:-right-8 bg-gold text-primary-foreground px-6 py-4 shadow-2xl">
                <span className="text-3xl md:text-4xl font-display font-bold">PEI 5</span>
                <span className="block text-xs tracking-wider uppercase">Alto Tráfico</span>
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
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-6 block">Versatilidad Total</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-foreground mb-8 leading-tight">
                Para Interiores
                <span className="block text-gold font-medium">y Exteriores</span>
              </h2>
              <div className="w-16 h-[1px] bg-gold/40 mb-8" />

              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Nuestros porcelanatos están diseñados para resistir las condiciones más exigentes, desde zonas de alto
                  tráfico comercial hasta aplicaciones en exteriores con exposición directa al sol.
                </p>

                <ul className="space-y-4">
                  {[
                    "Resistencia PEI 4 y PEI 5",
                    "Apto para exteriores (antideslizante)",
                    "Formatos chicos disponibles",
                    "Instalación continua sin juntas visibles",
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
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">¿Listo para comenzar?</span>
            <h2 className="text-2xl md:text-4xl font-display font-light text-foreground mb-6">
              Transforme sus espacios hoy
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Contáctenos para conocer nuestra disponibilidad y obtener una cotización personalizada para su proyecto.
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

interface ProductCardProps {
  product: ProductoBase;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  // Generate gallery images - use product galeria or fallback to main image
  const galleryImages = product.galeria || [
    product.imagen,
    product.imagen,
    product.imagen,
    product.imagen,
    product.imagen,
  ];

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="group bg-card border border-border/50 hover:border-gold/30 transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={product.imagen}
          alt={product.nombre}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? "scale-110" : "scale-100"
          }`}
        />
        <div
          className={`absolute inset-0 bg-background/40 transition-opacity duration-500 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="absolute top-4 left-4">
          <span className="bg-gold text-primary-foreground text-xs font-medium tracking-wider px-3 py-1.5 uppercase">
            {product.caracteristicas[0]}
          </span>
        </div>

        <div
          className={`absolute top-4 right-4 flex flex-col gap-2 transition-all duration-500 ${
            isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
          }`}
        >
          <button
            onClick={() => setIsGalleryOpen(true)}
            className="w-10 h-10 bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-gold transition-colors"
            title="Ver galería"
          >
            <Eye className="w-4 h-4 text-background" />
          </button>
          <button className="w-10 h-10 bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-gold transition-colors">
            <Layers className="w-4 h-4 text-background" />
          </button>
        </div>

        <ProductGalleryModal
          isOpen={isGalleryOpen}
          onClose={() => setIsGalleryOpen(false)}
          productName={product.nombre}
          images={galleryImages}
        />
      </div>

      <div className="p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-display font-medium text-foreground mb-4 group-hover:text-gold transition-colors">
          {product.nombre}
        </h3>

        <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-border/50">
          <div>
            <span className="text-muted-foreground/60 text-xs tracking-wider uppercase block mb-1">Medida</span>
            <span className="text-muted-foreground text-sm">{product.medida}</span>
          </div>
          <div>
            <span className="text-muted-foreground/60 text-xs tracking-wider uppercase block mb-1">Acabado</span>
            <span className="text-muted-foreground text-sm">{product.acabado}</span>
          </div>
          <div>
            <span className="text-muted-foreground/60 text-xs tracking-wider uppercase block mb-1">Grosor</span>
            <span className="text-muted-foreground text-sm">{product.grosor}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {product.caracteristicas.map((feat, i) => (
            <span key={i} className="text-xs text-gold/80 bg-gold/10 px-3 py-1 border border-gold/20">
              {feat}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="flex-1 min-w-[120px] py-3 text-xs tracking-[0.1em] uppercase text-muted-foreground hover:text-gold border border-border hover:border-gold/40 transition-all duration-300">
            Ver Aplicación
          </button>
          <button className="flex-1 min-w-[120px] py-3 text-xs tracking-[0.1em] uppercase text-muted-foreground hover:text-gold border border-border hover:border-gold/40 transition-all duration-300">
            Ver Formatos
          </button>
          <a
            href="#contacto"
            className="w-full py-3.5 text-xs tracking-[0.15em] uppercase bg-gold text-primary-foreground hover:bg-gold-light transition-all duration-300 text-center font-medium flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Cotizar Ahora
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export default PorcelanatoPage;
