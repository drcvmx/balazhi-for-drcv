import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Minus } from "lucide-react";
import { Product } from "@/data/products";
import { Badge } from "@/components/ui/badge";

interface ProductQuickviewProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductQuickview = ({ product, isOpen, onClose }: ProductQuickviewProps) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative bg-card border border-border max-w-4xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-gold transition-colors z-10"
              aria-label="Cerrar"
            >
              <X size={24} />
            </button>

            <div className="grid md:grid-cols-2">
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Details */}
              <div className="p-8 flex flex-col justify-between">
                <div>
                  {/* Header */}
                  <div className="mb-6">
                    <span className="text-xs text-gold font-display tracking-widest">PIEDRA SINTERIZADA</span>
                    <h2 className="font-display text-3xl text-foreground font-medium mt-2">
                      {product.name}
                    </h2>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {product.description}
                  </p>

                  {/* Specifications Table */}
                  <div className="space-y-4 mb-6">
                    <h4 className="text-sm font-display tracking-wider text-foreground border-b border-border pb-2">
                      ESPECIFICACIONES TÉCNICAS
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="text-sm text-muted-foreground">Formato</span>
                        <span className="text-sm text-foreground font-medium">{product.specs.size}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="text-sm text-muted-foreground">Acabado</span>
                        <span className="text-sm text-foreground font-medium">{product.specs.finish}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="text-sm text-muted-foreground">Grosor</span>
                        <span className="text-sm text-foreground font-medium">{product.specs.thickness}</span>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-display tracking-wider text-foreground border-b border-border pb-2 mb-4">
                      CARACTERÍSTICAS
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {product.features.map((feature) => (
                        <Badge
                          key={feature}
                          className="bg-gold/10 text-gold border border-gold/30 text-xs font-display tracking-wider"
                        >
                          <Check size={12} className="mr-1" />
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Applications */}
                  <div>
                    <h4 className="text-sm font-display tracking-wider text-foreground border-b border-border pb-2 mb-4">
                      APLICACIONES
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {product.applications.map((app) => (
                        <span
                          key={app}
                          className="px-3 py-1.5 bg-secondary text-foreground text-xs font-display tracking-wider"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-8 pt-6 border-t border-border">
                  <a
                    href="#contacto"
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gold text-primary-foreground font-display text-sm tracking-wider hover:bg-gold-light transition-all duration-300"
                  >
                    SOLICITAR COTIZACIÓN
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProductQuickview;
