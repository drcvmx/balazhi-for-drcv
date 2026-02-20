import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Minus } from "lucide-react";
import { Product } from "@/data/products";

interface ProductComparatorProps {
  products: Product[];
  onRemove: (product: Product) => void;
  onClear: () => void;
}

const ProductComparator = ({ products, onRemove, onClear }: ProductComparatorProps) => {
  if (products.length === 0) return null;

  const specs = [
    { label: "Formato", key: "size" },
    { label: "Acabado", key: "finish" },
    { label: "Grosor", key: "thickness" },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-gold/30 shadow-2xl"
      >
        <div className="container-custom py-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-display text-sm tracking-wider text-gold">
              COMPARAR PRODUCTOS ({products.length}/3)
            </h4>
            <button
              onClick={onClear}
              className="text-xs text-muted-foreground hover:text-gold transition-colors font-display tracking-wider"
            >
              LIMPIAR TODO
            </button>
          </div>

          {/* Comparison Grid */}
          <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
            {/* Labels Column (hidden on mobile) */}
            <div className="hidden md:flex flex-col justify-end pb-4">
              {specs.map((spec) => (
                <div key={spec.key} className="py-2 text-xs text-muted-foreground">
                  {spec.label}
                </div>
              ))}
            </div>

            {/* Product Columns */}
            {products.map((product) => (
              <motion.div
                key={product.id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative bg-secondary/50 border border-border p-3"
              >
                <button
                  onClick={() => onRemove(product)}
                  className="absolute -top-2 -right-2 p-1 bg-destructive text-destructive-foreground rounded-full hover:bg-destructive/80 transition-colors"
                  aria-label="Quitar de comparación"
                >
                  <X size={12} />
                </button>
                
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-video object-cover mb-2"
                />
                <h5 className="font-display text-xs text-gold mb-2 truncate">{product.name}</h5>
                
                <div className="space-y-1">
                  {specs.map((spec) => (
                    <div key={spec.key} className="text-[10px] text-muted-foreground">
                      <span className="md:hidden">{spec.label}: </span>
                      {product.specs[spec.key as keyof typeof product.specs]}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Empty Slots */}
            {Array.from({ length: 3 - products.length }).map((_, i) => (
              <div
                key={`empty-${i}`}
                className="border border-dashed border-border/50 p-3 flex items-center justify-center min-h-[120px]"
              >
                <span className="text-xs text-muted-foreground/50">Añadir producto</span>
              </div>
            ))}
          </div>

          {/* Compare CTA */}
          {products.length >= 2 && (
            <div className="mt-4 pt-4 border-t border-border/50 flex justify-center">
              <a
                href="#contacto"
                className="px-8 py-3 bg-gold text-primary-foreground font-display text-xs tracking-wider hover:bg-gold-light transition-all duration-300"
              >
                COTIZAR SELECCIÓN
              </a>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProductComparator;
