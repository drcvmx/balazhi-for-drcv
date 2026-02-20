import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import tarjaBlanco from "@/assets/tarja-hyst-blanco.png";
import tarjaNegro from "@/assets/tarja-hyst-negro.png";

interface TarjasCarouselModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const tarjas = [
  {
    id: "tarja-blanco",
    name: "Tarja HYST Blanco",
    image: tarjaBlanco,
    description: "Elegancia atemporal en acabado blanco premium",
    features: ["Piedra sinterizada", "Alta resistencia", "Fácil limpieza"],
  },
  {
    id: "tarja-negro",
    name: "Tarja HYST Negro",
    image: tarjaNegro,
    description: "Sofisticación moderna en acabado negro mate",
    features: ["Piedra sinterizada", "Alta resistencia", "Fácil limpieza"],
  },
];

const TarjasCarouselModal = ({ isOpen, onClose }: TarjasCarouselModalProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? tarjas.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === tarjas.length - 1 ? 0 : prev + 1));
  };

  const currentTarja = tarjas[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative w-full max-w-4xl bg-card border border-gold/20 rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-gold/40 pointer-events-none z-10" />
            <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2 border-gold/40 pointer-events-none z-10" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-l-2 border-b-2 border-gold/40 pointer-events-none z-10" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-gold/40 pointer-events-none z-10" />

            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border/50 bg-background/50">
              <div>
                <span className="text-gold text-xs tracking-[0.2em] uppercase block mb-1">
                  Colección Exclusiva
                </span>
                <h3 className="text-xl font-display font-medium text-foreground">
                  Tarjas HYST
                </h3>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground"
                onClick={onClose}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Carousel Content */}
            <div className="p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Image with navigation */}
                <div className="relative">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentIndex}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.3 }}
                      className="aspect-square bg-gradient-to-br from-muted/30 to-muted/10 rounded-lg overflow-hidden flex items-center justify-center p-8"
                    >
                      <img
                        src={currentTarja.image}
                        alt={currentTarja.name}
                        className="w-full h-full object-contain drop-shadow-2xl"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Navigation arrows */}
                  <button
                    onClick={goToPrevious}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold/20 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={goToNext}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold/20 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Dots indicator */}
                  <div className="flex justify-center gap-2 mt-4">
                    {tarjas.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`rounded-full transition-all duration-300 ${
                          index === currentIndex
                            ? "w-8 h-2 bg-gold"
                            : "w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Info */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h4 className="text-2xl md:text-3xl font-display font-medium text-foreground mb-3">
                      {currentTarja.name}
                    </h4>
                    <p className="text-muted-foreground mb-6">
                      {currentTarja.description}
                    </p>

                    <div className="space-y-3 mb-8">
                      <span className="text-xs text-gold tracking-[0.2em] uppercase">
                        Características
                      </span>
                      {currentTarja.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <Button
                      className="w-full bg-gold hover:bg-gold/90 text-primary-foreground"
                      onClick={() => {
                        onClose();
                        const contactSection = document.getElementById("contacto");
                        contactSection?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      Solicitar Cotización
                    </Button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TarjasCarouselModal;
