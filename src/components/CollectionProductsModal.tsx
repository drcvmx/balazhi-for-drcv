import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { ProductoBase, productosData } from "@/data/products";

interface CollectionProductsModalProps {
  isOpen: boolean;
  onClose: () => void;
  collectionId: string;
  collectionTitle: string;
}

const getProductsByCollectionId = (id: string): ProductoBase[] => {
  switch (id) {
    case "piedra-sinterizada":
      return productosData.piedraSinterizada;
    case "cuarzo":
      return productosData.cuarzo;
    case "porcelanato":
      return productosData.porcelanato;
    case "piedra-natural":
      return productosData.piedraNatural;
    default:
      return [];
  }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.3,
      when: "beforeChildren" as const,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

const headerVariants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 30,
      delay: 0.1,
    },
  },
};

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.9,
    rotateX: 15,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      type: "spring" as const,
      stiffness: 200,
      damping: 20,
    },
  },
};

const CollectionProductsModal = ({
  isOpen,
  onClose,
  collectionId,
  collectionTitle,
}: CollectionProductsModalProps) => {
  const products = getProductsByCollectionId(collectionId);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[70] bg-[#0a0a0a] overflow-y-auto"
        >
          {/* Header */}
          <motion.div
            variants={headerVariants}
            className="sticky top-0 z-20 bg-[#0a0a0a] border-b border-charcoal-700"
          >
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 300, delay: 0.3 }}
                  className="w-1 h-8 bg-gold rounded-full"
                />
                <h2 className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-foreground pr-12">
                  {collectionTitle}
                </h2>
              </div>
              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 400, delay: 0.4 }}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="fixed top-3 right-3 md:top-4 md:right-4 z-30 p-2.5 rounded-full bg-charcoal-700 hover:bg-charcoal-600 text-white transition-colors shadow-lg"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5 md:w-6 md:h-6" />
              </motion.button>
            </div>
          </motion.div>

          {/* Products Grid */}
          <div className="container mx-auto px-4 py-8">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground mb-6"
            >
              {products.length} productos disponibles
            </motion.p>
            
            <motion.div
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6"
              style={{ perspective: "1000px" }}
            >
              {products.map((product) => (
                <motion.div
                  key={product.id}
                  variants={cardVariants}
                  whileHover={{ 
                    y: -8, 
                    scale: 1.02,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                  className="bg-charcoal-800 rounded-lg sm:rounded-xl overflow-hidden group cursor-pointer h-full flex flex-col"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Image - Square on mobile */}
                  <div className="aspect-square sm:aspect-[4/3] overflow-hidden relative flex-shrink-0">
                    <motion.img
                      src={product.imagen}
                      alt={product.nombre}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    />
                    {/* Category badge on mobile */}
                    <div className="absolute top-2 left-2 sm:hidden">
                      <span className="bg-charcoal-900/80 backdrop-blur-sm text-[9px] text-white/90 font-display tracking-wider px-2 py-1 uppercase">
                        {product.categoria}
                      </span>
                    </div>
                    {/* Feature badge */}
                    <div className="absolute bottom-2 left-2">
                      <span className="bg-gold/95 text-primary-foreground text-[9px] sm:text-xs font-display tracking-wider px-2 py-0.5 sm:py-1 shadow-sm">
                        {product.caracteristicas[0]}
                      </span>
                    </div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 to-transparent hidden sm:block"
                    />
                  </div>
                  
                  {/* Content */}
                  <div className="p-3 sm:p-4 flex flex-col flex-grow">
                    <div className="flex-grow">
                      <h3 className="text-xs sm:text-lg font-semibold text-foreground mb-1.5 sm:mb-2 line-clamp-1 leading-tight">
                        {product.nombre}
                      </h3>
                      
                      {/* Mobile specs */}
                      <div className="sm:hidden space-y-1 mb-2">
                        <p className="text-[10px] text-foreground/80">{product.acabado}</p>
                        <p className="text-[10px] text-muted-foreground">{product.grosor}</p>
                      </div>
                      
                      {/* Desktop content */}
                      <p className="hidden sm:block text-muted-foreground text-sm mb-3 line-clamp-2">
                        {product.descripcion}
                      </p>
                      <div className="hidden sm:flex flex-wrap gap-2 mb-3">
                        <span className="text-xs bg-charcoal-700 text-white/80 px-2 py-1 rounded">
                          {product.medida}
                        </span>
                        <span className="text-xs bg-charcoal-700 text-white/80 px-2 py-1 rounded">
                          {product.acabado}
                        </span>
                      </div>
                      <div className="hidden sm:flex flex-wrap gap-1">
                        {product.caracteristicas.slice(1, 3).map((feat, i) => (
                          <span
                            key={i}
                            className="text-xs text-gold/80 bg-gold/10 px-2 py-0.5 rounded"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Mobile CTA */}
                    <a
                      href="#contacto"
                      className="sm:hidden mt-2 flex items-center justify-center w-full py-2.5 bg-gold text-primary-foreground text-[10px] font-display tracking-widest hover:bg-gold-light transition-all duration-300"
                    >
                      COTIZAR
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CollectionProductsModal;
