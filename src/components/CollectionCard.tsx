import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface CollectionCardProps {
  id: string;
  title: string;
  subtitle: string;
  images: string[];
  badge: {
    text: string;
    color: string;
  };
  onViewProducts: (categoryId: string, title: string) => void;
  onViewCollection: (categoryId: string) => void;
}

const CollectionCard = ({
  id,
  title,
  subtitle,
  images,
  badge,
  onViewProducts,
  onViewCollection,
}: CollectionCardProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-rotate (slower when hovered)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, isHovered ? 4000 : 2500);
    return () => clearInterval(interval);
  }, [images.length, isHovered]);

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Card - Image with title overlay */}
      <motion.div 
        className="relative h-80 md:h-[340px] rounded-2xl overflow-hidden group bg-charcoal-800 cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ 
          scale: 1.02,
          transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }
        }}
        style={{
          boxShadow: isHovered 
            ? '0 25px 50px -12px rgba(212, 167, 79, 0.25), 0 0 0 1px rgba(212, 167, 79, 0.1)' 
            : '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
          transition: 'box-shadow 0.4s ease'
        }}
      >
        {/* Image carousel with zoom effect */}
        <div className="absolute inset-0">
          {images.map((image, index) => (
            <motion.img
              key={index}
              src={image}
              alt={`${title} ${index + 1}`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
              initial={false}
              animate={{
                opacity: index === currentIndex ? 1 : 0,
                scale: index === currentIndex && isHovered ? 1.1 : 1,
              }}
              transition={{ 
                opacity: { duration: 0.7 },
                scale: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
              }}
            />
          ))}
        </div>

        {/* Animated overlay gradient */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
          animate={{
            background: isHovered 
              ? 'linear-gradient(to top, rgba(0,0,0,0.95), rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.1))'
              : 'linear-gradient(to top, rgba(0,0,0,0.90), rgba(0,0,0,0.3) 50%, rgba(0,0,0,0))'
          }}
          transition={{ duration: 0.4 }}
        />

        {/* Gold accent line on hover */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ 
            scaleX: isHovered ? 1 : 0,
            opacity: isHovered ? 1 : 0
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />

        {/* Badge with animation */}
        <motion.div 
          className="absolute top-4 right-4 z-10"
          animate={{ 
            y: isHovered ? -2 : 0,
            scale: isHovered ? 1.05 : 1
          }}
          transition={{ duration: 0.3 }}
        >
          <span
            className={`${badge.color} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm`}
          >
            {badge.text}
          </span>
        </motion.div>

        {/* Manual navigation arrows */}
        <motion.button
          onClick={goToPrevious}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-gold text-white hover:text-charcoal-900 p-2 rounded-full backdrop-blur-sm"
          initial={{ opacity: 0, x: -10 }}
          animate={{ 
            opacity: isHovered ? 1 : 0,
            x: isHovered ? 0 : -10
          }}
          transition={{ duration: 0.3 }}
          aria-label="Anterior"
        >
          <ChevronLeft className="w-4 h-4" />
        </motion.button>
        <motion.button
          onClick={goToNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-gold text-white hover:text-charcoal-900 p-2 rounded-full backdrop-blur-sm"
          initial={{ opacity: 0, x: 10 }}
          animate={{ 
            opacity: isHovered ? 1 : 0,
            x: isHovered ? 0 : 10
          }}
          transition={{ duration: 0.3 }}
          aria-label="Siguiente"
        >
          <ChevronRight className="w-4 h-4" />
        </motion.button>

        {/* Slide indicators */}
        <motion.div 
          className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex gap-2"
          animate={{ y: isHovered ? -4 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {images.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(index);
              }}
              className={`rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-gold w-5 h-2"
                  : "bg-white/40 hover:bg-white/70 w-2 h-2"
              }`}
              aria-label={`Ir a imagen ${index + 1}`}
            />
          ))}
        </motion.div>

        {/* Title and subtitle inside card */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 p-6"
          animate={{ y: isHovered ? -6 : 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.h3 
            className="text-xl md:text-2xl font-display font-bold text-white mb-1"
            animate={{ 
              textShadow: isHovered ? '0 0 20px rgba(212, 167, 79, 0.3)' : '0 0 0px rgba(212, 167, 79, 0)'
            }}
            transition={{ duration: 0.3 }}
          >
            {title}
          </motion.h3>
          <motion.p 
            className="text-white/60 text-sm"
            animate={{ opacity: isHovered ? 1 : 0.6 }}
            transition={{ duration: 0.3 }}
          >
            {subtitle}
          </motion.p>
        </motion.div>
      </motion.div>

      {/* CTA Buttons - Outside card */}
      <div className="flex gap-3">
        <Button
          onClick={() => onViewProducts(id, title)}
          className="flex-1 bg-gold hover:bg-gold-light text-charcoal-900 font-semibold h-12 rounded-xl text-sm gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
        >
          <Eye className="w-4 h-4" />
          Ver productos
        </Button>
        <Button
          onClick={() => onViewCollection(id)}
          variant="outline"
          className="flex-1 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-gold/40 h-12 rounded-xl text-sm gap-2 transition-all duration-300"
        >
          Ver colección
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default CollectionCard;
