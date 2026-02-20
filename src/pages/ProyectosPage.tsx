import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProjectGallery from "@/components/ProjectGallery";
import MarbleBackground from "@/components/MarbleBackground";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { Camera, Home, Building2, Bath, Layers, Building, ArrowRight, Sparkles } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";

const categoryHighlights = [
  { icon: Home, label: "Cocinas", count: "80 mil", unit: "m²" },
  { icon: Bath, label: "Baños", count: "20 mil", unit: "m²" },
  { icon: Layers, label: "Muros", count: "60 mil", unit: "m²" },
  { icon: Building2, label: "Desarrollo completo", count: "25", unit: "" },
  { icon: Building, label: "Piso", count: "120 mil", unit: "m²" },
];

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut" as const,
    },
  }),
};

const ProyectosPage = () => {
  return (
    <>
      <Helmet>
        <title>Proyectos e Inspiración | Balázhi Stone</title>
        <meta
          name="description"
          content="Inspírate con nuestros proyectos realizados. Cocinas, baños y espacios transformados con piedra sinterizada premium Balázhi."
        />
      </Helmet>

      <Navbar />

      <main className="min-h-screen bg-background">
        {/* Hero Section with Marble Background */}
        <MarbleBackground
          className="min-h-[85vh] flex items-center justify-center"
          overlayOpacity={0.75}
          imageUrl="/images/textures/marble-nero-marquina.jpg"
        >
          <section className="relative w-full overflow-hidden">
            {/* Decorative gold accents */}
            <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-transparent via-gold/30 to-transparent" />
            <div className="absolute top-0 right-1/4 w-px h-32 bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

            <div className="container mx-auto px-4 py-32 relative z-10">
              <motion.div initial="hidden" animate="visible" className="text-center max-w-5xl mx-auto">
                {/* Badge */}
                <motion.div variants={fadeUpVariants} custom={0}>
                  <span className="inline-flex items-center gap-2 px-5 py-2 bg-gold/10 border border-gold/30 text-gold text-xs font-display tracking-[0.3em] uppercase mb-8">
                    <Camera size={14} className="opacity-80" />
                    Galería de Proyectos
                  </span>
                </motion.div>

                {/* Title */}
                <motion.h1
                  variants={fadeUpVariants}
                  custom={1}
                  className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-foreground mb-6 leading-tight"
                >
                  Inspiración en{" "}
                  <span className="relative">
                    <span className="text-gold font-medium">Piedra</span>
                    <motion.span
                      className="absolute -bottom-2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.8, duration: 0.8 }}
                    />
                  </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                  variants={fadeUpVariants}
                  custom={2}
                  className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-16 leading-relaxed"
                >
                  Descubre cómo nuestros materiales transforman espacios residenciales y comerciales en obras de arte
                  arquitectónicas
                </motion.p>

                {/* Category Stats - Premium Cards */}
                {/* Mobile Carousel */}
                <motion.div variants={fadeUpVariants} custom={3} className="md:hidden max-w-sm mx-auto">
                  <Carousel
                    opts={{
                      align: "center",
                      loop: true,
                    }}
                    className="w-full"
                  >
                    <CarouselContent className="-ml-2">
                      {categoryHighlights.map((cat, index) => (
                        <CarouselItem key={cat.label} className="pl-2 basis-[70%]">
                          <motion.div
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                            className="group relative"
                          >
                            <div className="relative p-5 bg-card/60 backdrop-blur-sm border border-border/50 transition-all duration-500 overflow-hidden">
                              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent" />
                              <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-gold/50" />
                              <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-gold/50" />
                              <div className="relative z-10 flex flex-col items-center gap-3">
                                <div className="w-12 h-12 rounded-lg bg-gold/20 flex items-center justify-center">
                                  <cat.icon size={22} className="text-gold" />
                                </div>
                                <span className="text-[11px] font-display tracking-wider uppercase text-foreground/80 text-center leading-tight">
                                  {cat.label}
                                </span>
                                <div className="flex items-baseline gap-0.5">
                                  <span className="text-xl font-display font-medium text-gold">+{cat.count}</span>
                                  {cat.unit && <span className="text-[10px] text-gold/70">{cat.unit}</span>}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                  </Carousel>
                  <p className="text-xs text-muted-foreground text-center mt-3">Desliza para ver más</p>
                </motion.div>

                {/* Desktop Grid */}
                <motion.div
                  variants={fadeUpVariants}
                  custom={3}
                  className="hidden md:grid md:grid-cols-5 gap-6 max-w-4xl mx-auto"
                >
                  {categoryHighlights.map((cat, index) => (
                    <motion.div
                      key={cat.label}
                      initial={{ opacity: 0, y: 30, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                      whileHover={{ y: -5, scale: 1.02 }}
                      className="group relative"
                    >
                      <div className="relative p-5 bg-card/60 backdrop-blur-sm border border-border/50 hover:border-gold/40 transition-all duration-500 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-gold/0 to-gold/0 group-hover:from-gold/5 group-hover:to-transparent transition-all duration-500" />
                        <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-gold/0 group-hover:border-gold/50 transition-all duration-300" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-gold/0 group-hover:border-gold/50 transition-all duration-300" />
                        <div className="relative z-10 flex flex-col items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-gold/10 group-hover:bg-gold/20 flex items-center justify-center transition-all duration-300">
                            <cat.icon size={22} className="text-gold/70 group-hover:text-gold transition-colors duration-300" />
                          </div>
                          <span className="text-[11px] font-display tracking-wider uppercase text-muted-foreground group-hover:text-foreground/80 transition-colors text-center leading-tight">
                            {cat.label}
                          </span>
                          <div className="flex items-baseline gap-0.5">
                            <span className="text-xl font-display font-medium text-gold">+{cat.count}</span>
                            {cat.unit && <span className="text-[10px] text-gold/70">{cat.unit}</span>}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>

          </section>
        </MarbleBackground>

        {/* Featured Projects Banner - Elegant divider */}
        <section className="relative py-16 overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 bg-gradient-to-r from-card via-background to-card" />
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: "radial-gradient(circle at 2px 2px, hsl(var(--gold)) 1px, transparent 0)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Gold line accents */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col lg:flex-row items-center justify-between gap-8"
            >
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
                  <Sparkles size={16} className="text-gold" />
                  <span className="text-gold text-xs tracking-[0.3em] uppercase">Excelencia Comprobada</span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl text-foreground mb-2">
                  Aplicaciones Reales de <span className="text-gold">Balázhi Stone</span>
                </h2>
                <p className="text-muted-foreground text-sm md:text-base max-w-lg">
                  Cada proyecto representa la excelencia en diseño y materiales premium
                </p>
              </div>

              <div className="flex items-center gap-8 md:gap-12">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-center"
                >
                  <span className="block text-4xl md:text-5xl font-display font-light text-gold">+285</span>
                  <span className="text-[10px] font-display tracking-[0.2em] uppercase text-muted-foreground mt-1 block">
                    Mil m² Vendidos
                  </span>
                </motion.div>

                <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold/40 to-transparent" />

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  <span className="block text-4xl md:text-5xl font-display font-light text-gold">5</span>
                  <span className="text-[10px] font-display tracking-[0.2em] uppercase text-muted-foreground mt-1 block">
                    Categorías
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Project Gallery with Categories */}
        <ProjectGallery />

        {/* CTA Section - Premium design */}
        <MarbleBackground
          className="py-24 md:py-32"
          overlayOpacity={0.85}
          imageUrl="/images/textures/marble-calacatta.jpg"
        >
          <section className="relative">
            <div className="container mx-auto px-4 text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-2xl mx-auto"
              >
                {/* Decorative element */}
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8" />

                <span className="text-gold text-xs tracking-[0.3em] uppercase mb-4 block">Comienza tu proyecto</span>

                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-6">
                  ¿Tienes un proyecto en mente?
                </h2>

                <p className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
                  Nuestro equipo de asesores está listo para ayudarte a seleccionar el material perfecto para tu próximo
                  proyecto
                </p>

                <motion.a
                  href="https://wa.me/525650516501?text=Hola,%20vi%20la%20galería%20de%20proyectos%20y%20me%20gustaría%20cotizar%20un%20proyecto%20similar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 px-10 py-4 bg-gold text-primary-foreground font-display text-sm tracking-[0.15em] uppercase hover:bg-gold-light transition-all duration-300 hover:shadow-[0_10px_40px_-10px_hsl(var(--gold)/0.5)]"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Cotizar mi Proyecto
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </motion.a>

                {/* Decorative element */}
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-12" />
              </motion.div>
            </div>
          </section>
        </MarbleBackground>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default ProyectosPage;
