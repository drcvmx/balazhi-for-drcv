import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

// Usar las mismas imágenes del showroom que usa HeroDesktop
const mobileBanners = [
  "/images/showroom/showroom-01.jpg",
  "/images/showroom/showroom-02.jpg",
  "/images/showroom/showroom-03.png",
  "/images/showroom/showroom-04.png",
];
const HeroMobile = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % mobileBanners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  return <section id="inicio-mobile" className="relative md:hidden w-full overflow-hidden bg-background" style={{
    aspectRatio: '9/16',
    maxHeight: '85vh'
  }}>
      {/* Slider Background Images */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img key={currentIndex} src={mobileBanners[currentIndex]} alt="Piedra sinterizada premium Balazhi Stone" className="absolute inset-0 w-full h-full object-cover object-center" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} transition={{
          duration: 0.8,
          ease: "easeInOut"
        }} />
        </AnimatePresence>
        
        {/* Gradient overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-background/20 z-10" />
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-[220px] left-5 flex gap-2 z-20">
        {mobileBanners.map((_, index) => <button key={index} onClick={() => setCurrentIndex(index)} className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-gold w-6' : 'bg-white/40'}`} aria-label={`Ir a slide ${index + 1}`} />)}
      </div>

      {/* Content - Positioned at bottom (Fixed) */}
      <div className="absolute inset-0 flex flex-col justify-end pb-8 px-5 z-20">
        {/* Badge */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6,
        delay: 0.2
      }} className="mb-4">
          <span className="inline-block px-4 py-1.5 border border-gold/50 text-gold text-[10px] font-display tracking-[0.2em] backdrop-blur-sm bg-background/30">LOGRA PROYECTOS ARQUITECTÓNICOS PREMIUM</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1 initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6,
        delay: 0.3
      }} className="font-display text-3xl font-medium leading-[1.15] mb-3">
          <span className="block text-foreground">INSPIRANDO CONFIANZA</span>
          <span className="block text-gradient-gold">CON LUJO MODERNO</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6,
        delay: 0.4
      }} className="text-sm text-muted-foreground mb-6 leading-relaxed font-light">
          Gran variedad de modelos{" "}
          <span className="text-gold mx-1">|</span>{" "}
          Formatos de 3.20×1.60 de 12mm
        </motion.p>

        {/* CTA Buttons - Stacked for mobile */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6,
        delay: 0.5
      }} className="flex flex-col gap-3">
          <a href="#productos" className="w-full inline-flex items-center justify-center py-4 text-primary-foreground font-display text-sm tracking-[0.12em] active:scale-[0.98] transition-transform bg-[#ce9f61]">
            EXPLORAR COLECCIÓN
          </a>
          <a href="#contacto" className="w-full inline-flex items-center justify-center py-4 border border-gold/60 text-gold font-display text-sm tracking-[0.12em] backdrop-blur-sm bg-background/20 active:bg-gold/10 transition-colors">
            CONTACTAR AHORA
          </a>
        </motion.div>
      </div>
    </section>;
};
export default HeroMobile;