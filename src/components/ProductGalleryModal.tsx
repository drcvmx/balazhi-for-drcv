import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface ProductGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  images: string[];
}

const ProductGalleryModal = ({ isOpen, onClose, productName, images }: ProductGalleryModalProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate every 3s when modal is open
  useEffect(() => {
    if (!isOpen || images.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, [isOpen, images.length]);

  // Reset index when modal opens
  useEffect(() => {
    if (isOpen) setCurrentIndex(0);
  }, [isOpen]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") goToPrevious();
    if (e.key === "ArrowRight") goToNext();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-5xl w-[95vw] h-[90vh] p-0 bg-background border-border/50 overflow-hidden"
        onKeyDown={handleKeyDown}
      >
        <DialogTitle className="sr-only">{productName} - Galería de imágenes</DialogTitle>
        
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-background via-background/80 to-transparent p-6 pb-12">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-gold text-xs tracking-[0.2em] uppercase block mb-1">Galería</span>
              <h2 className="text-xl md:text-2xl font-display text-foreground">{productName}</h2>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-gold transition-colors"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        {/* Main Image - Fade animation like CollectionCardMobile */}
        <div className="relative h-full flex items-center justify-center px-4 py-20">
          <div className="relative max-h-[60vh] max-w-full w-full h-full">
            {images.map((image, index) => (
              <motion.img
                key={index}
                src={image}
                alt={`${productName} - Imagen ${index + 1}`}
                className="absolute inset-0 w-full h-full object-contain"
                initial={false}
                animate={{
                  opacity: index === currentIndex ? 1 : 0,
                }}
                transition={{ duration: 0.7 }}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-gold transition-colors z-10"
              >
                <ChevronLeft className="w-6 h-6 text-foreground" />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-gold transition-colors z-10"
              >
                <ChevronRight className="w-6 h-6 text-foreground" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnails */}
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-background via-background/80 to-transparent p-6 pt-12">
          <div className="flex justify-center gap-3">
            {images.map((img, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-16 h-16 md:w-20 md:h-20 overflow-hidden border-2 transition-all duration-300 ${
                  currentIndex === index
                    ? "border-gold scale-110"
                    : "border-border/50 hover:border-gold/50 opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  alt={`${productName} - Miniatura ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
          <div className="text-center mt-4">
            <span className="text-muted-foreground text-sm">
              {currentIndex + 1} / {images.length}
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductGalleryModal;
