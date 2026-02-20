import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useMemo, useCallback, ReactNode } from "react";
import { Eye, ArrowRight, ChevronLeft, ChevronRight, Grid3X3, LayoutGrid, Expand } from "lucide-react";
import { projects, categories, Project, ProjectCategory } from "@/data/gallery";
import ProjectModal from "./ProjectModal";
import useEmblaCarousel from "embla-carousel-react";

interface ProjectGalleryProps {
  /** Si se proporciona, solo muestra esa categoría y oculta los tabs */
  fixedCategory?: Exclude<ProjectCategory, "all">;
  /** Título personalizado para la sección */
  title?: ReactNode;
  /** Subtítulo personalizado */
  subtitle?: string;
}

const ProjectGallery = ({ fixedCategory, title, subtitle }: ProjectGalleryProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>(fixedCategory || "all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [viewMode, setViewMode] = useState<"carousel" | "grid">("carousel");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true, 
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps"
  });

  const filteredProjects = useMemo(() => {
    if (fixedCategory) return projects.filter((p) => p.category === fixedCategory);
    if (activeCategory === "all") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory, fixedCategory]);

  const currentProjectIndex = selectedProject
    ? filteredProjects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const handlePrevProject = useCallback(() => {
    if (currentProjectIndex > 0) {
      setSelectedProject(filteredProjects[currentProjectIndex - 1]);
    }
  }, [currentProjectIndex, filteredProjects]);

  const handleNextProject = useCallback(() => {
    if (currentProjectIndex < filteredProjects.length - 1) {
      setSelectedProject(filteredProjects[currentProjectIndex + 1]);
    }
  }, [currentProjectIndex, filteredProjects]);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  // Categoría count para badges
  const getCategoryCount = (catId: ProjectCategory) => {
    if (catId === "all") return projects.length;
    return projects.filter(p => p.category === catId).length;
  };

  // Si no hay proyectos en esta categoría, no mostrar nada
  if (filteredProjects.length === 0) return null;

  return (
    <section
      id="galeria"
      ref={ref}
      className="py-20 md:py-28 bg-gradient-to-b from-background via-secondary/10 to-background relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gold/3 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block px-6 py-2 bg-gold/10 border border-gold/30 text-gold text-xs font-display tracking-[0.2em] mb-6 rounded-full"
          >
            PROYECTOS REALIZADOS
          </motion.span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light mb-5 tracking-tight">
            {title || <>Galería de <span className="text-gradient-gold font-medium">Aplicaciones</span></>}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            {subtitle || "Descubre cómo nuestros materiales transforman espacios residenciales y comerciales en obras de arte arquitectónicas."}
          </p>
        </motion.div>

        {/* Tabs con animación y contador - Solo mostrar si no hay categoría fija */}
        {!fixedCategory && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mb-10"
          >
            <div className="flex overflow-x-auto scrollbar-hide gap-3 pb-2 justify-start lg:justify-center">
              {categories.map((category, index) => (
                <motion.button
                  key={category.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative flex-shrink-0 px-6 py-3 font-display text-xs tracking-wider transition-all duration-500 whitespace-nowrap rounded-full group ${
                    activeCategory === category.id
                      ? "bg-gold text-primary-foreground shadow-lg shadow-gold/25"
                      : "bg-card/50 border border-border text-muted-foreground hover:border-gold/50 hover:text-gold hover:bg-gold/5"
                  }`}
                >
                  <span className="relative z-10">{category.label}</span>
                  <span className={`ml-2 text-[10px] px-1.5 py-0.5 rounded-full transition-colors ${
                    activeCategory === category.id
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-muted text-muted-foreground group-hover:bg-gold/20 group-hover:text-gold"
                  }`}>
                    {getCategoryCount(category.id)}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Controls Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex items-center justify-between mb-8"
        >
          <span className="text-sm text-muted-foreground">
            <span className="text-gold font-semibold text-lg">{filteredProjects.length}</span>{" "}
            {filteredProjects.length === 1 ? "proyecto" : "proyectos"}
          </span>
          
          <div className="flex items-center gap-4">
            {/* View Toggle */}
            <div className="hidden md:flex items-center gap-1 bg-card/50 border border-border rounded-full p-1">
              <button
                onClick={() => setViewMode("carousel")}
                className={`p-2 rounded-full transition-all ${
                  viewMode === "carousel" 
                    ? "bg-gold text-primary-foreground" 
                    : "text-muted-foreground hover:text-gold"
                }`}
                aria-label="Vista carrusel"
              >
                <LayoutGrid size={16} />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-full transition-all ${
                  viewMode === "grid" 
                    ? "bg-gold text-primary-foreground" 
                    : "text-muted-foreground hover:text-gold"
                }`}
                aria-label="Vista grilla"
              >
                <Grid3X3 size={16} />
              </button>
            </div>

            {/* Carousel Navigation */}
            {viewMode === "carousel" && (
              <div className="flex items-center gap-2">
                <button
                  onClick={scrollPrev}
                  className="p-2.5 bg-card/50 border border-border hover:border-gold hover:bg-gold hover:text-primary-foreground transition-all duration-300 rounded-full group"
                  aria-label="Anterior"
                >
                  <ChevronLeft size={18} className="group-hover:scale-110 transition-transform" />
                </button>
                <button
                  onClick={scrollNext}
                  className="p-2.5 bg-card/50 border border-border hover:border-gold hover:bg-gold hover:text-primary-foreground transition-all duration-300 rounded-full group"
                  aria-label="Siguiente"
                >
                  <ChevronRight size={18} className="group-hover:scale-110 transition-transform" />
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Carousel View */}
        {viewMode === "carousel" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="overflow-hidden"
            ref={emblaRef}
          >
            <div className="flex gap-5">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.03 }}
                    className="flex-shrink-0 w-[300px] sm:w-[340px] md:w-[380px] lg:w-[420px] group cursor-pointer"
                    onClick={() => setSelectedProject(project)}
                    onMouseEnter={() => setHoveredId(project.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <div className="relative overflow-hidden bg-card border border-border hover:border-gold/50 transition-all duration-500 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-gold/10">
                      {/* Image Container */}
                      <div className="relative overflow-hidden aspect-[4/3]">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                        
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60" />
                        
                        {/* Hover Overlay */}
                        <motion.div 
                          initial={false}
                          animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                          className="absolute inset-0 bg-background/90 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300"
                        >
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ 
                              scale: hoveredId === project.id ? 1 : 0.8, 
                              opacity: hoveredId === project.id ? 1 : 0 
                            }}
                            transition={{ duration: 0.3 }}
                            className="text-center p-6"
                          >
                            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
                              <Expand size={24} className="text-gold" />
                            </div>
                            <h3 className="font-display text-lg text-foreground font-medium mb-2">
                              {project.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                              {project.description}
                            </p>
                            <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-primary-foreground text-xs font-display tracking-wider rounded-full hover:bg-gold-light transition-colors">
                              <Eye size={14} />
                              VER DETALLES
                            </span>
                          </motion.div>
                        </motion.div>

                        {/* Category Badge */}
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1.5 bg-background/80 backdrop-blur-md text-xs font-display tracking-wider text-gold border border-gold/30 rounded-full">
                            {categories.find(c => c.id === project.category)?.label}
                          </span>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* Grid View */}
        {viewMode === "grid" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.02 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div className="relative overflow-hidden bg-card border border-border hover:border-gold/50 transition-all duration-500 rounded-xl shadow-md hover:shadow-xl hover:shadow-gold/10">
                    {/* Image Container */}
                    <div className="relative overflow-hidden aspect-square">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Hover Content */}
                      <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-xs text-gold font-display tracking-wider mb-1">
                          {project.application}
                        </span>
                        <h3 className="font-display text-sm text-foreground font-medium line-clamp-1">
                          {project.title}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {project.stoneModel}
                        </p>
                      </div>

                      {/* View Icon */}
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-9 h-9 rounded-full bg-gold/90 flex items-center justify-center">
                          <Eye size={16} className="text-primary-foreground" />
                        </div>
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 bg-background/80 backdrop-blur-md text-[10px] font-display tracking-wider text-gold border border-gold/30 rounded-full">
                          {categories.find(c => c.id === project.category)?.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <a
            href="#contacto"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-gold to-gold-light text-primary-foreground font-display text-sm tracking-wider rounded-full hover:shadow-xl hover:shadow-gold/30 transition-all duration-500 hover:scale-105"
          >
            COTIZAR TU PROYECTO
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <p className="text-muted-foreground text-sm mt-4">
            Más de <span className="text-gold font-medium">{projects.length} proyectos</span> realizados
          </p>
        </motion.div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        hasPrev={currentProjectIndex > 0}
        hasNext={currentProjectIndex < filteredProjects.length - 1}
      />
    </section>
  );
};

export default ProjectGallery;
