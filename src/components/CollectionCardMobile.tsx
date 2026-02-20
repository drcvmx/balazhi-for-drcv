import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface CollectionCardMobileProps {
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

const CollectionCardMobile = ({
  id,
  title,
  subtitle,
  images,
  badge,
  onViewProducts,
  onViewCollection,
}: CollectionCardMobileProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Card - Image only with title overlay */}
      <motion.div 
        className="relative h-72 rounded-2xl overflow-hidden bg-charcoal-800"
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        {/* Image carousel */}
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
              }}
              transition={{ duration: 0.7 }}
            />
          ))}
        </div>

        {/* Elegant gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

        {/* Badge */}
        <div className="absolute top-3 right-3 z-10">
          <span
            className={`${badge.color} text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg backdrop-blur-sm`}
          >
            {badge.text}
          </span>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-black/40 active:bg-black/60 text-white p-1.5 rounded-full backdrop-blur-sm"
          aria-label="Anterior"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={goToNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-black/40 active:bg-black/60 text-white p-1.5 rounded-full backdrop-blur-sm"
          aria-label="Siguiente"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Image indicators */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(index);
              }}
              className={`rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-4 h-1.5 bg-gold"
                  : "w-1.5 h-1.5 bg-white/40"
              }`}
              aria-label={`Ir a imagen ${index + 1}`}
            />
          ))}
        </div>

        {/* Title and subtitle inside card */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-lg font-display font-bold text-white mb-0.5">
            {title}
          </h3>
          <p className="text-white/60 text-xs">{subtitle}</p>
        </div>
      </motion.div>

      {/* CTA Buttons - Outside card */}
      <div className="flex gap-2">
        <Button
          onClick={() => onViewProducts(id, title)}
          className="flex-1 bg-gold hover:bg-gold-light text-charcoal-900 font-semibold h-11 rounded-xl text-sm gap-2"
        >
          <Eye className="w-4 h-4" />
          Ver productos
        </Button>
        <Button
          onClick={() => onViewCollection(id)}
          variant="outline"
          className="flex-1 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-gold/40 h-11 rounded-xl text-sm gap-2"
        >
          Colección
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default CollectionCardMobile;