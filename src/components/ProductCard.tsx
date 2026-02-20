import { motion } from "framer-motion";
import { Expand, Scale, MessageSquareQuote } from "lucide-react";
import { Product } from "@/data/products";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
  index: number;
  viewMode: "grid" | "list";
  isInView: boolean;
  onOpenLightbox: (product: Product) => void;
  onOpenQuickview: (product: Product) => void;
  onToggleCompare: (product: Product) => void;
  isComparing: boolean;
  category?: string;
}

const getButtonText = (category?: string): string => {
  switch (category?.toLowerCase()) {
    case "piedra sinterizada": return "VER PIEDRA";
    case "cuarzo": return "VER CUARZO";
    case "porcelanato": return "VER PORCELANATO";
    case "piedra natural": return "VER PIEDRA";
    default: return "COTIZAR";
  }
};

const ProductCard = ({
  product,
  index,
  viewMode,
  isInView,
  onOpenLightbox,
  onOpenQuickview,
  onToggleCompare,
  isComparing,
  category,
}: ProductCardProps) => {
  const isGridView = viewMode === "grid";
  const buttonText = getButtonText(category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
      className={`group bg-card border border-border hover:border-gold/40 transition-all duration-500 overflow-hidden h-full flex flex-col ${
        isComparing ? "ring-2 ring-gold" : ""
      }`}
    >
      <div className={`flex flex-col h-full ${isGridView ? "" : "sm:flex-row"}`}>
        {/* Image Container - Square on mobile for uniformity */}
        <div
          className={`relative overflow-hidden flex-shrink-0 ${
            isGridView ? "aspect-square md:aspect-[4/3]" : "sm:w-2/5 aspect-square sm:aspect-auto"
          }`}
        >
          <img
            src={product.image}
            alt={`Piedra sinterizada ${product.name}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          
          {/* Collection Badge - Top left on mobile */}
          <div className="absolute top-2 left-2 md:hidden">
            <span className="bg-charcoal-900/80 backdrop-blur-sm text-[9px] text-white/90 font-display tracking-wider px-2 py-1 uppercase">
              Sinterizada
            </span>
          </div>
          
          {/* Overlay Actions - Hidden on mobile */}
          <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:flex items-center justify-center gap-3">
            <button
              onClick={() => onOpenLightbox(product)}
              className="p-3 bg-gold text-primary-foreground hover:bg-gold-light transition-colors"
              aria-label="Ver imagen ampliada"
            >
              <Expand size={20} />
            </button>
            <button
              onClick={() => onOpenQuickview(product)}
              className="p-3 bg-background border border-gold text-gold hover:bg-gold hover:text-primary-foreground transition-colors"
              aria-label="Vista rápida"
            >
              <Scale size={20} />
            </button>
          </div>

          {/* Compare Checkbox - Smaller on mobile */}
          <button
            onClick={() => onToggleCompare(product)}
            className={`absolute top-2 right-2 md:top-3 md:right-3 p-1.5 md:p-2 transition-all duration-300 ${
              isComparing
                ? "bg-gold text-primary-foreground"
                : "bg-background/80 text-muted-foreground hover:bg-gold hover:text-primary-foreground"
            }`}
            aria-label={isComparing ? "Quitar de comparación" : "Añadir a comparación"}
          >
            <Scale size={12} className="md:w-4 md:h-4" />
          </button>

          {/* Feature Badge - Bottom on mobile */}
          <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3">
            {product.features.slice(0, 1).map((feature) => (
              <Badge
                key={feature}
                variant="secondary"
                className="bg-gold/95 text-primary-foreground text-[9px] md:text-[10px] font-display tracking-wider border-0 px-2 py-0.5 md:px-2 md:py-1 shadow-sm"
              >
                {feature}
              </Badge>
            ))}
          </div>
        </div>

        {/* Content - Flex grow to ensure equal heights */}
        <div className={`p-3 md:p-6 flex flex-col flex-grow ${isGridView ? "" : "sm:w-3/5"}`}>
          <div className="flex-grow">
            {/* Product Name */}
            <h3 className="font-display text-xs md:text-xl lg:text-2xl text-gold font-medium mb-1.5 md:mb-3 line-clamp-1 leading-tight">
              {product.name}
            </h3>
            
            {/* Mobile Specs - Clean two-line layout */}
            <div className="md:hidden space-y-1 mb-2">
              <p className="text-[10px] text-foreground/80 leading-snug">
                {product.specs.finish}
              </p>
              <p className="text-[10px] text-muted-foreground">
                {product.specs.thickness} · {product.specs.size.split('×')[0]}cm
              </p>
            </div>
            
            {/* Desktop Specs Grid */}
            <div className="hidden md:grid grid-cols-3 gap-2 mb-4">
              <div className="text-center p-2 bg-secondary/50 border border-border">
                <span className="block text-[10px] text-muted-foreground uppercase tracking-wider">Medida</span>
                <span className="text-xs text-foreground font-medium">{product.specs.size}</span>
              </div>
              <div className="text-center p-2 bg-secondary/50 border border-border">
                <span className="block text-[10px] text-muted-foreground uppercase tracking-wider">Acabado</span>
                <span className="text-xs text-foreground font-medium">{product.specs.finish}</span>
              </div>
              <div className="text-center p-2 bg-secondary/50 border border-border">
                <span className="block text-[10px] text-muted-foreground uppercase tracking-wider">Grosor</span>
                <span className="text-xs text-foreground font-medium">{product.specs.thickness}</span>
              </div>
            </div>

            {/* Description - Desktop only */}
            <p className="text-[11px] md:text-sm text-muted-foreground leading-relaxed line-clamp-2 hidden md:block">
              {product.description}
            </p>
          </div>

          {/* Actions */}
          <div className="mt-auto pt-2 md:mt-6 md:pt-4 md:border-t md:border-border/50">
            {/* Desktop actions */}
            <div className="hidden md:flex flex-wrap gap-3">
              <button
                onClick={() => onOpenQuickview(product)}
                className="flex-1 px-4 py-2.5 border border-border text-foreground text-xs font-display tracking-wider hover:border-gold hover:text-gold transition-all duration-300"
              >
                VER SECUENCIA
              </button>
              <button
                onClick={() => onOpenLightbox(product)}
                className="flex-1 px-4 py-2.5 border border-border text-foreground text-xs font-display tracking-wider hover:border-gold hover:text-gold transition-all duration-300"
              >
                VER APLICACIÓN
              </button>
              <a
                href="#contacto"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gold text-primary-foreground text-xs font-display tracking-wider hover:bg-gold-light transition-all duration-300"
              >
                <MessageSquareQuote size={14} />
                {buttonText}
              </a>
            </div>
            
            {/* Mobile CTA - Clean premium button */}
            <a
              href="#contacto"
              className="md:hidden flex items-center justify-center gap-1.5 w-full py-2.5 bg-gold text-primary-foreground text-[10px] font-display tracking-widest hover:bg-gold-light transition-all duration-300"
            >
              <MessageSquareQuote size={10} />
              {buttonText}
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
