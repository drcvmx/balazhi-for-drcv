import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { Product } from "@/data/products";
import { useState } from "react";

interface ProductLightboxProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
}

const ProductLightbox = ({ product, isOpen, onClose, products }: ProductLightboxProps) => {
  const [zoom, setZoom] = useState(1);
  
  if (!product) return null;

  const currentIndex = products.findIndex((p) => p.id === product.id);
  const hasNext = currentIndex < products.length - 1;
  const hasPrev = currentIndex > 0;

  const handleNext = () => {
    if (hasNext) {
      // This would need to be handled by parent - simplified for now
    }
  };

  const handlePrev = () => {
    if (hasPrev) {
      // This would need to be handled by parent - simplified for now
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm"
          onClick={onClose}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-3 text-muted-foreground hover:text-gold transition-colors z-10"
            aria-label="Cerrar"
          >
            <X size={28} />
          </button>

          {/* Zoom Controls */}
          <div className="absolute top-6 left-6 flex gap-2 z-10">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setZoom((z) => Math.max(1, z - 0.5));
              }}
              className="p-3 bg-secondary text-foreground hover:bg-gold hover:text-primary-foreground transition-colors"
              aria-label="Reducir zoom"
            >
              <ZoomOut size={20} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setZoom((z) => Math.min(3, z + 0.5));
              }}
              className="p-3 bg-secondary text-foreground hover:bg-gold hover:text-primary-foreground transition-colors"
              aria-label="Aumentar zoom"
            >
              <ZoomIn size={20} />
            </button>
          </div>

          {/* Navigation */}
          {hasPrev && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-secondary text-foreground hover:bg-gold hover:text-primary-foreground transition-colors"
              aria-label="Anterior"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          {hasNext && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-secondary text-foreground hover:bg-gold hover:text-primary-foreground transition-colors"
              aria-label="Siguiente"
            >
              <ChevronRight size={24} />
            </button>
          )}

          {/* Image Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-5xl max-h-[80vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.img
              src={product.image}
              alt={product.name}
              className="max-w-full max-h-[80vh] object-contain"
              style={{ scale: zoom }}
              transition={{ duration: 0.2 }}
            />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-card border border-border px-8 py-4"
          >
            <h3 className="font-display text-xl text-gold text-center">{product.name}</h3>
            <p className="text-sm text-muted-foreground text-center mt-1">
              {product.specs.size} | {product.specs.finish} | {product.specs.thickness}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProductLightbox;
