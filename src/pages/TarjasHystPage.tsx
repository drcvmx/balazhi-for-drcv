import { useEffect, useState, useRef } from "react";
import tarjaHeroImg from "@/assets/tarja-hero.png";
import tarjaHystNegro from "@/assets/tarja-hyst-negro.png";
import tarjaHystBlanco from "@/assets/tarja-hyst-blanco.png";
import tarjaInstalacionTipos from "@/assets/tarja-instalacion-tipos.png";
import tarjaHystBlancaGrifo from "@/assets/tarja-hyst-blanca-grifo.png";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Eye,
  MessageCircle,
  ChevronDown,
  Check,
  Shield,
  Droplets,
  Sparkles,
  Zap,
  ThermometerSun,
  Wrench,
  Download,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ParticlesBackground from "@/components/ParticlesBackground";
import ProductGalleryModal from "@/components/ProductGalleryModal";
import { Helmet } from "react-helmet";
import ProjectGallery from "@/components/ProjectGallery";
import heroImage1 from "@/assets/hero-mobile-1.webp";
import heroImage2 from "@/assets/hero-mobile-2.webp";
import heroImage3 from "@/assets/hero-mobile-3.webp";
const collectionBanners = [heroImage1, heroImage2, heroImage3];

// Modelo de tarja con especificaciones
interface TarjaModel {
  id: string;
  nombre: string;
  medidas: string;
  colores: string[];
  material: string;
  aplicacion: string;
  incluye: string;
  imagen: string;
}
const tarjasModelos: TarjaModel[] = [
  {
    id: "hyst-6845ch",
    nombre: "HYST-6845CH",
    medidas: "680 × 450 × 200 mm",
    colores: ["Negro", "Blanco"],
    material: "80% Cuarzo 20% Resina",
    aplicacion: "Submontar y sobre poner",
    incluye: "Contracanasta de acero inoxidable y cespol",
    imagen: tarjaHystNegro,
  },
  {
    id: "hyst-7946g",
    nombre: "HYST-7946G",
    medidas: "790 × 460 × 230 mm",
    colores: ["Negro", "Blanco"],
    material: "80% Cuarzo 20% Resina",
    aplicacion: "Submontar y sobre poner",
    incluye: "Contracanasta de acero inoxidable y cespol",
    imagen: tarjaHystBlanco,
  },
];
const TarjasHystPage = () => {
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
    <>
      <Helmet>
        <title>Tarjas HYST - Cuarzo Premium | Balázhi Stone</title>
        <meta
          name="description"
          content="Tarjas HYST de cuarzo premium. Diseño excepcional, durabilidad superior y acabados impecables para cocinas de lujo."
        />
        <meta
          name="keywords"
          content="tarjas HYST, tarjas cuarzo, lavabos premium, kitchen sinks, tarjas cocina lujo"
        />
      </Helmet>

      <div className="min-h-screen bg-background overflow-x-hidden">
        <Navbar />

        {/* ============================================
            1) HERO SECTION
            ============================================ */}
        <HeroDesktopTarjas banners={collectionBanners} />
        <HeroMobileTarjas banners={collectionBanners} />

        {/* ============================================
            2) ¿QUÉ ES HYST?
            ============================================ */}
        <section className="py-20 md:py-32 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03]">
            <img src="/images/textures/marble-calacatta.jpg" alt="" className="w-full h-full object-cover" />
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
                  <img src={tarjaHeroImg} alt="Tarjas HYST de cuarzo premium" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -top-4 -left-4 w-16 h-16 border-l-2 border-t-2 border-gold/40" />
                <div className="absolute -bottom-4 -right-4 w-16 h-16 border-r-2 border-b-2 border-gold/40" />

                {/* Floating badge */}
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
                <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Tecnología Premium</span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-foreground mb-6 leading-tight">
                  ¿Qué es
                  <span className="text-gold font-medium"> HYST?</span>
                </h2>
                <div className="w-16 h-[1px] bg-gold/40 mb-6" />

                <p className="text-muted-foreground leading-relaxed mb-6">
                  <strong className="text-foreground">HYST</strong> es la línea premium de tarjas fabricadas con{" "}
                  <strong className="text-foreground">cuarzo de ingeniería de alta densidad</strong>. Cada tarja es
                  moldeada en una sola pieza utilizando tecnología de compresión avanzada y cuarzo natural de primera
                  calidad (80% de cuarzo y 20% resinas).
                </p>

                <p className="text-muted-foreground/80 leading-relaxed mb-8">
                  A diferencia de las tarjas de acero inoxidable o cerámica tradicionales, HYST combina la{" "}
                  <strong className="text-foreground">resistencia extrema del cuarzo</strong> con una{" "}
                  <strong className="text-foreground">estética refinada</strong>, creando tarjas que son prácticamente
                  indestructibles y mantienen su belleza por décadas.
                </p>

                {/* Key features */}
                <div className="space-y-4">
                  {[
                    "Fabricación de una sola pieza (sin juntas)",
                    "80% de cuarzo y 20% resinas",
                    "Superficie no porosa e higiénica",
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-gold" />
                      </div>
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============================================
            3) BENEFICIOS DE TARJAS DE CUARZO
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
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Superioridad Comprobada</span>
              <h2 className="text-3xl md:text-5xl font-display font-light text-foreground mb-4">
                Beneficios de las Tarjas HYST
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Por qué las tarjas de cuarzo HYST superan a acero inoxidable, cerámica y granito
              </p>
              <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8" />
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                {
                  icon: Shield,
                  title: "Ultra Resistente",
                  description:
                    "Soporta golpes, rayones y objetos pesados sin dañarse. Dureza 7 en escala Mohs, superior al acero.",
                  vs: "vs. Acero que se abolla fácilmente",
                },
                {
                  icon: Droplets,
                  title: "No Porosa",
                  description:
                    "No absorbe líquidos, manchas ni olores. La superficie sellada previene el crecimiento bacteriano.",
                  vs: "vs. Granito que requiere sellado constante",
                },
                {
                  icon: ThermometerSun,
                  title: "Resistente al Calor",
                  description: "Soporta ollas calientes hasta 150°C. No se agrieta con cambios bruscos de temperatura.",
                  vs: "vs. Acrílico que se derrite con calor",
                },
                {
                  icon: Sparkles,
                  title: "Silenciosa",
                  description:
                    "Absorbe el sonido del agua y utensilios. Reduce significativamente el ruido vs acero inoxidable.",
                  vs: "vs. Acero ruidoso y metálico",
                },
                {
                  icon: Zap,
                  title: "Sin Juntas",
                  description: "Fabricada en una sola pieza. No hay juntas donde se acumule suciedad o bacterias.",
                  vs: "vs. Cerámica con juntas problemáticas",
                },
                {
                  icon: Wrench,
                  title: "Bajo Mantenimiento",
                  description: "Limpieza simple con agua y jabón. No necesita pulido, sellado ni productos especiales.",
                  vs: "vs. Granito que necesita sellado anual",
                },
              ].map((benefit, index) => (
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
                  <benefit.icon className="w-8 h-8 text-gold mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-display font-medium text-foreground mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{benefit.description}</p>
                  <p className="text-xs text-gold/70 italic border-t border-border/30 pt-3">{benefit.vs}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================
            4) COMPARATIVA: HYST vs OTROS MATERIALES
            ============================================ */}
        <section className="py-20 md:py-28 relative overflow-hidden">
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
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Tabla Comparativa</span>
              <h2 className="text-3xl md:text-5xl font-display font-light text-foreground mb-4">
                HYST vs Otros Materiales
              </h2>
              <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8" />
            </motion.div>

            <motion.div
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
              }}
              className="max-w-5xl mx-auto overflow-x-auto"
            >
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gold/30">
                    <th className="text-left py-4 px-4 text-muted-foreground text-sm font-normal">Característica</th>
                    <th className="py-4 px-4 text-gold font-display font-medium">HYST Cuarzo</th>
                    <th className="py-4 px-4 text-muted-foreground/60 font-display">Acero Inoxidable</th>
                    <th className="py-4 px-4 text-muted-foreground/60 font-display">Cerámica</th>
                    <th className="py-4 px-4 text-muted-foreground/60 font-display">Granito</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Resistencia a rayones", "★★★★★", "★★★☆☆", "★★☆☆☆", "★★★★☆"],
                    ["Resistencia a manchas", "★★★★★", "★★★★☆", "★★★☆☆", "★★☆☆☆"],
                    ["Resistencia al calor", "★★★★☆", "★★★★★", "★★★☆☆", "★★★★☆"],
                    ["Nivel de ruido", "★★★★★ Silencioso", "★☆☆☆☆ Ruidoso", "★★★★☆", "★★★☆☆"],
                    ["Mantenimiento", "★★★★★ Mínimo", "★★★★☆", "★★☆☆☆", "★★☆☆☆ Alto"],
                    ["Durabilidad", "10+ años", "15-20 años", "10-15 años", "15-20 años"],
                    ["Precio relativo", "$$$", "$$", "$$$", "$$$"],
                  ].map((row, index) => (
                    <tr key={index} className="border-b border-border/30 hover:bg-card/50 transition-colors">
                      <td className="py-4 px-4 text-muted-foreground text-sm">{row[0]}</td>
                      <td className="py-4 px-4 text-center text-gold font-medium">{row[1]}</td>
                      <td className="py-4 px-4 text-center text-muted-foreground/60">{row[2]}</td>
                      <td className="py-4 px-4 text-center text-muted-foreground/60">{row[3]}</td>
                      <td className="py-4 px-4 text-center text-muted-foreground/60">{row[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        </section>

        {/* Galería de Proyectos */}
        <ProjectGallery 
          fixedCategory="tarjas" 
          title={<>Proyectos con <span className="text-gradient-gold font-medium">Tarjas HYST</span></>}
          subtitle="Inspiración para tu cocina con nuestras tarjas de granito compuesto premium."
        />

        {/* ============================================
            5) CATÁLOGO PDF
            ============================================ */}
        <section id="modelos" className="py-20 md:py-28 bg-card/50">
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
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Catálogo Premium</span>
              <h2 className="text-3xl md:text-5xl font-display font-light text-foreground mb-4">
                Modelos HYST Disponibles
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Explore nuestra colección completa de tarjas HYST. Desplace para ver todos los modelos disponibles.
              </p>
              <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8" />
            </motion.div>

            {/* PDF Viewer */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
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
                    src="https://drive.google.com/file/d/1e6S7Ge9qFKujf9tN9U5AdS0mpj56Rrvq/preview"
                    className="w-full h-full"
                    allow="autoplay"
                    title="Catálogo Tarjas HYST BALAZHI"
                  />
                </div>
              </div>

              {/* Download button */}
              <div className="flex justify-center mt-8">
                <a
                  href="https://drive.google.com/uc?export=download&id=1e6S7Ge9qFKujf9tN9U5AdS0mpj56Rrvq"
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
            6) INSTALACIÓN Y CUIDADOS
            ============================================ */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center max-w-6xl mx-auto">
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
                className="relative order-2 md:order-1"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={tarjaHystBlancaGrifo}
                    alt="Tarja HYST blanca con grifo dorado"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-4 -right-4 w-16 h-16 border-r-2 border-t-2 border-gold/40" />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 border-l-2 border-b-2 border-gold/40" />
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
                className="order-1 md:order-2"
              >
                <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Instalación Profesional</span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-foreground mb-6 leading-tight">
                  Instalación y<span className="text-gold font-medium"> Mantenimiento</span>
                </h2>
                <div className="w-16 h-[1px] bg-gold/40 mb-6" />

                <div className="space-y-6 mb-8">
                  <div className="border-l-2 border-gold pl-4">
                    <h4 className="font-display font-medium text-foreground mb-2">Instalación</h4>
                    <p className="text-sm text-muted-foreground">
                      Requiere instalación profesional. El peso del cuarzo (más de 12kg) necesita soporte adecuado.
                      Incluye sellado perimetral con silicón premium.
                    </p>
                  </div>

                  <div className="border-l-2 border-gold/60 pl-4">
                    <h4 className="font-display font-medium text-foreground mb-2">Limpieza Diaria</h4>
                    <p className="text-sm text-muted-foreground">
                      Agua tibia y jabón neutro. Secar con paño suave. No usar productos abrasivos ni esponjas
                      metálicas.
                    </p>
                  </div>

                  <div className="border-l-2 border-gold/40 pl-4">
                    <h4 className="font-display font-medium text-foreground mb-2">Recomendaciones</h4>
                    <p className="text-sm text-muted-foreground">
                      Evitar dejar agua estancada por períodos largos. No usar limpiadores con cloro o ácidos fuertes.
                      Use rejilla protectora para objetos pesados.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============================================
            7) TIPOS DE INSTALACIÓN
            ============================================ */}
        <section className="py-20 md:py-32 relative overflow-hidden bg-card/50">
          <div
            className="absolute inset-0"
            style={{
              transform: `translateY(${scrollY * 0.1}px)`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              custom={0}
              className="text-center mb-12 md:mb-16"
            >
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Versatilidad Premium</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-foreground mb-4">
                Tipos de <span className="text-gold font-medium">Instalación</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Adaptamos cada tarja HYST a tu proyecto con dos opciones de montaje profesional
              </p>
              <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariants}
              custom={1}
              className="max-w-5xl mx-auto"
            >
              <img
                src={tarjaInstalacionTipos}
                alt="Tipos de instalación HYST - Submontar y Sobre poner"
                className="w-full h-auto rounded-lg"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              custom={2}
              className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto"
            >
              <div className="text-center p-6 border border-gold/20 bg-card/50 backdrop-blur-sm">
                <h3 className="text-xl font-display text-foreground mb-3">Submontar</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Instalación bajo la cubierta para un acabado continuo y elegante. Ideal para superficies de piedra o
                  cuarzo.
                </p>
              </div>
              <div className="text-center p-6 border border-gold/20 bg-card/50 backdrop-blur-sm">
                <h3 className="text-xl font-display text-foreground mb-3">Sobre poner</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Instalación sobre la cubierta, práctica y versátil. Compatible con cualquier tipo de encimera.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              custom={3}
              className="text-center mt-12"
            >
              <a
                href="/contacto"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-primary-foreground hover:bg-gold-light transition-all duration-300 text-sm tracking-[0.15em] uppercase font-medium group"
              >
                Solicitar Asesoría
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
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
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
                ¿Listo para transformar tu cocina?
              </span>
              <h2 className="text-2xl md:text-4xl font-display font-light text-foreground mb-6">
                Agenda una visita a nuestro showroom
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto mb-8">
                Conoce las tarjas HYST en persona y descubre por qué son la mejor inversión para tu cocina de lujo.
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
    </>
  );
};

// ============================================
// HERO DESKTOP
// ============================================
const HeroDesktopTarjas = ({ banners }: { banners: string[] }) => {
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
            alt="Tarjas HYST premium"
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
              TARJAS DE CUARZO PREMIUM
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
            <span className="block text-foreground">TARJAS HYST</span>
            <span className="block text-gradient-gold mt-2">CUARZO DE ÉLITE</span>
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
            Diseño excepcional, durabilidad superior y acabados impecables.
            <span className="text-gold mx-2">|</span>
            La mejor inversión para cocinas de lujo.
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
              href="#modelos"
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
const HeroMobileTarjas = ({ banners }: { banners: string[] }) => {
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
            alt="Tarjas HYST premium"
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
            TARJAS DE CUARZO PREMIUM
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
          <span className="block text-foreground">TARJAS HYST</span>
          <span className="block text-gradient-gold">CUARZO DE ÉLITE</span>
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
          Diseño excepcional, durabilidad superior y acabados impecables para cocinas de lujo.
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
            href="#modelos"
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
// TARJA CARD COMPONENT
// ============================================
interface TarjaCardProps {
  tarja: TarjaModel;
  index: number;
}
const TarjaCard = ({ tarja, index }: TarjaCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  // Generate gallery images - use tarja imagen repeated as fallback
  const galleryImages = [tarja.imagen, tarja.imagen, tarja.imagen, tarja.imagen, tarja.imagen];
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
          src={tarja.imagen}
          alt={tarja.nombre}
          className={`w-full h-full object-cover transition-transform duration-700 ${isHovered ? "scale-110" : "scale-100"}`}
        />
        <div
          className={`absolute inset-0 bg-background/40 transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"}`}
        />

        {/* Color badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {tarja.colores.map((color, i) => (
            <span
              key={i}
              className={`text-xs font-medium tracking-wider px-3 py-1.5 uppercase ${color.toLowerCase() === "negro" ? "bg-black text-white" : "bg-white text-black border border-border"}`}
            >
              {color}
            </span>
          ))}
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
        </div>

        <ProductGalleryModal
          isOpen={isGalleryOpen}
          onClose={() => setIsGalleryOpen(false)}
          productName={tarja.nombre}
          images={galleryImages}
        />
      </div>

      <div className="p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-display font-medium text-foreground mb-4 group-hover:text-gold transition-colors">
          {tarja.nombre}
        </h3>

        {/* Specs Grid */}
        <div className="space-y-3 mb-6 pb-6 border-b border-border/50">
          <div className="flex justify-between items-start">
            <span className="text-muted-foreground/60 text-xs tracking-wider uppercase">Medida</span>
            <span className="text-foreground text-sm font-medium text-right">{tarja.medidas}</span>
          </div>
          <div className="flex justify-between items-start">
            <span className="text-muted-foreground/60 text-xs tracking-wider uppercase">Material</span>
            <span className="text-foreground text-sm font-medium text-right">{tarja.material}</span>
          </div>
          <div className="flex justify-between items-start">
            <span className="text-muted-foreground/60 text-xs tracking-wider uppercase">Aplicación</span>
            <span className="text-foreground text-sm font-medium text-right">{tarja.aplicacion}</span>
          </div>
        </div>

        {/* Incluye */}
        <div className="mb-6 p-4 bg-gold/5 border border-gold/20">
          <span className="text-muted-foreground/60 text-xs tracking-wider uppercase block mb-2">Incluye</span>
          <p className="text-sm text-foreground">{tarja.incluye}</p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <a
            href="/contacto"
            className="w-full py-4 bg-gold text-primary-foreground text-xs tracking-[0.15em] uppercase font-medium text-center hover:bg-gold-light transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Cotizar Ahora
          </a>
        </div>
      </div>
    </motion.article>
  );
};
export default TarjasHystPage;
