import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Leaf, Cpu, Shield, Clock, Gem, FileDown, ChevronLeft, ChevronRight } from "lucide-react";
import luxuryKitchen from "@/assets/luxury-kitchen.jpg";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";

const features = [
  {
    icon: Leaf,
    title: "100% Natural",
    description: "Materiales completamente naturales",
  },
  {
    icon: Cpu,
    title: "Alta Tecnología",
    description: "Impresión digital de precisión",
  },
  {
    icon: Shield,
    title: "Resistencia",
    description: "Flexible y ultra resistente",
  },
  {
    icon: Clock,
    title: "Durabilidad",
    description: "No se deforma ni deteriora",
  },
  {
    icon: Gem,
    title: "Fidelidad",
    description: "Simula piedras naturales con exactitud",
  },
];

const stats = [
  { value: "320×160", label: "cm formato máximo" },
  { value: "12mm", label: "espesor estándar" },
  { value: "100%", label: "materiales naturales" },
  { value: "+50", label: "diseños disponibles" },
];

const WhatIsSinteredStone = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Embla carousel for mobile features
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    containScroll: "trimSnaps",
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section ref={ref} className="relative section-padding bg-background overflow-hidden">
      {/* Subtle marble texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />

      <div className="container-custom relative z-10">
        {/* ==================== DESKTOP LAYOUT (lg+) ==================== */}
        <div className="hidden lg:block">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Left Column - Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative h-full min-h-[600px] overflow-hidden group">
                <img
                  src={luxuryKitchen}
                  alt="Cocina de lujo con isla de piedra sinterizada"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="absolute bottom-6 left-6 right-6 p-4 bg-background/90 backdrop-blur-sm border border-gold/30"
                >
                  <span className="text-xs text-gold font-display tracking-wider">APLICACIÓN</span>
                  <p className="text-sm text-foreground mt-1">Isla de cocina con acabado Calacatta</p>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Column - Content */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="p-8 lg:p-10 bg-card border border-border"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-px bg-gold" />
                  <span className="text-xs text-gold font-display tracking-widest">CONOCE NUESTRO MATERIAL</span>
                </div>

                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium mb-3">
                  ¿Qué es la <span className="text-gradient-gold">Piedra Sinterizada</span>?
                </h2>

                <p className="text-lg text-gold/80 font-display tracking-wide mb-6">
                  También conocida como piedra tecnológica
                </p>

                <p className="text-muted-foreground text-lg leading-[1.8]">
                  La piedra sinterizada es un material de última generación fabricado a partir de minerales 100% naturales, compactados a altas presiones y temperaturas para lograr una superficie ultra resistente.
                  Este proceso da como resultado un producto que evoluciona al porcelanato tradicional y los
                  cerámicos, integrando tecnología avanzada en su fabricación. Además, mediante nuestro sistema de impresión digital de alta definición, logramos diseños que replican con gran precisión la belleza de las
                  piedras naturales, ofreciendo un acabado estético superior.
                </p>

                <p className="text-muted-foreground text-lg leading-[1.8] mt-4">
                  Gracias a nuestra tecnología, las impresiones digitales son de muy alta calidad simulando con
                  exactitud a las piedras naturales.
                </p>
              </motion.div>

              {/* Features Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="group p-5 bg-card border border-border hover:border-gold/40 transition-all duration-500"
                  >
                    <feature.icon
                      size={28}
                      className="text-gold mb-3 group-hover:scale-110 transition-transform duration-300"
                    />
                    <h3 className="font-display text-sm text-foreground tracking-wider mb-1">{feature.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                  </motion.div>
                ))}

                {/* CTA Card */}
                <motion.a
                  href="#contacto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="group col-span-2 md:col-span-1 p-5 bg-gold hover:bg-gold-light transition-all duration-500 flex flex-col justify-center items-center text-center"
                >
                  <FileDown
                    size={28}
                    className="text-primary-foreground mb-3 group-hover:scale-110 transition-transform duration-300"
                  />
                  <span className="font-display text-xs text-primary-foreground tracking-wider">DESCARGAR</span>
                  <span className="font-display text-xs text-primary-foreground/80 tracking-wider">
                    CATÁLOGO TÉCNICO
                  </span>
                </motion.a>
              </div>
            </div>
          </div>

          {/* Stats Bar Desktop */}
          <div className="grid grid-cols-4 gap-4 mt-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                className="p-6 bg-secondary/30 border border-border text-center"
              >
                <span className="block font-display text-2xl md:text-3xl text-gold font-medium">{stat.value}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ==================== TABLET LAYOUT (md to lg) ==================== */}
        <div className="hidden md:block lg:hidden">
          {/* Two Column Layout */}
          <div className="grid grid-cols-5 gap-6">
            {/* Left Column - Image (40%) */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="col-span-2 relative"
            >
              <div className="relative h-[450px] overflow-hidden group">
                <img
                  src={luxuryKitchen}
                  alt="Cocina de lujo con isla de piedra sinterizada"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="absolute bottom-4 left-4 right-4 p-3 bg-background/90 backdrop-blur-sm border border-gold/30"
                >
                  <span className="text-[10px] text-gold font-display tracking-wider">APLICACIÓN</span>
                  <p className="text-xs text-foreground mt-0.5">Isla de cocina con acabado Calacatta</p>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Column - Content (60%) */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="col-span-3"
            >
              <div className="h-[450px] p-6 bg-card border border-border flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-px bg-gold" />
                  <span className="text-[10px] text-gold font-display tracking-widest">CONOCE NUESTRO MATERIAL</span>
                </div>

                <h2 className="font-display text-2xl font-medium mb-2">
                  ¿Qué es la <span className="text-gradient-gold">Piedra Sinterizada</span>?
                </h2>

                <p className="text-sm text-gold/80 font-display tracking-wide mb-4">
                  También conocida como piedra tecnológica
                </p>

                <p className="text-muted-foreground text-sm leading-[1.7]">
                  Es un nuevo tipo de placa-piedra hecha con materiales 100% naturales, en la cual lleva una impresión
                  digital de muy alta calidad, otorgando una evolución del porcelanato y las cerámicas. Es más flexible,
                  resistente, duradera, no se deforma ni se deteriora a diferencia de muchos otros materiales.
                </p>

                <p className="text-muted-foreground text-sm leading-[1.7] mt-3">
                  Gracias a nuestra tecnología, las impresiones digitales son de muy alta calidad simulando con
                  exactitud a las piedras naturales.
                </p>

                {/* CTA Button */}
                <motion.a
                  href="#contacto"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="mt-5 inline-flex items-center justify-center gap-2 px-6 py-3 bg-gold hover:bg-gold-light transition-all duration-300 w-fit"
                >
                  <FileDown size={18} className="text-primary-foreground" />
                  <span className="font-display text-xs text-primary-foreground tracking-wider">
                    DESCARGAR CATÁLOGO TÉCNICO
                  </span>
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Features Grid 2x2 + CTA */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            {features.slice(0, 4).map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="group p-5 bg-card border border-border hover:border-gold/40 transition-all duration-500"
              >
                <feature.icon
                  size={24}
                  className="text-gold mb-2 group-hover:scale-110 transition-transform duration-300"
                />
                <h3 className="font-display text-sm text-foreground tracking-wider mb-1">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Fifth feature + bonus info */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="group p-5 bg-card border border-border hover:border-gold/40 transition-all duration-500"
            >
              <Gem size={24} className="text-gold mb-2 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="font-display text-sm text-foreground tracking-wider mb-1">Fidelidad</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">Simula piedras naturales con exactitud</p>
            </motion.div>

            {/* Stats compact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="p-5 bg-secondary/30 border border-border"
            >
              <div className="grid grid-cols-2 gap-3 h-full">
                {stats.slice(0, 4).map((stat) => (
                  <div key={stat.label} className="text-center">
                    <span className="block font-display text-lg text-gold font-medium">{stat.value}</span>
                    <span className="text-[9px] text-muted-foreground uppercase tracking-wider leading-tight">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* ==================== MOBILE LAYOUT (< md) ==================== */}
        <div className="block md:hidden">
          {/* Hero Image Full Width - Más altura para efecto hero */}
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="relative -mx-4 sm:-mx-6"
          >
            <div className="relative h-[420px] overflow-hidden">
              <img
                src={luxuryKitchen}
                alt="Cocina de lujo con isla de piedra sinterizada"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

              {/* Floating badge overlay - Centrado y con shadow */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute bottom-6 left-4 right-4 mx-auto max-w-[280px] p-4 bg-background/90 backdrop-blur-md border border-gold/40 text-center shadow-lg shadow-black/20"
              >
                <span className="text-[10px] text-gold font-display tracking-wider">APLICACIÓN</span>
                <p className="text-xs text-foreground mt-1">Isla de cocina con acabado Calacatta</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content - Padding lateral mejorado */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="px-5 pt-10 pb-8"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-px bg-gold" />
              <span className="text-[10px] text-gold font-display tracking-widest">CONOCE NUESTRO MATERIAL</span>
            </div>

            <h2 className="font-display text-[1.65rem] font-medium mb-3 text-left leading-tight">
              ¿Qué es la <span className="text-gradient-gold">Piedra Sinterizada</span>?
            </h2>

            <p className="text-sm text-gold/80 font-display tracking-wide mb-6">
              También conocida como piedra tecnológica
            </p>

            <p className="text-muted-foreground text-[0.9rem] leading-[1.9] text-left">
              Es un nuevo tipo de placa-piedra hecha con materiales 100% naturales, en la cual lleva una impresión
              digital de muy alta calidad, otorgando una evolución del porcelanato y las cerámicas. Es más flexible,
              resistente, duradera, no se deforma ni se deteriora a diferencia de muchos otros materiales.
            </p>

            <p className="text-muted-foreground text-[0.9rem] leading-[1.9] mt-4 text-left">
              Gracias a nuestra tecnología, las impresiones digitales son de muy alta calidad simulando con exactitud a
              las piedras naturales.
            </p>

            {/* CTA Button - Ancho completo con margen superior */}
            <motion.a
              href="#contacto"
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8 flex items-center justify-center gap-2 w-full py-4 bg-gold hover:bg-gold-light transition-all duration-300"
            >
              <FileDown size={18} className="text-primary-foreground" />
              <span className="font-display text-xs text-primary-foreground tracking-wider">
                DESCARGAR CATÁLOGO TÉCNICO
              </span>
            </motion.a>
          </motion.div>

          {/* Features Carousel - Margen superior claro */}
          <div className="px-5 pt-4 pb-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="overflow-hidden"
              ref={emblaRef}
            >
              <div className="flex gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                    className="flex-none w-[72%] min-w-0"
                  >
                    <div className="group p-5 bg-card border border-border hover:border-gold/40 transition-all duration-500 h-full">
                      <feature.icon
                        size={28}
                        className="text-gold mb-3 group-hover:scale-110 transition-transform duration-300"
                      />
                      <h3 className="font-display text-sm text-foreground tracking-wider mb-1">{feature.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Carousel Indicators */}
            <div className="flex justify-center gap-2 mt-5">
              {features.map((_, index) => (
                <button
                  key={index}
                  onClick={() => emblaApi?.scrollTo(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    selectedIndex === index ? "w-6 bg-gold" : "w-1.5 bg-border hover:bg-gold/50"
                  }`}
                  aria-label={`Ir a tarjeta ${index + 1}`}
                />
              ))}
            </div>

            {/* Hint text */}
            <p className="text-center text-[10px] text-muted-foreground mt-3 tracking-wide">
              Desliza para ver más beneficios
            </p>
          </div>

          {/* Stats Grid Mobile */}
          <div className="px-5 pb-6">
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  className="p-4 bg-secondary/30 border border-border text-center"
                >
                  <span className="block font-display text-xl text-gold font-medium">{stat.value}</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIsSinteredStone;
