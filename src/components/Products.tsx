import { motion, useInView } from "framer-motion";
import { useRef, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Grid3X3, List, SlidersHorizontal, ArrowRight, ChevronRight } from "lucide-react";
import { products as allProducts, finishOptions, applicationOptions, Product, getAllProducts, getProductsByCategory, ProductoBase } from "@/data/products";
import ProductCard from "./ProductCard";
import ProductLightbox from "./ProductLightbox";
import ProductQuickview from "./ProductQuickview";
import ProductComparator from "./ProductComparator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useIsMobile } from "@/hooks/use-mobile";

const collectionTabs = [
  { id: "todas", name: "Todas", route: "/productos" },
  { id: "piedra-sinterizada", name: "Piedra Sinterizada", route: "/coleccion/piedra-sinterizada" },
  { id: "cuarzo", name: "Cuarzo", route: "/coleccion/cuarzo" },
  { id: "porcelanato", name: "Porcelanato", route: "/coleccion/porcelanato" },
  { id: "piedra-natural", name: "Piedra Natural", route: "/coleccion/piedra-natural" },
];

const Products = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isMobile = useIsMobile();
  
  // State
  const [activeTab, setActiveTab] = useState("todas");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [finishFilter, setFinishFilter] = useState("Todos");
  const [applicationFilter, setApplicationFilter] = useState("Todas");
  const [lightboxProduct, setLightboxProduct] = useState<Product | null>(null);
  const [quickviewProduct, setQuickviewProduct] = useState<Product | null>(null);
  const [compareProducts, setCompareProducts] = useState<Product[]>([]);

  // Get active tab info
  const activeTabInfo = collectionTabs.find(tab => tab.id === activeTab) || collectionTabs[0];

  // Filtered products based on active tab (for tablet/desktop)
  const tabFilteredProducts = useMemo(() => {
    if (activeTab === "todas") {
      return allProducts;
    }
    const categoryName = collectionTabs.find(t => t.id === activeTab)?.name || "";
    // Map legacy products by filtering based on category-like logic
    // Since legacy products are all "Piedra Sinterizada", we filter accordingly
    if (activeTab === "piedra-sinterizada") {
      return allProducts; // All legacy products are Piedra Sinterizada
    }
    // For other categories, return empty or subset
    return [];
  }, [activeTab]);

  // Products for display (limited to 4 for tablet/desktop)
  const displayProducts = useMemo(() => {
    const filtered = tabFilteredProducts.filter((product) => {
      const matchesFinish = finishFilter === "Todos" || product.specs.finish === finishFilter;
      const matchesApplication = applicationFilter === "Todas" || product.applications.includes(applicationFilter);
      return matchesFinish && matchesApplication;
    });
    
    // For tablet/desktop, limit to 4 products
    if (!isMobile) {
      return filtered.slice(0, 4);
    }
    return filtered;
  }, [tabFilteredProducts, finishFilter, applicationFilter, isMobile]);

  // All filtered products (for mobile - shows all)
  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const matchesFinish = finishFilter === "Todos" || product.specs.finish === finishFilter;
      const matchesApplication = applicationFilter === "Todas" || product.applications.includes(applicationFilter);
      return matchesFinish && matchesApplication;
    });
  }, [finishFilter, applicationFilter]);

  // Handlers
  const handleToggleCompare = (product: Product) => {
    setCompareProducts((prev) => {
      const isAlreadyComparing = prev.some((p) => p.id === product.id);
      if (isAlreadyComparing) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, product];
    });
  };

  const handleRemoveFromCompare = (product: Product) => {
    setCompareProducts((prev) => prev.filter((p) => p.id !== product.id));
  };

  const handleClearCompare = () => {
    setCompareProducts([]);
  };

  // Products to show based on device
  const productsToShow = isMobile ? filteredProducts : displayProducts;

  return (
    <section id="productos" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 border border-gold/50 text-gold text-sm font-display tracking-widest mb-6">
            NUESTROS PRODUCTOS
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium mb-4">
            Piedra Sinterizada <span className="text-gradient-gold">Premium</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            También conocida como piedra tecnológica. Un nuevo tipo de placa hecha con materiales 
            100% naturales, con impresión digital de muy alta calidad.
          </p>
        </motion.div>

        {/* Collection Tabs - Only for Tablet/Desktop */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <div className="flex justify-center">
              <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 px-1 max-w-full">
                {collectionTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-5 py-2.5 font-display text-sm tracking-wider transition-all duration-300 whitespace-nowrap rounded-full ${
                      activeTab === tab.id
                        ? "bg-gold text-primary-foreground shadow-lg shadow-gold/20"
                        : "border border-border text-muted-foreground hover:border-gold hover:text-gold bg-secondary/30"
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Legacy Categories - Only for Mobile */}
        {isMobile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-10"
          >
            {collectionTabs.slice(1).map((category, index) => (
              <button
                key={category.id}
                className={`px-6 py-2.5 font-display text-sm tracking-wider transition-all duration-300 ${
                  index === 0
                    ? "bg-gold text-primary-foreground"
                    : "border border-border text-muted-foreground hover:border-gold hover:text-gold"
                }`}
              >
                {category.name}
              </button>
            ))}
          </motion.div>
        )}

        {/* Filters & View Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-between gap-4 mb-8 p-4 bg-secondary/30 border border-border"
        >
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <SlidersHorizontal size={16} />
              <span className="text-xs font-display tracking-wider">FILTROS:</span>
            </div>
            
            <Select value={finishFilter} onValueChange={setFinishFilter}>
              <SelectTrigger className="w-[160px] bg-background border-border text-sm">
                <SelectValue placeholder="Acabado" />
              </SelectTrigger>
              <SelectContent>
                {finishOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={applicationFilter} onValueChange={setApplicationFilter}>
              <SelectTrigger className="w-[160px] bg-background border-border text-sm">
                <SelectValue placeholder="Aplicación" />
              </SelectTrigger>
              <SelectContent>
                {applicationOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 bg-background border border-border p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 transition-colors ${
                viewMode === "grid"
                  ? "bg-gold text-primary-foreground"
                  : "text-muted-foreground hover:text-gold"
              }`}
              aria-label="Vista de cuadrícula"
            >
              <Grid3X3 size={18} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 transition-colors ${
                viewMode === "list"
                  ? "bg-gold text-primary-foreground"
                  : "text-muted-foreground hover:text-gold"
              }`}
              aria-label="Vista de lista"
            >
              <List size={18} />
            </button>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mb-6"
        >
          <span className="text-sm text-muted-foreground">
            Mostrando <span className="text-gold font-medium">{productsToShow.length}</span> productos
            {!isMobile && tabFilteredProducts.length > 4 && (
              <span className="text-muted-foreground/70"> de {tabFilteredProducts.length}</span>
            )}
          </span>
        </motion.div>

        {/* Products Grid - 2 cols mobile, 2 cols tablet/desktop */}
        <div className={`grid ${
          viewMode === "grid" 
            ? "grid-cols-2 gap-3 md:gap-8" 
            : "grid-cols-1 gap-4"
        }`}>
          {productsToShow.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              viewMode={viewMode}
              isInView={isInView}
              onOpenLightbox={setLightboxProduct}
              onOpenQuickview={setQuickviewProduct}
              onToggleCompare={handleToggleCompare}
              isComparing={compareProducts.some((p) => p.id === product.id)}
            />
          ))}
        </div>

        {/* Empty State */}
        {productsToShow.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-muted-foreground mb-4">No se encontraron productos con los filtros seleccionados.</p>
            <button
              onClick={() => {
                setFinishFilter("Todos");
                setApplicationFilter("Todas");
              }}
              className="text-gold font-display text-sm tracking-wider hover:underline"
            >
              LIMPIAR FILTROS
            </button>
          </motion.div>
        )}

        {/* "Ver todos" Button - Only for Tablet/Desktop */}
        {!isMobile && productsToShow.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mt-10"
          >
            <Link
              to={activeTabInfo.route}
              className="inline-flex items-center gap-2 px-6 py-3 border border-gold/50 text-gold font-display text-sm tracking-wider hover:bg-gold hover:text-primary-foreground transition-all duration-300 group"
            >
              Ver todos
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        )}

        {/* CTA - Full catalog (only on mobile or as secondary) */}
        {isMobile && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mt-16"
          >
            <a
              href="#contacto"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-primary-foreground font-display text-sm tracking-wider hover:bg-gold-light transition-all duration-300"
            >
              VER CATÁLOGO COMPLETO
              <ArrowRight size={18} />
            </a>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <ProductLightbox
        product={lightboxProduct}
        isOpen={!!lightboxProduct}
        onClose={() => setLightboxProduct(null)}
        products={allProducts}
      />

      {/* Quickview */}
      <ProductQuickview
        product={quickviewProduct}
        isOpen={!!quickviewProduct}
        onClose={() => setQuickviewProduct(null)}
      />

      {/* Comparator */}
      <ProductComparator
        products={compareProducts}
        onRemove={handleRemoveFromCompare}
        onClear={handleClearCompare}
      />
    </section>
  );
};

export default Products;
