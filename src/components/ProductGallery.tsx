import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ZoomIn, Share2, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { productosData, getAllProducts, ProductoBase, categoryOptions } from "@/data/products";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import MarbleBackground from "./MarbleBackground";

const ProductGallery = () => {
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductoBase | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [productLimit, setProductLimit] = useState(10);

  // Handle responsive product limit
  useEffect(() => {
    const updateLimit = () => {
      if (window.innerWidth < 768) {
        setProductLimit(4);
      } else if (window.innerWidth < 1024) {
        setProductLimit(8);
      } else {
        setProductLimit(10);
      }
    };
    
    updateLimit();
    window.addEventListener('resize', updateLimit);
    return () => window.removeEventListener('resize', updateLimit);
  }, []);

  // Get all products
  const allProducts = useMemo(() => getAllProducts(), []);

  // Filter products by category and search
  const filteredProducts = useMemo(() => {
    let products = activeCategory === "Todas" 
      ? allProducts 
      : allProducts.filter(p => p.categoria === activeCategory);
    
    if (searchQuery.trim()) {
      products = products.filter(p => 
        p.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.descripcion.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return products;
  }, [activeCategory, searchQuery, allProducts]);

  // Count products per category
  const categoryCounts = useMemo(() => {
    return {
      "Todas": allProducts.length,
      "Piedra Sinterizada": productosData.piedraSinterizada.length,
      "Cuarzo": productosData.cuarzo.length,
      "Porcelanato": productosData.porcelanato.length,
      "Piedra Natural": productosData.piedraNatural.length,
    };
  }, [allProducts]);

  const openLightbox = (image: string) => {
    setLightboxImage(image);
    setLightboxOpen(true);
  };

  const openProductModal = (product: ProductoBase) => {
    setSelectedProduct(product);
  };

  const handleShare = async (product: ProductoBase) => {
    if (navigator.share) {
      await navigator.share({
        title: product.nombre,
        text: product.descripcion,
        url: window.location.href,
      });
    }
  };

  return (
    <MarbleBackground className="py-20 px-4 sm:px-6 lg:px-8" overlayOpacity={0.5} imageUrl="/images/textures/marble-dark.jpg">
      <section id="galeria-productos">
        <div className="container-custom overflow-hidden">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            Catálogo Completo
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Nuestros Productos
          </h2>
          <p className="text-stone-400 max-w-2xl mx-auto">
            Explora nuestra colección premium de piedra sinterizada, cuarzo, porcelanato y piedra natural
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="max-w-md mx-auto mb-8"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-stone-900 border border-stone-700 rounded-xl text-white placeholder:text-stone-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Category Tabs - Horizontal scrollable */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex overflow-x-auto scrollbar-hide gap-2 pb-2 px-1 lg:justify-center">
            {categoryOptions.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                  activeCategory === category
                    ? "bg-primary text-stone-950"
                    : "bg-stone-800 text-stone-300 hover:bg-stone-700 hover:text-white"
                }`}
              >
                {category}
                <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                  activeCategory === category 
                    ? "bg-stone-950/20 text-stone-950" 
                    : "bg-stone-700 text-stone-400"
                }`}>
                  {categoryCounts[category as keyof typeof categoryCounts] || 0}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results count */}
        <div className="text-center mb-6">
          <p className="text-stone-500 text-sm">
            Mostrando <span className="text-white font-semibold">{filteredProducts.length}</span> productos
          </p>
        </div>

        {/* Products Grid with limits */}
        <div className="pb-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            <AnimatePresence mode="popLayout">
              {filteredProducts.length > 0 ? (
                filteredProducts.slice(0, productLimit).map((producto, index) => (
                  <motion.div
                    key={producto.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.03 }}
                    className="group relative bg-stone-900 rounded-lg overflow-hidden border border-stone-800 hover:border-primary/50 transition-all duration-300"
                  >
                    {/* Category Badge */}
                    <div className="absolute top-2 left-2 z-10">
                      <span className="bg-charcoal-900/80 backdrop-blur-sm text-white/90 text-[9px] font-bold px-2 py-1 rounded shadow-lg">
                        {producto.categoria}
                      </span>
                    </div>

                    {/* Image */}
                    <div className="relative aspect-square overflow-hidden bg-stone-800">
                      <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute bottom-2 left-2">
                        <span className="bg-gold/95 text-primary-foreground text-[9px] font-display tracking-wider px-2 py-0.5 shadow-sm">
                          {producto.caracteristicas[0]}
                        </span>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-3 flex flex-col">
                      <h3 className="text-xs font-bold text-white mb-1 line-clamp-1 leading-tight">
                        {producto.nombre}
                      </h3>
                      <p className="text-[10px] text-white/70 mb-1">{producto.acabado}</p>
                      <p className="text-[10px] text-stone-500 mb-2">{producto.grosor}</p>
                      
                      <a
                        href="#contacto"
                        className="flex items-center justify-center w-full py-2 bg-primary text-stone-950 text-[10px] font-bold tracking-wider hover:bg-primary/90 transition-all duration-300 rounded"
                      >
                        {producto.categoria === "Piedra Sinterizada" && "VER PIEDRA"}
                        {producto.categoria === "Cuarzo" && "VER CUARZO"}
                        {producto.categoria === "Porcelanato" && "VER PORCELANATO"}
                        {producto.categoria === "Piedra Natural" && "VER PIEDRA"}
                      </a>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full text-center py-16">
                  <p className="text-stone-400 text-lg mb-4">No se encontraron productos</p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory("Todas");
                    }}
                    className="text-primary hover:underline"
                  >
                    Limpiar filtros
                  </button>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Product Detail Modal */}
        <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
          <DialogContent className="max-w-3xl bg-stone-900 border-stone-700 text-white">
            {selectedProduct && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-white">
                    {selectedProduct.nombre}
                  </DialogTitle>
                  <DialogDescription className="text-stone-400">
                    {selectedProduct.categoria} - {selectedProduct.acabado}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid md:grid-cols-2 gap-6 mt-4">
                  <div className="relative rounded-xl overflow-hidden">
                    <img
                      src={selectedProduct.imagen}
                      alt={selectedProduct.nombre}
                      className="w-full h-72 object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
                      onClick={() => openLightbox(selectedProduct.imagen)}
                    />
                    <button
                      onClick={() => openLightbox(selectedProduct.imagen)}
                      className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-white/20 transition-colors"
                    >
                      <ZoomIn className="w-4 h-4" />
                      Ampliar
                    </button>
                  </div>
                  <div>
                    <span className="inline-block bg-primary text-stone-950 text-xs font-bold px-3 py-1.5 rounded-full mb-4">
                      {selectedProduct.categoria}
                    </span>
                    <p className="text-stone-300 mb-6">{selectedProduct.descripcion}</p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between py-2 border-b border-stone-700">
                        <span className="text-stone-400">Medida</span>
                        <span className="font-semibold">{selectedProduct.medida}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-stone-700">
                        <span className="text-stone-400">Acabado</span>
                        <span className="font-semibold">{selectedProduct.acabado}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-stone-700">
                        <span className="text-stone-400">Grosor</span>
                        <span className="font-semibold">{selectedProduct.grosor}</span>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-sm text-stone-400 mb-2">Características</h4>
                      <div className="flex gap-2 flex-wrap">
                        {selectedProduct.caracteristicas.map((carac, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full border border-primary/20"
                          >
                            ✓ {carac}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-sm text-stone-400 mb-2">Aplicaciones</h4>
                      <div className="flex gap-2 flex-wrap">
                        {selectedProduct.aplicaciones.map((app, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-stone-800 text-stone-300 px-3 py-1.5 rounded-full"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href="#contacto"
                      onClick={() => setSelectedProduct(null)}
                      className="block w-full bg-primary hover:bg-primary/90 text-stone-950 font-semibold py-3 px-4 rounded-lg transition-all duration-200 text-center"
                    >
                      Solicitar Cotización
                    </a>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Lightbox */}
        <AnimatePresence>
          {lightboxOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
              onClick={() => setLightboxOpen(false)}
            >
              <button
                className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
                onClick={() => setLightboxOpen(false)}
              >
                <X className="w-8 h-8" />
              </button>
              <motion.img
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                src={lightboxImage}
                alt="Producto ampliado"
                className="max-w-full max-h-[90vh] object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </section>
    </MarbleBackground>
  );
};

export default ProductGallery;
