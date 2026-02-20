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
  Thermometer,
  Droplets,
  Sun,
  Palette,
  ArrowDownUp,
  Award,
  ShieldCheck,
  Leaf,
  Footprints,
  Waves,
  FlaskConical,
  Flame,
  Gem,
  Download,
} from "lucide-react";
import { productosData, ProductoBase } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ParticlesBackground from "@/components/ParticlesBackground";
import ProjectGallery from "@/components/ProjectGallery";
import ProductGalleryModal from "@/components/ProductGalleryModal";
import heroImage1 from "@/assets/hero-mobile-1.webp";
import heroImage2 from "@/assets/hero-mobile-2.webp";
import heroImage3 from "@/assets/hero-mobile-3.webp";
const piedraSinterizadaHero = "/images/gallery/piedra-sinterizada/ps-escalera-espiral-calacatta.jpg";
const collectionBanners = [heroImage1, heroImage2, heroImage3];
const PiedraSinterizadaPage = () => {
  const products = productosData.piedraSinterizada;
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
          1) HERO IDÉNTICO AL HOME - DESKTOP
          ============================================ */}
      <HeroDesktopSinterizada banners={collectionBanners} />
      <HeroMobileSinterizada banners={collectionBanners} />

      {/* ============================================
          2) ¿QUÉ ES LA PIEDRA SINTERIZADA?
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
                <img
                  src={piedraSinterizadaHero}
                  alt="Piedra Sinterizada - Material de alta tecnología"
                  className="w-full h-full object-cover"
                />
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
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Tecnología de Vanguardia</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-foreground mb-6 leading-tight">
                ¿Qué es la
                <span className="text-gold font-medium"> Piedra Sinterizada?</span>
              </h2>
              <div className="w-16 h-[1px] bg-gold/40 mb-6" />

              <p className="text-muted-foreground leading-relaxed mb-8">
                También conocida como piedra tecnológica, la piedra sinterizada es un material de última generación
                fabricado a partir de minerales 100% naturales, compactados a altas presiones y temperaturas para lograr
                una superficie ultra resistente. Este proceso da como resultado un producto que evoluciona al
                porcelanato tradicional y los cerámicos, integrando tecnología avanzada en su fabricación. Además,
                mediante nuestro sistema de impresión digital de alta definición, logramos diseños que replican con gran
                precisión la belleza de las piedras naturales, ofreciendo un acabado estético superior.
              </p>

              {/* Key stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 border border-gold/20 bg-card/30">
                  <span className="text-2xl font-display font-bold text-gold">0.2%</span>
                  <span className="block text-xs text-muted-foreground mt-1">Porosidad</span>
                </div>
                <div className="text-center p-4 border border-gold/20 bg-card/30">
                  <span className="text-2xl font-display font-bold text-gold">+</span>
                  <span className="block text-xs text-muted-foreground mt-1">Resistencia a rayaduras</span>
                </div>
                <div className="text-center p-4 border border-gold/20 bg-card/30">
                  <span className="text-2xl font-display font-bold text-gold">0</span>
                  <span className="block text-xs text-muted-foreground mt-1">Años de mantenimiento</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          3) VENTAJAS VS OTROS MATERIALES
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
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Comparativa</span>
            <h2 className="text-3xl md:text-5xl font-display font-light text-foreground mb-4">
              ¿Por qué elegir Piedra Sinterizada?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Supera al mármol, cuarzo y porcelanato en las características que más importan
            </p>
            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8" />
          </motion.div>

          {/* Comparison Grid */}
          <div className="max-w-6xl mx-auto">
            {/* Advantages Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {[
                {
                  icon: Shield,
                  title: "Resistente a Rayaduras",
                },
                {
                  icon: Palette,
                  title: "Colores Ultra-Naturales",
                },
                {
                  icon: Droplets,
                  title: "Resistente a las manchas y corrosión",
                },
                {
                  icon: ArrowDownUp,
                  title: "Resistente a la presión",
                },
                {
                  icon: Sun,
                  title: "Resistente a rayos UV, no se decolora",
                },
                {
                  icon: Award,
                  title: "Certificación NSF, Food grade surface",
                },
                {
                  icon: ShieldCheck,
                  title: "Antibacteriano y Bacteriostático",
                },
                {
                  icon: Leaf,
                  title: "Cero Metanol",
                },
                {
                  icon: Footprints,
                  title: "Antiderrapante",
                },
                {
                  icon: Thermometer,
                  title: "Resistente al shock térmico",
                },
                {
                  icon: Waves,
                  title: "Tasa de absorción de agua ≤0.02%, Permeabilidad cero",
                },
                {
                  icon: FlaskConical,
                  title: "Grado GA, Resistente a ácidos y álcalis",
                },
                {
                  icon: Flame,
                  title: "Resistente a fuego y altas temperaturas",
                },
                {
                  icon: Gem,
                  title: "Dureza grado 6 Mohs, alta dureza y resistencia al desgaste",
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
                    delay: index * 0.05,
                  }}
                  className="p-5 border border-border/50 bg-background hover:border-gold/30 transition-all duration-500 group flex flex-col items-center text-center"
                >
                  <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                    <advantage.icon className="w-7 h-7 text-gold group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-sm font-display font-medium text-foreground leading-tight">{advantage.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          5) TECNOLOGÍAS PROPIAS - BALTECH PRO™
          ============================================ */}
      <section className="py-20 md:py-32 bg-card/50 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center max-w-6xl mx-auto">
            {/* Left: Technology Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                margin: "-100px",
              }}
              variants={fadeUpVariants}
              custom={0}
            >
              <div className="inline-block px-4 py-2 bg-gold/10 border border-gold/30 mb-6">
                <span className="text-gold text-sm tracking-[0.2em] uppercase font-display">Tecnología Exclusiva</span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-foreground mb-6 leading-tight">
                BalTech Pro™
              </h2>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Tecnología exclusiva de <strong className="text-foreground">BALAZHI STONE</strong> que da vida a cada
                placa.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-6">
                BalTech Pro™ incorpora acabados en <strong className="text-gold">3D con relieve real</strong>, creando
                superficies con textura, profundidad y carácter.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-8">
                Es una evolución en diseño, donde cada pieza no solo se ve como piedra natural...{" "}
                <strong className="text-foreground">se siente como piedra natural</strong>.
              </p>

              <div className="flex items-center gap-3 mb-8">
                <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-gold" />
                </div>
                <span className="text-muted-foreground">
                  Acabado más realista con impresión 3D y textura como piedra natural
                </span>
              </div>

              <div className="border border-gold/20 p-4 bg-background/50">
                <span className="text-xs text-muted-foreground/60 uppercase tracking-wider">
                  Modelos con BalTech Pro™
                </span>
                <p className="text-foreground mt-1">Rock Black, Element Grey, Oxidyum</p>
              </div>
            </motion.div>

            {/* Right: Image */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                margin: "-100px",
              }}
              variants={fadeUpVariants}
              custom={1}
              className="relative"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src="/images/gallery/piedra-sinterizada/ps-textura-oscura-vetas.jpg"
                  alt="BalTech Pro Technology"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 border-r-2 border-t-2 border-gold/40" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 border-l-2 border-b-2 border-gold/40" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          6) TECNOLOGÍAS PROPIAS - FULL BODY™
          ============================================ */}
      <section className="py-20 md:py-32 relative overflow-hidden">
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
                  src="/images/products/piedra-sinterizada/calacatta-belly.jpg"
                  alt="Full Body Technology - Veta Continua"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-4 -left-4 w-16 h-16 border-l-2 border-t-2 border-gold/40" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border-r-2 border-b-2 border-gold/40" />
            </motion.div>

            {/* Right: Technology Info */}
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
              <div className="inline-block px-4 py-2 bg-gold/10 border border-gold/30 mb-6">
                <span className="text-gold text-sm tracking-[0.2em] uppercase font-display">Innovación Estética</span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-foreground mb-6 leading-tight">
                Full Body™
              </h2>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Tecnología de <strong className="text-foreground">veta continua</strong> que permite que el diseño de la
                superficie se extienda a través de todo el espesor del material. El resultado:
                <strong className="text-gold"> cantos perfectos</strong> sin necesidad de revestimiento.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "Diseño visible en cantos y cortes a inglete",
                  "Ideal para waterfall islands y esquinas",
                  "Continuidad visual perfecta",
                  "Acabados de canto premium sin recubrimientos",
                ].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-gold" />
                    </div>
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Comparison */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="border border-border/50 p-4 text-center">
                  <span className="text-xs text-muted-foreground/60 uppercase tracking-wider block mb-2">
                    Convencional
                  </span>
                  <div className="h-8 bg-gradient-to-b from-muted-foreground/30 to-background border border-border/30" />
                  <span className="text-xs text-muted-foreground mt-2 block">Canto diferente</span>
                </div>
                <div className="border border-gold/30 p-4 text-center bg-gold/5">
                  <span className="text-xs text-gold uppercase tracking-wider block mb-2">Full Body™</span>
                  <div className="h-8 bg-gradient-to-b from-gold/40 via-gold/30 to-gold/40 border border-gold/30" />
                  <span className="text-xs text-gold mt-2 block">Veta continua</span>
                </div>
              </div>

              <div className="border border-gold/20 p-4 bg-card/50">
                <span className="text-xs text-muted-foreground/60 uppercase tracking-wider">
                  Modelos con Full Body™
                </span>
                <p className="text-foreground mt-1">Toscano White</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Galería de Proyectos */}
      <ProjectGallery 
        fixedCategory="piedra-sinterizada" 
        title={<>Proyectos con <span className="text-gradient-gold font-medium">Piedra Sinterizada</span></>}
        subtitle="Inspiración real de cómo la piedra sinterizada transforma espacios residenciales y comerciales."
      />

      {/* ============================================
          7) CATÁLOGO PDF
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
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Catálogo Premium</span>
            <h2 className="text-3xl md:text-5xl font-display font-light text-foreground mb-4">Nuestros Modelos</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Explore nuestra colección completa de piedra sinterizada. Desplace para ver todos los diseños disponibles.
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
                  src="https://drive.google.com/file/d/1gH8uyzZiAKaAgXLhYj9_Silmcjeyyxaq/preview"
                  className="w-full h-full"
                  allow="autoplay"
                  title="Catálogo Piedra Sinterizada BALAZHI"
                />
              </div>
            </div>

            {/* Download button */}
            <div className="flex justify-center mt-8">
              <a
                href="https://drive.google.com/uc?export=download&id=1gH8uyzZiAKaAgXLhYj9_Silmcjeyyxaq"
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
          8) BLOQUE ASPIRACIONAL
          ============================================ */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`,
          }}
        >
          <img
            src="/images/textures/marble-nero-marquina.jpg"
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
                  src="/images/products/piedra-sinterizada/alpine-white.jpg"
                  alt="Proyecto premium con piedra sinterizada"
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
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-6 block">
                Distribuidores Autorizados
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-foreground mb-8 leading-tight">
                Transformamos
                <span className="block text-gold font-medium">Espacios en Arte</span>
              </h2>
              <div className="w-16 h-[1px] bg-gold/40 mb-8" />

              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Como fabricantes exclusivos, garantizamos autenticidad, calidad y el mejor servicio técnico
                  especializado en toda la República Mexicana.
                </p>

                <ul className="space-y-4">
                  {[
                    "Asesoría técnica personalizada",
                    "Stock disponible en Querétaro",
                    "Corte y acabado profesional",
                    "Envío a todo México",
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
          9) CTA FINAL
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
              Convierta su visión en realidad
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Nuestros especialistas están listos para asesorarlo en su próximo proyecto. Contáctenos hoy.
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
const HeroDesktopSinterizada = ({ banners }: { banners: string[] }) => {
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
      {/* Parallax Background */}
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
            alt="Piedra sinterizada premium"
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

      {/* Slide Indicators */}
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

      {/* Content */}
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
              COLECCIÓN PREMIUM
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
            <span className="block text-foreground">PIEDRA SINTERIZADA</span>
            <span className="block text-gradient-gold mt-2">SUPERFICIES DE LUJO</span>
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
            Tecnología de vanguardia fusionada con la elegancia atemporal del mármol.
            <span className="text-gold mx-2">|</span>
            Resistencia superior para proyectos extraordinarios.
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

      {/* Decorative elements */}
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
// HERO MOBILE - IDÉNTICO AL HOME
// ============================================
const HeroMobileSinterizada = ({ banners }: { banners: string[] }) => {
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
            alt="Piedra sinterizada premium"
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
            COLECCIÓN PREMIUM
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
          <span className="block text-foreground">PIEDRA SINTERIZADA</span>
          <span className="block text-gradient-gold">SUPERFICIES DE LUJO</span>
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
          Tecnología de vanguardia fusionada con la elegancia atemporal del mármol.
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

  // Determine technology badges
  const hasBalTech = ["ps-001", "ps-002", "ps-003"].includes(product.id);
  const hasFullBody = ["ps-003", "ps-004"].includes(product.id);

  // Generate gallery images - use product galeria or fallback to main image repeated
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
      {/* Image Container */}
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={product.imagen}
          alt={product.nombre}
          className={`w-full h-full object-cover transition-transform duration-700 ${isHovered ? "scale-110" : "scale-100"}`}
        />
        <div
          className={`absolute inset-0 bg-background/40 transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"}`}
        />

        {/* Technology badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {hasBalTech && (
            <span className="bg-gold text-primary-foreground text-[10px] font-medium tracking-wider px-2 py-1 uppercase">
              BalTech Pro™
            </span>
          )}
          {hasFullBody && (
            <span className="bg-foreground text-background text-[10px] font-medium tracking-wider px-2 py-1 uppercase">
              Full Body™
            </span>
          )}
        </div>

        {/* Quick action icons */}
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

        {/* Product Gallery Modal */}
        <ProductGalleryModal
          isOpen={isGalleryOpen}
          onClose={() => setIsGalleryOpen(false)}
          productName={product.nombre}
          images={galleryImages}
        />
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-display font-medium text-foreground mb-4 group-hover:text-gold transition-colors">
          {product.nombre}
        </h3>

        {/* Specs Grid */}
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

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-6">
          {product.caracteristicas.map((feat, i) => (
            <span key={i} className="text-xs text-gold/80 bg-gold/10 px-3 py-1 border border-gold/20">
              {feat}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <button className="flex-1 min-w-[120px] py-3 text-xs tracking-[0.1em] uppercase text-muted-foreground hover:text-gold border border-border hover:border-gold/40 transition-all duration-300">
            Ver Aplicación
          </button>
          <button className="flex-1 min-w-[120px] py-3 text-xs tracking-[0.1em] uppercase text-muted-foreground hover:text-gold border border-border hover:border-gold/40 transition-all duration-300">
            Ver Secuencia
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
export default PiedraSinterizadaPage;
