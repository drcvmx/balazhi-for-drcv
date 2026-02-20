import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Eye,
  Layers,
  MessageCircle,
  ChevronDown,
  Check,
  Shield,
  Droplets,
  Sparkles,
  Palette,
  Wrench,
  Ban,
  Download,
} from "lucide-react";
import { productosData, ProductoBase } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ParticlesBackground from "@/components/ParticlesBackground";
import ProductGalleryModal from "@/components/ProductGalleryModal";
import ProjectGallery from "@/components/ProjectGallery";
import heroImage1 from "@/assets/hero-mobile-1.webp";
import heroImage2 from "@/assets/hero-mobile-2.webp";
import heroImage3 from "@/assets/hero-mobile-3.webp";
const collectionBanners = [heroImage1, heroImage2, heroImage3];
const CuarzoPremiumPage = () => {
  const products = productosData.cuarzo;
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const fadeUpVariants = {
    hidden: {
      opacity: 0,
      y: 60,
    },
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

      {/* ============================================
          1) HERO - IDÉNTICO AL HOME
          ============================================ */}
      <HeroDesktopCuarzo banners={collectionBanners} />
      <HeroMobileCuarzo banners={collectionBanners} />

      {/* ============================================
          2) ¿QUÉ ES EL CUARZO DE INGENIERÍA?
          ============================================ */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <img src="/images/textures/marble-statuario.jpg" alt="" className="w-full h-full object-cover" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Left: Image */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                margin: "-100px",
              }}
              variants={fadeUpVariants}
              custom={0}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="/images/products/cuarzo/cuarzo-calacatta-imperial.jpg"
                  alt="Cuarzo de ingeniería premium"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-4 -left-4 w-16 h-16 border-l-2 border-t-2 border-gold/40" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border-r-2 border-b-2 border-gold/40" />

              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-gold text-primary-foreground px-6 py-4 shadow-2xl">
                <span className="text-2xl md:text-3xl font-display font-bold">93%</span>
                <span className="block text-xs tracking-wider uppercase">Cuarzo Natural</span>
              </div>
            </motion.div>

            {/* Right: Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                margin: "-100px",
              }}
              variants={fadeUpVariants}
              custom={1}
            >
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Composición Premium</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-foreground mb-6 leading-tight">
                ¿Qué es el
                <span className="text-gold font-medium"> Cuarzo de Ingeniería?</span>
              </h2>
              <div className="w-16 h-[1px] bg-gold/40 mb-6" />

              <p className="text-muted-foreground leading-relaxed mb-6">
                El <strong className="text-foreground">cuarzo de ingeniería</strong> es un material compuesto fabricado
                con <strong className="text-foreground">93% de cristales de cuarzo natural</strong> — uno de los
                minerales más duros de la Tierra — combinados con resinas de polímero de alta calidad y pigmentos que le
                otorgan su color y patrón únicos.
              </p>

              <p className="text-muted-foreground/80 leading-relaxed mb-8">
                Este proceso de manufactura controlada permite crear superficies con
                <strong className="text-foreground"> consistencia perfecta</strong> en color y patrón, algo imposible de
                lograr con piedras naturales. El resultado: belleza predecible y rendimiento excepcional.
              </p>

              {/* Composition breakdown */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-full bg-border/30 h-3 rounded-full overflow-hidden">
                    <div className="h-full bg-gold w-[93%]" />
                  </div>
                  <span className="text-sm text-muted-foreground whitespace-nowrap">93% Cuarzo</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-full bg-border/30 h-3 rounded-full overflow-hidden">
                    <div className="h-full bg-gold/60 w-[5%]" />
                  </div>
                  <span className="text-sm text-muted-foreground whitespace-nowrap">5% Resinas</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-full bg-border/30 h-3 rounded-full overflow-hidden">
                    <div className="h-full bg-gold/40 w-[2%]" />
                  </div>
                  <span className="text-sm text-muted-foreground whitespace-nowrap">2% Pigmentos</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          3) VENTAJAS DEL CUARZO
          ============================================ */}
      <section className="py-20 md:py-28 bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            variants={fadeUpVariants}
            custom={0}
            className="text-center mb-16"
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Beneficios Exclusivos</span>
            <h2 className="text-3xl md:text-5xl font-display font-light text-foreground mb-4">
              Ventajas del Cuarzo Premium
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Descubra por qué el cuarzo de ingeniería es la elección preferida de arquitectos y diseñadores
            </p>
            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: Shield,
                title: "Extremadamente Duro",
                description:
                  "Dureza 7 en escala Mohs. Resiste rayones de cuchillos, utensilios de cocina y objetos afilados.",
              },
              {
                icon: Droplets,
                title: "No Poroso",
                description: "Superficie sellada que no absorbe líquidos. Vino, café, aceite — nada penetra ni mancha.",
              },
              {
                icon: Ban,
                title: "Antibacteriano",
                description:
                  "Sin poros donde se acumulen bacterias o moho. Certificado NSF para contacto con alimentos.",
              },
              {
                icon: Palette,
                title: "Consistencia de Color",
                description: "Cada placa es idéntica. Sin variaciones sorpresa como en piedras naturales.",
              },
              {
                icon: Sparkles,
                title: "Bajo Mantenimiento",
                description: "No requiere sellado periódico. Limpieza simple con agua y jabón neutro.",
              },
              {
                icon: Wrench,
                title: "Fácil Reparación",
                description: "Pequeños daños pueden repararse profesionalmente sin reemplazar toda la superficie.",
              },
            ].map((advantage, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.1,
                }}
                className="p-6 border border-border/50 bg-background hover:border-gold/30 transition-all duration-500 group"
              >
                <advantage.icon className="w-8 h-8 text-gold mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-display font-medium text-foreground mb-3">{advantage.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{advantage.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Galería de Proyectos */}
      <ProjectGallery 
        fixedCategory="cuarzo" 
        title={<>Proyectos con <span className="text-gradient-gold font-medium">Cuarzo Premium</span></>}
        subtitle="Descubre cómo el cuarzo de ingeniería transforma cocinas y espacios con elegancia duradera."
      />

      {/* ============================================
          4) CATÁLOGO PDF
          ============================================ */}
      <section id="productos" className="py-20 md:py-28 bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            variants={fadeUpVariants}
            custom={0}
            className="text-center mb-12"
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Catálogo Exclusivo</span>
            <h2 className="text-3xl md:text-5xl font-display font-light text-foreground mb-4">Nuestros Modelos</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Explore nuestra colección completa de cuarzo premium. Desplace para ver todos los diseños disponibles.
            </p>
            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8" />
          </motion.div>

          {/* PDF Viewer */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="max-w-5xl mx-auto"
          >
            <div className="relative border border-gold/20 bg-background/50 backdrop-blur-sm overflow-hidden shadow-2xl">
              {/* Decorative corners */}
              <div className="absolute -top-px -left-px w-8 h-8 border-l-2 border-t-2 border-gold/60" />
              <div className="absolute -top-px -right-px w-8 h-8 border-r-2 border-t-2 border-gold/60" />
              <div className="absolute -bottom-px -left-px w-8 h-8 border-l-2 border-b-2 border-gold/60" />
              <div className="absolute -bottom-px -right-px w-8 h-8 border-r-2 border-b-2 border-gold/60" />

              <div className="aspect-[3/4] md:aspect-[4/3] lg:aspect-[16/10]">
                <iframe
                  src="https://drive.google.com/file/d/1Sbji9ZNH4GRnYVosQae5TbzFCKHGrF-F/preview"
                  className="w-full h-full"
                  allow="autoplay"
                  title="Catálogo Cuarzo Premium BALAZHI"
                />
              </div>
            </div>

            {/* Download button */}
            <div className="flex justify-center mt-8">
              <a
                href="https://drive.google.com/uc?export=download&id=1Sbji9ZNH4GRnYVosQae5TbzFCKHGrF-F"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gold/10 border border-gold/40 text-gold hover:bg-gold hover:text-background transition-all duration-300 group"
              >
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                <span className="font-display tracking-wider uppercase text-sm">Descargar Catálogo PDF</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          7) BLOQUE ASPIRACIONAL
          ============================================ */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`,
          }}
        >
          <img src="/images/textures/marble-statuario.jpg" alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                margin: "-100px",
              }}
              variants={fadeUpVariants}
              custom={0}
              className="relative order-2 md:order-1"
            >
              <div className="aspect-[3/4] overflow-hidden relative">
                <img
                  src="/images/products/cuarzo/cuarzo-calacatta.jpg"
                  alt="Proyecto premium con cuarzo"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                margin: "-100px",
              }}
              variants={fadeUpVariants}
              custom={1}
              className="order-1 md:order-2"
            >
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-6 block">Calidad Certificada</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-foreground mb-8 leading-tight">
                Superficies que
                <span className="block text-gold font-medium">Perduran Generaciones</span>
              </h2>
              <div className="w-16 h-[1px] bg-gold/40 mb-8" />

              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Fabricamos el cuarzo de ingeniería, garantizando productos certificados con la más alta tecnología y
                  estándares de calidad.
                </p>

                <ul className="space-y-4">
                  {[
                    "Certificación NSF para contacto alimentario",
                    "Superficie no porosa certificada",
                    "Colores consistentes lote a lote",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground/80">
                      <span className="w-2 h-2 bg-gold rotate-45" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="/contacto"
                className="inline-flex items-center gap-3 mt-10 px-8 py-4 bg-gold text-primary-foreground hover:bg-gold-light transition-all duration-300 text-sm tracking-[0.15em] uppercase font-medium group"
              >
                Solicitar Cotización
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          8) CTA FINAL
          ============================================ */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-card/50 to-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            variants={fadeUpVariants}
            custom={0}
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">¿Listo para comenzar?</span>
            <h2 className="text-2xl md:text-4xl font-display font-light text-foreground mb-6">
              Eleve su proyecto al siguiente nivel
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Nuestros especialistas en cuarzo están listos para asesorarlo. Contáctenos para una cotización
              personalizada.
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
                href="/contacto"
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

// ============================================
// HERO DESKTOP - IDÉNTICO AL HOME
// ============================================
const HeroDesktopCuarzo = ({ banners }: { banners: string[] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners.length]);
  return (
    <section
      ref={containerRef}
      className="relative h-[650px] lg:h-[800px] xl:h-[900px] hidden md:flex items-center justify-center overflow-hidden bg-background"
    >
      <motion.div
        className="absolute inset-0"
        style={{
          y: backgroundY,
        }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={banners[currentIndex]}
            alt="Cuarzo premium"
            className="absolute inset-0 w-full h-[120%] object-cover object-center"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 1,
              ease: "easeInOut",
            }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50 z-10" />
        <div className="absolute inset-0 bg-background/30 z-10" />
      </motion.div>

      <ParticlesBackground />

      <div className="absolute bottom-32 right-20 flex gap-2 z-20 hidden lg:flex">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-gold w-8" : "bg-white/40 hover:bg-white/60"}`}
            aria-label={`Ir a slide ${index + 1}`}
          />
        ))}
      </div>

      <motion.div
        className="relative container-custom z-10 pt-20"
        style={{
          y: textY,
          opacity,
        }}
      >
        <div className="max-w-4xl">
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
          >
            <span className="inline-block px-5 py-2 border border-gold/40 text-gold text-xs font-display tracking-[0.25em] mb-8 backdrop-blur-sm bg-background/20">
              COLECCIÓN EXCLUSIVA
            </span>
          </motion.div>

          <motion.h1
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="font-display text-5xl lg:text-6xl xl:text-7xl font-medium leading-[1.1] mb-6"
          >
            <span className="block text-foreground">CUARZO PREMIUM</span>
            <span className="block text-gradient-gold mt-2">ELEGANCIA INIGUALABLE</span>
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.6,
            }}
            className="text-xl lg:text-2xl text-muted-foreground max-w-2xl mb-12 leading-relaxed font-light"
          >
            Superficies de cuarzo de la más alta calidad.
            <span className="text-gold mx-2">|</span>
            Resistencia excepcional y belleza atemporal.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.8,
            }}
            className="flex flex-row gap-5"
          >
            <a
              href="#productos"
              className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-gold text-primary-foreground font-display text-sm tracking-[0.15em] overflow-hidden transition-all duration-600"
            >
              <span className="relative z-10">VER MODELOS</span>
              <motion.div
                className="absolute inset-0 bg-gold-light"
                initial={{
                  x: "-100%",
                }}
                whileHover={{
                  x: 0,
                }}
                transition={{
                  duration: 0.4,
                }}
              />
            </a>
            <a
              href="/contacto"
              className="group inline-flex items-center justify-center gap-3 px-10 py-5 border border-gold/50 text-gold font-display text-sm tracking-[0.15em] hover:bg-gold/10 hover:border-gold transition-all duration-600 backdrop-blur-sm"
            >
              SOLICITAR COTIZACIÓN
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 1.5,
          duration: 0.8,
        }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
      >
        <a
          href="#que-es"
          className="flex flex-col items-center gap-3 text-muted-foreground hover:text-gold transition-colors duration-600 group"
        >
          <span className="text-[10px] tracking-[0.3em] font-display uppercase">Descubrir más</span>
          <motion.div
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ChevronDown size={24} className="text-gold/70 group-hover:text-gold transition-colors" />
          </motion.div>
        </a>
      </motion.div>

      <div className="absolute top-0 right-16 w-px h-full bg-gradient-to-b from-transparent via-gold/20 to-transparent hidden lg:block" />
      <div className="absolute top-0 right-32 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent hidden lg:block" />

      <motion.div
        className="absolute bottom-20 right-20 hidden lg:block"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 1.2,
        }}
      >
        <div className="w-24 h-24 border border-gold/20 relative">
          <div className="absolute -top-px -left-px w-4 h-px bg-gold" />
          <div className="absolute -top-px -left-px w-px h-4 bg-gold" />
          <div className="absolute -bottom-px -right-px w-4 h-px bg-gold" />
          <div className="absolute -bottom-px -right-px w-px h-4 bg-gold" />
        </div>
      </motion.div>
    </section>
  );
};

// ============================================
// HERO MOBILE
// ============================================
const HeroMobileCuarzo = ({ banners }: { banners: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners.length]);
  return (
    <section
      className="relative md:hidden w-full overflow-hidden bg-background"
      style={{
        aspectRatio: "9/16",
        maxHeight: "85vh",
      }}
    >
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={banners[currentIndex]}
            alt="Cuarzo premium"
            className="absolute inset-0 w-full h-full object-cover object-center"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.8,
              ease: "easeInOut",
            }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-background/20 z-10" />
      </div>

      {banners.length > 1 && (
        <div className="absolute bottom-[220px] left-5 flex gap-2 z-20">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-gold w-6" : "bg-white/40"}`}
              aria-label={`Ir a slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      <div className="absolute inset-0 flex flex-col justify-end pb-8 px-5 z-20">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.2,
          }}
          className="mb-4"
        >
          <span className="inline-block px-4 py-1.5 border border-gold/50 text-gold text-[10px] font-display tracking-[0.2em] backdrop-blur-sm bg-background/30">
            COLECCIÓN EXCLUSIVA
          </span>
        </motion.div>

        <motion.h1
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          className="font-display text-3xl font-medium leading-[1.15] mb-3"
        >
          <span className="block text-foreground">CUARZO PREMIUM</span>
          <span className="block text-gradient-gold">ELEGANCIA INIGUALABLE</span>
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.4,
          }}
          className="text-sm text-muted-foreground mb-6 leading-relaxed font-light"
        >
          Superficies de cuarzo de la más alta calidad con resistencia excepcional.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.5,
          }}
          className="flex flex-col gap-3"
        >
          <a
            href="#productos"
            className="w-full inline-flex items-center justify-center py-4 bg-gold text-primary-foreground font-display text-sm tracking-[0.12em] active:scale-[0.98] transition-transform"
          >
            VER MODELOS
          </a>
          <a
            href="/contacto"
            className="w-full inline-flex items-center justify-center py-4 border border-gold/60 text-gold font-display text-sm tracking-[0.12em] backdrop-blur-sm bg-background/20 active:bg-gold/10 transition-colors"
          >
            SOLICITAR COTIZACIÓN
          </a>
        </motion.div>
      </div>
    </section>
  );
};

// ============================================
// PRODUCT CARD COMPONENT
// ============================================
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
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: "-50px",
      }}
      transition={{
        delay: index * 0.15,
        duration: 0.6,
      }}
      className="group bg-card border border-border/50 hover:border-gold/30 transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={product.imagen}
          alt={product.nombre}
          className={`w-full h-full object-cover transition-transform duration-700 ${isHovered ? "scale-110" : "scale-100"}`}
        />
        <div
          className={`absolute inset-0 bg-background/40 transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"}`}
        />

        <div className="absolute top-4 left-4">
          <span className="bg-gold text-primary-foreground text-xs font-medium tracking-wider px-3 py-1.5 uppercase">
            {product.caracteristicas[0]}
          </span>
        </div>

        <div
          className={`absolute top-4 right-4 flex flex-col gap-2 transition-all duration-500 ${isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}`}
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
            Ver Colores
          </button>
          <a
            href="/contacto"
            className="w-full py-4 mt-2 bg-gold text-primary-foreground text-xs tracking-[0.15em] uppercase font-medium text-center hover:bg-gold-light transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Cotizar Ahora
          </a>
        </div>
      </div>
    </motion.article>
  );
};
export default CuarzoPremiumPage;
