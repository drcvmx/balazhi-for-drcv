import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface CollectionHeroMobileProps {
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

const CollectionHeroMobile = ({
  title,
  titleHighlight,
  subtitle,
  badge,
  banners,
  ctaText = "EXPLORAR COLECCIÓN",
  ctaHref = "#productos",
  secondaryCtaText = "CONTACTAR AHORA",
  secondaryCtaHref = "#contacto",
}: CollectionHeroMobileProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [banners.length]);

  return (
    <section 
      id="inicio-mobile" 
      className="relative md:hidden w-full overflow-hidden bg-background"
      style={{ aspectRatio: '9/16', maxHeight: '85vh' }}
    >
      {/* Slider Background Images */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={banners[currentIndex]}
            alt={`${title} ${titleHighlight}`}
            className="absolute inset-0 w-full h-full object-cover object-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </AnimatePresence>
        
        {/* Gradient overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-background/20 z-10" />
      </div>

      {/* Slide Indicators */}
      {banners.length > 1 && (
        <div className="absolute bottom-[220px] left-5 flex gap-2 z-20">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-gold w-6' 
                  : 'bg-white/40'
              }`}
              aria-label={`Ir a slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Content - Positioned at bottom (Fixed) */}
      <div className="absolute inset-0 flex flex-col justify-end pb-8 px-5 z-20">
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-4"
        >
          <span className="inline-block px-4 py-1.5 border border-gold/50 text-gold text-[10px] font-display tracking-[0.2em] backdrop-blur-sm bg-background/30">
            {badge}
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6, delay: 0.3 }} 
          className="font-display text-3xl font-medium leading-[1.15] mb-3"
        >
          <span className="block text-foreground">{title}</span>
          <span className="block text-gradient-gold">{titleHighlight}</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6, delay: 0.4 }} 
          className="text-sm text-muted-foreground mb-6 leading-relaxed font-light"
        >
          {subtitle}
        </motion.p>

        {/* CTA Buttons - Stacked for mobile */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6, delay: 0.5 }} 
          className="flex flex-col gap-3"
        >
          <a 
            href={ctaHref} 
            className="w-full inline-flex items-center justify-center py-4 bg-gold text-primary-foreground font-display text-sm tracking-[0.12em] active:scale-[0.98] transition-transform"
          >
            {ctaText}
          </a>
          <a 
            href={secondaryCtaHref} 
            className="w-full inline-flex items-center justify-center py-4 border border-gold/60 text-gold font-display text-sm tracking-[0.12em] backdrop-blur-sm bg-background/20 active:bg-gold/10 transition-colors"
          >
            {secondaryCtaText}
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CollectionHeroMobile;
