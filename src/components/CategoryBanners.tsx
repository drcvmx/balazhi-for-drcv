import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { FileText, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import MarbleBackground from "./MarbleBackground";
import PDFViewerModal from "./PDFViewerModal";
import TarjasCarouselModal from "./TarjasCarouselModal";

// Import tarja images
import tarjaBlanco from "@/assets/tarja-hyst-blanco.png";
import tarjaNegro from "@/assets/tarja-hyst-negro.png";

// Collection data with PDF links and banner previews
const collections = [
  {
    id: "piedra-sinterizada",
    title: "Piedra Sinterizada",
    subtitle: "Tecnología y elegancia en cada placa",
    image: "/images/banners/banner-piedra-sinterizada.png",
    mobileBanner: "/images/banners/mobile/banner-piedra-sinterizada.png",
    badge: { text: "PREMIUM", color: "bg-gold" },
    pdfUrl: "https://drive.google.com/file/d/1gH8uyzZiAKaAgXLhYj9_Silmcjeyyxaq/view?usp=drive_link",
    route: "/coleccion/piedra-sinterizada",
    type: "pdf" as const,
  },
  {
    id: "cuarzo",
    title: "Cuarzo Premium",
    subtitle: "Durabilidad excepcional para tus espacios",
    image: "/images/banners/banner-cuarzo.png",
    mobileBanner: "/images/banners/mobile/banner-cuarzo.png",
    badge: { text: "PREMIUM", color: "bg-gold" },
    pdfUrl: "https://drive.google.com/file/d/1Sbji9ZNH4GRnYVosQae5TbzFCKHGrF-F/view?usp=drive_link",
    route: "/coleccion/cuarzo",
    type: "pdf" as const,
  },
  {
    id: "porcelanato",
    title: "Porcelanato de Lujo",
    subtitle: "Resistencia y belleza sin límites",
    image: "/images/banners/banner-porcelanato.png",
    mobileBanner: "/images/banners/mobile/banner-porcelanato.png",
    badge: { text: "CALIDAD", color: "bg-muted-foreground" },
    pdfUrl: "https://drive.google.com/file/d/1bNGIdJVBcm4BFAQNFSEEcf-_V88lIyNt/view?usp=drive_link",
    route: "/coleccion/porcelanato",
    type: "pdf" as const,
  },
  {
    id: "tarjas-hyst",
    title: "Tarjas HYST",
    subtitle: "Elegancia funcional en piedra sinterizada",
    images: [tarjaBlanco, tarjaNegro],
    mobileBanner: "/images/banners/mobile/banner-tarjas.png",
    badge: { text: "NUEVO", color: "bg-emerald-600" },
    pdfUrl: "",
    route: "/tarjas-hyst",
    type: "carousel" as const,
  },
];

// Desktop Collection Card for PDF (uses mobileBanner image)
const PDFCollectionCard = ({
  collection,
  onViewCatalog,
  onViewCollection,
}: {
  collection: { id: string; title: string; subtitle: string; mobileBanner: string; badge: { text: string; color: string }; route: string };
  onViewCatalog: () => void;
  onViewCollection: () => void;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="group relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Background Image - using mobileBanner */}
      <motion.img
        src={collection.mobileBanner}
        alt={collection.title}
        className="absolute inset-0 w-full h-full object-cover"
        animate={{ scale: isHovered ? 1.1 : 1 }}
        transition={{ duration: 0.8 }}
      />

      {/* Subtle gradient overlay for buttons visibility */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/80 to-transparent" />

      {/* Action Buttons */}
      <div className="absolute bottom-4 left-4 right-4 flex gap-3">
        <Button
          size="sm"
          className="bg-gold hover:bg-gold/90 text-primary-foreground flex-1"
          onClick={(e) => {
            e.stopPropagation();
            onViewCatalog();
          }}
        >
          <FileText className="w-4 h-4 mr-2" />
          Ver Catálogo PDF
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="border-gold/50 text-gold hover:bg-gold/10 flex-1 bg-background/60 backdrop-blur-sm"
          onClick={(e) => {
            e.stopPropagation();
            onViewCollection();
          }}
        >
          Ver Colección
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
};

// Desktop Collection Card for HYST (uses mobileBanner image)
const HYSTCollectionCard = ({
  collection,
  onViewCatalog,
  onViewCollection,
}: {
  collection: { id: string; title: string; subtitle: string; images: string[]; mobileBanner: string; badge: { text: string; color: string }; route: string };
  onViewCatalog: () => void;
  onViewCollection: () => void;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="group relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Background Image - using mobileBanner */}
      <motion.img
        src={collection.mobileBanner}
        alt={collection.title}
        className="absolute inset-0 w-full h-full object-cover"
        animate={{ scale: isHovered ? 1.1 : 1 }}
        transition={{ duration: 0.8 }}
      />

      {/* Subtle gradient overlay for buttons visibility */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/80 to-transparent" />

      {/* Action Buttons */}
      <div className="absolute bottom-4 left-4 right-4 flex gap-3">
        <Button
          size="sm"
          className="bg-gold hover:bg-gold/90 text-primary-foreground flex-1"
          onClick={(e) => {
            e.stopPropagation();
            onViewCatalog();
          }}
        >
          Ver Modelos
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="border-gold/50 text-gold hover:bg-gold/10 flex-1 bg-background/60 backdrop-blur-sm"
          onClick={(e) => {
            e.stopPropagation();
            onViewCollection();
          }}
        >
          Ver Colección
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
};

// Mobile Collection Card for PDF
const PDFCollectionCardMobile = ({
  collection,
  onViewCatalog,
  onViewCollection,
}: {
  collection: { id: string; title: string; subtitle: string; image: string; mobileBanner: string; badge: { text: string; color: string }; route: string };
  onViewCatalog: () => void;
  onViewCollection: () => void;
}) => {
  return (
    <div className="relative rounded-xl overflow-hidden bg-card border border-border/30">
      {/* Mobile Banner Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={collection.mobileBanner}
          alt={collection.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Buttons */}
      <div className="p-3 flex gap-2">
        <Button
          size="sm"
          className="bg-gold hover:bg-gold/90 text-primary-foreground flex-1 text-xs"
          onClick={onViewCatalog}
        >
          <FileText className="w-3 h-3 mr-1" />
          Catálogo PDF
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="border-gold/50 text-gold hover:bg-gold/10 flex-1 text-xs"
          onClick={onViewCollection}
        >
          Colección
          <ArrowRight className="w-3 h-3 ml-1" />
        </Button>
      </div>
    </div>
  );
};

// Mobile Collection Card for HYST
const HYSTCollectionCardMobile = ({
  collection,
  onViewCatalog,
  onViewCollection,
}: {
  collection: { id: string; title: string; subtitle: string; images: string[]; mobileBanner: string; badge: { text: string; color: string }; route: string };
  onViewCatalog: () => void;
  onViewCollection: () => void;
}) => {
  return (
    <div className="relative rounded-xl overflow-hidden bg-card border border-border/30">
      {/* Mobile Banner Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={collection.mobileBanner}
          alt={collection.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Buttons */}
      <div className="p-3 flex gap-2">
        <Button
          size="sm"
          className="bg-gold hover:bg-gold/90 text-primary-foreground flex-1 text-xs"
          onClick={onViewCatalog}
        >
          Ver Modelos
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="border-gold/50 text-gold hover:bg-gold/10 flex-1 text-xs"
          onClick={onViewCollection}
        >
          Colección
          <ArrowRight className="w-3 h-3 ml-1" />
        </Button>
      </div>
    </div>
  );
};

const CategoryBanners = () => {
  const navigate = useNavigate();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    containScroll: "trimSnaps",
    loop: true,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [tarjasModalOpen, setTarjasModalOpen] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState({ url: "", title: "" });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi]
  );

  const handleViewCatalog = (collection: typeof collections[0]) => {
    if (collection.type === "carousel") {
      setTarjasModalOpen(true);
    } else {
      setSelectedPdf({ url: collection.pdfUrl, title: collection.title });
      setPdfModalOpen(true);
    }
  };

  const handleViewCollection = (route: string) => {
    navigate(route);
  };

  return (
    <>
      <MarbleBackground
        className="py-16 md:py-20"
        overlayOpacity={0.45}
        imageUrl="/images/textures/marble-nero-marquina.jpg"
      >
        <section id="colecciones">
          <div className="container mx-auto px-4">
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
                Nuestras <span className="text-gold">Colecciones</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Explora nuestros catálogos digitales y descubre materiales premium para tus proyectos
              </p>
            </motion.div>

            {/* Desktop/Tablet Grid */}
            <div className="hidden md:grid md:grid-cols-2 gap-6">
              {collections.map((collection, index) => (
                <motion.div
                  key={collection.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {collection.type === "carousel" ? (
                    <HYSTCollectionCard
                      collection={collection as any}
                      onViewCatalog={() => handleViewCatalog(collection)}
                      onViewCollection={() => handleViewCollection(collection.route)}
                    />
                  ) : (
                    <PDFCollectionCard
                      collection={collection as any}
                      onViewCatalog={() => handleViewCatalog(collection)}
                      onViewCollection={() => handleViewCollection(collection.route)}
                    />
                  )}
                </motion.div>
              ))}
            </div>

            {/* Mobile Carousel */}
            <div className="md:hidden relative">
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex">
                  {collections.map((collection, index) => (
                    <motion.div
                      key={collection.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex-[0_0_88%] min-w-0 px-2"
                    >
                      {collection.type === "carousel" ? (
                        <HYSTCollectionCardMobile
                          collection={collection as any}
                          onViewCatalog={() => handleViewCatalog(collection)}
                          onViewCollection={() => handleViewCollection(collection.route)}
                        />
                      ) : (
                        <PDFCollectionCardMobile
                          collection={collection as any}
                          onViewCatalog={() => handleViewCatalog(collection)}
                          onViewCollection={() => handleViewCollection(collection.route)}
                        />
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Swipe indicator */}
              <div className="flex flex-col items-center mt-6 gap-3">
                <div className="flex gap-2">
                  {collections.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => scrollTo(index)}
                      className={`rounded-full transition-all duration-300 ${
                        index === selectedIndex
                          ? "w-8 h-2 bg-gold"
                          : "w-2 h-2 bg-white/30 hover:bg-white/50"
                      }`}
                      aria-label={`Ir a colección ${index + 1}`}
                    />
                  ))}
                </div>

                <motion.div
                  className="flex items-center gap-2 text-white/40 text-xs"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  <motion.span
                    animate={{ x: [-3, 3, -3] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  >
                    ←
                  </motion.span>
                  <span>Desliza para ver más</span>
                  <motion.span
                    animate={{ x: [3, -3, 3] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  >
                    →
                  </motion.span>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </MarbleBackground>

      {/* PDF Viewer Modal */}
      <PDFViewerModal
        isOpen={pdfModalOpen}
        onClose={() => setPdfModalOpen(false)}
        pdfUrl={selectedPdf.url}
        title={selectedPdf.title}
      />

      {/* Tarjas Carousel Modal */}
      <TarjasCarouselModal
        isOpen={tarjasModalOpen}
        onClose={() => setTarjasModalOpen(false)}
      />
    </>
  );
};

export default CategoryBanners;
