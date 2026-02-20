import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useMemo } from "react";
import { ChevronDown, Search, ArrowRight } from "lucide-react";

const faqCategories = [
  {
    category: "Piedra Sinterizada",
    icon: "◆",
    faqs: [
      {
        id: "ps1",
        question: "¿Qué es la piedra sinterizada de Balázhi Stone?",
        answer: "La piedra sinterizada de Balázhi Stone es un material de construcción innovador que combina la belleza estética del mármol y otras piedras naturales con las propiedades técnicas superiores de la cerámica y la porcelana. Está compuesta por una mezcla de minerales naturales que se someten a un proceso de sinterización a alta temperatura.",
      },
      {
        id: "ps2",
        question: "¿Cuáles son las dimensiones disponibles de la piedra sinterizada?",
        answer: "Las dimensiones disponibles de la piedra sinterizada de Balázhi Stone son de 3.20 metros de largo por 1.60 metros de alto, con un espesor de 12 milímetros.",
      },
      {
        id: "ps3",
        question: "¿Cuáles son las ventajas de la piedra sinterizada frente a otros materiales?",
        answer: "Algunas de las ventajas de la piedra sinterizada de Balázhi Stone incluyen su alta resistencia al rayado, la abrasión, las manchas y los productos químicos. Además, es un material no poroso, lo que la hace altamente resistente a la absorción de agua y a las bacterias. También es resistente a las altas temperaturas y a la decoloración debido a la exposición solar.",
      },
      {
        id: "ps4",
        question: "¿En qué aplicaciones se puede utilizar la piedra sinterizada?",
        answer: "La piedra sinterizada de Balázhi Stone es versátil y se puede utilizar en una amplia gama de aplicaciones. Se puede emplear como encimeras de cocina y baño, revestimientos de pared, pisos, mesas, fachadas y mucho más. Su tamaño grande permite cubrir áreas extensas sin interrupciones.",
      },
      {
        id: "ps5",
        question: "¿Cómo se instala la piedra sinterizada?",
        answer: "La instalación de la piedra sinterizada de Balázhi Stone se realiza mediante técnicas de colocación similares a las utilizadas para otros materiales de construcción, como la cerámica o el mármol. Es importante contar con profesionales experimentados en su instalación para garantizar un resultado óptimo. Les recomendamos ver nuestros videos de instalación y corte para mayor orientación.",
      },
      {
        id: "ps6",
        question: "¿Cómo se debe limpiar y mantener la piedra sinterizada?",
        answer: "La piedra sinterizada de Balázhi Stone es fácil de mantener. Se recomienda limpiarla regularmente con agua y un detergente suave. Evita el uso de productos químicos agresivos o abrasivos. Además, es importante secar bien la superficie después de la limpieza.",
      },
      {
        id: "ps7",
        question: "¿Qué gama de colores tiene la piedra sinterizada?",
        answer: "Balázhi Stone ofrece una amplia gama de colores y diseños para adaptarse a diferentes estilos y preferencias. Puedes encontrar opciones que imitan la apariencia de mármoles, piedras naturales, maderas y otros materiales, brindando una variedad de opciones estéticas.",
      },
    ],
  },
  {
    category: "Porcelanato",
    icon: "◇",
    faqs: [
      {
        id: "po1",
        question: "¿Por qué elegir porcelanatos Balázhi Stone para mi proyecto?",
        answer: "Los porcelanatos Balázhi se destacan por su durabilidad y resistencia excepcionales. Están fabricados con materiales de alta calidad, lo que los hace ideales para áreas de alto tránsito, tanto residenciales como comerciales. Además, su versatilidad en acabados y tamaños permite adaptarlos a cualquier estilo y diseño arquitectónico.",
      },
      {
        id: "po2",
        question: "¿Cuál es el grosor de los porcelanatos Balázhi Stone?",
        answer: "Los porcelanatos Balázhi tienen un grosor de 9 mm, lo que les proporciona una alta resistencia y durabilidad para resistir el uso diario en distintos entornos.",
      },
      {
        id: "po3",
        question: "¿En qué tipos de espacios puedo instalar los porcelanatos?",
        answer: "Los porcelanatos Balázhi son ideales para una amplia variedad de pisos y muros. Su versatilidad en diseño y resistencia los convierte en la opción perfecta para cualquier proyecto arquitectónico, tanto en interiores como exteriores.",
      },
    ],
  },
  {
    category: "Cuarzo",
    icon: "◈",
    faqs: [
      {
        id: "cu1",
        question: "¿Las placas de cuarzo Balázhi Stone son fáciles de mantener?",
        answer: "Sí, las placas de cuarzo Balázhi Stone requieren un mantenimiento mínimo. Son resistentes a manchas y daños, lo que facilita su limpieza con productos suaves y un paño. A diferencia de otros materiales, no necesitan selladores adicionales, lo que las hace aún más fáciles de mantener impecables.",
      },
      {
        id: "cu2",
        question: "¿Son adecuadas las placas de cuarzo para proyectos de alto tránsito?",
        answer: "Absolutamente. Las placas de cuarzo Balázhi Stone están diseñadas para soportar el uso intensivo, por lo que son perfectas para cocinas, baños, restaurantes y oficinas. Su resistencia a golpes, rayaduras y manchas las convierte en una excelente opción para áreas de alto tránsito.",
      },
      {
        id: "cu3",
        question: "¿Cuáles son las dimensiones de las placas de cuarzo?",
        answer: "Las placas de cuarzo Balázhi Stone tienen un tamaño de 3.22 x 1.63 metros, ofreciendo amplias superficies para aplicaciones en mesas, encimeras, cubiertas y más, adaptándose a diversas necesidades de diseño.",
      },
    ],
  },
  {
    category: "Mármol",
    icon: "◊",
    faqs: [
      {
        id: "ma1",
        question: "¿Qué hace único al mármol Balázhi Stone?",
        answer: "El mármol Balázhi Stone es sinónimo de lujo y elegancia natural. Cada pieza es única, con vetas y colores exclusivos que realzan la belleza de cualquier espacio. Además, su fabricación bajo altos estándares garantiza durabilidad y calidad inigualable para proyectos residenciales y comerciales.",
      },
      {
        id: "ma2",
        question: "¿Dónde se puede utilizar el mármol Balázhi Stone?",
        answer: "El mármol Balázhi Stone es ideal para una variedad de aplicaciones interiores, como pisos, paredes, encimeras de baño, mesas y chimeneas. Su sofisticación lo convierte en una elección destacada para proyectos que buscan un acabado clásico y refinado.",
      },
      {
        id: "ma3",
        question: "¿El mármol Balázhi Stone es resistente?",
        answer: "Sí, el mármol Balázhi Stone es un material duradero cuando se usa en las aplicaciones adecuadas y se le da el mantenimiento necesario. Aunque es más delicado que el cuarzo o el porcelanato, ofrece una belleza atemporal que justifica su cuidado adicional.",
      },
    ],
  },
];

// Flatten all FAQs for search
const allFaqs = faqCategories.flatMap((cat) =>
  cat.faqs.map((faq) => ({ ...faq, category: cat.category, icon: cat.icon }))
);

interface FAQItemProps {
  faq: (typeof allFaqs)[0];
  isOpen: boolean;
  onToggle: () => void;
  index: number;
  showCategory?: boolean;
}

const FAQItem = ({ faq, isOpen, onToggle, index, showCategory = false }: FAQItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.02 }}
    >
      <div
        className={`
          relative rounded-lg overflow-hidden transition-all duration-300
          bg-card/30 backdrop-blur-sm border border-border/15
          ${isOpen 
            ? 'border-gold/25 bg-card/40' 
            : 'hover:border-gold/15 hover:bg-card/35'
          }
        `}
      >
        <button
          onClick={onToggle}
          className="w-full text-left px-4 py-3"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              {showCategory && (
                <span className="text-[10px] text-gold/60 font-display tracking-wider mb-1 block">
                  {faq.icon} {faq.category.toUpperCase()}
                </span>
              )}
              <span className={`
                font-display text-xs lg:text-sm tracking-wide leading-snug block
                transition-colors duration-300
                ${isOpen ? 'text-gold' : 'text-foreground/80'}
              `}>
                {faq.question}
              </span>
            </div>
            
            <div className={`
              w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0
              transition-all duration-300
              ${isOpen ? 'bg-gold/15 rotate-180' : 'bg-border/20 rotate-0'}
            `}>
              <ChevronDown 
                size={14} 
                className={isOpen ? 'text-gold' : 'text-muted-foreground/60'}
              />
            </div>
          </div>
        </button>
        
        <AnimatePresence mode="wait">
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-3 pt-0">
                <div className="border-t border-gold/10 pt-2">
                  <p className="text-muted-foreground/70 text-xs leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [searchQuery, setSearchQuery] = useState("");
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredFaqs = useMemo(() => {
    let faqs = allFaqs;
    
    // Filter by category if selected
    if (activeCategory) {
      faqs = faqs.filter((faq) => faq.category === activeCategory);
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      faqs = faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(query) ||
          faq.answer.toLowerCase().includes(query)
      );
    }
    
    return faqs;
  }, [searchQuery, activeCategory]);

  const handleToggle = (id: string) => {
    setOpenItem(openItem === id ? null : id);
  };

  const midpoint = Math.ceil(filteredFaqs.length / 2);
  const leftColumn = filteredFaqs.slice(0, midpoint);
  const rightColumn = filteredFaqs.slice(midpoint);

  return (
    <section 
      id="faq" 
      ref={ref}
      className="relative py-12 md:py-16 lg:py-24 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, hsl(var(--background)) 0%, hsl(220 15% 6%) 50%, hsl(var(--background)) 100%)'
      }}
    >
      {/* Subtle decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gold/3 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gold/3 rounded-full blur-3xl" />
      </div>

      <div className="container-custom px-4 md:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 md:mb-10"
        >
          <span className="inline-block text-gold/70 text-[10px] font-display tracking-[0.25em] mb-3">
            PREGUNTAS FRECUENTES
          </span>
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-light tracking-wide text-foreground mb-4">
            Resolvemos tus <span className="text-gradient-gold">Dudas</span>
          </h2>
          <p className="text-muted-foreground/60 text-sm max-w-2xl mx-auto">
            Encuentra respuestas sobre nuestros materiales, instalación, mantenimiento y más
          </p>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-6"
        >
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full text-xs font-display tracking-wider transition-all duration-300 ${
              activeCategory === null
                ? 'bg-gold/20 text-gold border border-gold/40'
                : 'bg-card/30 text-muted-foreground/60 border border-border/20 hover:border-gold/20 hover:text-foreground/80'
            }`}
          >
            TODOS
          </button>
          {faqCategories.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(cat.category)}
              className={`px-4 py-2 rounded-full text-xs font-display tracking-wider transition-all duration-300 ${
                activeCategory === cat.category
                  ? 'bg-gold/20 text-gold border border-gold/40'
                  : 'bg-card/30 text-muted-foreground/60 border border-border/20 hover:border-gold/20 hover:text-foreground/80'
              }`}
            >
              {cat.icon} {cat.category.toUpperCase()}
            </button>
          ))}
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="max-w-xl mx-auto mb-8"
        >
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar pregunta..."
              className="w-full bg-card/30 backdrop-blur-sm border border-border/20 rounded-lg pl-11 pr-4 py-3 text-foreground/90 placeholder:text-muted-foreground/30 focus:outline-none focus:border-gold/30 text-sm transition-colors"
            />
          </div>
        </motion.div>

        {/* FAQ Grid */}
        {filteredFaqs.length > 0 ? (
          <div className="max-w-5xl mx-auto">
            {/* Desktop: 2 columns */}
            <div className="hidden md:grid md:grid-cols-2 md:gap-4">
              <div className="space-y-3">
                {leftColumn.map((faq, index) => (
                  <FAQItem
                    key={faq.id}
                    faq={faq}
                    isOpen={openItem === faq.id}
                    onToggle={() => handleToggle(faq.id)}
                    index={index}
                    showCategory={!activeCategory && !!searchQuery}
                  />
                ))}
              </div>
              <div className="space-y-3">
                {rightColumn.map((faq, index) => (
                  <FAQItem
                    key={faq.id}
                    faq={faq}
                    isOpen={openItem === faq.id}
                    onToggle={() => handleToggle(faq.id)}
                    index={index + midpoint}
                    showCategory={!activeCategory && !!searchQuery}
                  />
                ))}
              </div>
            </div>

            {/* Mobile: 1 column */}
            <div className="md:hidden space-y-3">
              {filteredFaqs.map((faq, index) => (
                <FAQItem
                  key={faq.id}
                  faq={faq}
                  isOpen={openItem === faq.id}
                  onToggle={() => handleToggle(faq.id)}
                  index={index}
                  showCategory={!activeCategory && !!searchQuery}
                />
              ))}
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground/40 mb-4 text-sm">No se encontraron resultados para tu búsqueda</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory(null);
              }}
              className="text-gold/60 text-xs tracking-wider hover:text-gold transition-colors"
            >
              LIMPIAR FILTROS
            </button>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12 md:mt-16"
        >
          <div className="inline-flex flex-col items-center p-6 md:p-8 rounded-xl bg-card/25 backdrop-blur-sm border border-border/15">
            <p className="text-foreground/80 text-base font-display mb-2">
              ¿Aún tienes dudas?
            </p>
            <p className="text-muted-foreground/50 text-sm mb-5 max-w-sm">
              Nuestro equipo de especialistas está listo para asesorarte en tu próximo proyecto
            </p>
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-gold/10 hover:bg-gold/20 border border-gold/30 rounded-lg text-gold font-display text-xs tracking-[0.15em] transition-all duration-300"
            >
              CONTACTAR AHORA
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
