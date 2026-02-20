import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import ParticlesBackground from "./ParticlesBackground";

interface CollectionHeroDesktopProps {
  title: string;
  titleHighlight: string;
  subtitle: string;
  badge: string;
  banners: string[];
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

const CollectionHeroDesktop = ({
  title,
  titleHighlight,
  subtitle,
  badge,
  banners,
  ctaText = "EXPLORAR COLECCIÓN",
  ctaHref = "#productos",
  secondaryCtaText = "CONTACTAR AHORA",
  secondaryCtaHref = "#contacto",
}: CollectionHeroDesktopProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Auto-rotate banners every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [banners.length]);

  return (
    <section 
      ref={containerRef} 
      id="inicio" 
      className="relative h-[650px] lg:h-[800px] xl:h-[900px] hidden md:flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Parallax Background Image with Slideshow */}
      <motion.div className="absolute inset-0" style={{ y: backgroundY }}>
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={banners[currentIndex]}
            alt={`${title} ${titleHighlight}`}
            className="absolute inset-0 w-full h-[120%] object-cover object-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        </AnimatePresence>
        {/* Multi-layer gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50 z-10" />
        <div className="absolute inset-0 bg-background/30 z-10" />
      </motion.div>

      {/* Animated Particles & Gradient */}
      <ParticlesBackground />

      {/* Slide Indicators */}
      {banners.length > 1 && (
        <div className="absolute bottom-32 right-20 flex gap-2 z-20 hidden lg:flex">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-gold w-8' 
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Ir a slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Content */}
      <motion.div 
        className="relative container-custom z-10 pt-20" 
        style={{ y: textY, opacity }}
      >
        <div className="max-w-4xl">
          {/* Logo Section */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }} 
            className="flex justify-start items-center mb-8"
          >
          </motion.div>

          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="inline-block px-5 py-2 border border-gold/40 text-gold text-xs font-display tracking-[0.25em] mb-8 backdrop-blur-sm bg-background/20">
              {badge}
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 40 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }} 
            className="font-display text-6xl lg:text-7xl xl:text-8xl font-medium leading-[1.1] mb-6"
          >
            <span className="block text-foreground">{title}</span>
            <span className="block text-gradient-gold mt-2">{titleHighlight}</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }} 
            className="text-xl lg:text-2xl text-muted-foreground max-w-2xl mb-12 leading-relaxed font-light"
          >
            {subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }} 
            className="flex flex-row gap-5"
          >
            <a 
              href={ctaHref} 
              className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-gold text-primary-foreground font-display text-sm tracking-[0.15em] overflow-hidden transition-all duration-600"
            >
              <span className="relative z-10">{ctaText}</span>
              <motion.div 
                className="absolute inset-0 bg-gold-light" 
                initial={{ x: "-100%" }} 
                whileHover={{ x: 0 }} 
                transition={{ duration: 0.4, ease: "easeInOut" }} 
              />
            </a>
            <a 
              href={secondaryCtaHref} 
              className="group inline-flex items-center justify-center gap-3 px-10 py-5 border border-gold/50 text-gold font-display text-sm tracking-[0.15em] hover:bg-gold/10 hover:border-gold transition-all duration-600 backdrop-blur-sm"
            >
              {secondaryCtaText}
            </a>
          </motion.div>
        </div>
      </motion.div>


      {/* Decorative vertical lines */}
      <div className="absolute top-0 right-16 w-px h-full bg-gradient-to-b from-transparent via-gold/20 to-transparent hidden lg:block" />
      <div className="absolute top-0 right-32 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent hidden lg:block" />
      
      {/* Corner accent */}
      <motion.div 
        className="absolute bottom-20 right-20 hidden lg:block" 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 1.2 }}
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

export default CollectionHeroDesktop;
