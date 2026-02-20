import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Project } from "@/data/gallery";
import { Badge } from "@/components/ui/badge";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

const ProjectModal = ({
  project,
  isOpen,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: ProjectModalProps) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-sm"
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

          {/* Navigation Arrows */}
          {hasPrev && onPrev && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3 bg-secondary text-foreground hover:bg-gold hover:text-primary-foreground transition-colors z-10"
              aria-label="Proyecto anterior"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          {hasNext && onNext && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3 bg-secondary text-foreground hover:bg-gold hover:text-primary-foreground transition-colors z-10"
              aria-label="Proyecto siguiente"
            >
              <ChevronRight size={24} />
            </button>
          )}

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative bg-card border border-border max-w-5xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2">
              {/* Image */}
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[500px] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent md:hidden" />
              </div>

              {/* Details */}
              <div className="p-6 md:p-10 flex flex-col justify-between">
                <div>
                  {/* Category Badge */}
                  <Badge className="mb-4 bg-gold/10 text-gold border border-gold/30 text-xs font-display tracking-wider">
                    {project.application}
                  </Badge>

                  {/* Title */}
                  <h2 className="font-display text-2xl md:text-3xl text-foreground font-medium mb-2">
                    {project.title}
                  </h2>

                  {/* Stone Model */}
                  <p className="text-lg text-gold font-display tracking-wide mb-6">
                    {project.stoneModel}
                  </p>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {project.description}
                  </p>

                  {/* Specifications */}
                  <div className="space-y-4 mb-8">
                    <h4 className="text-sm font-display tracking-wider text-foreground border-b border-border pb-2">
                      ESPECIFICACIONES
                    </h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 bg-secondary/50 border border-border">
                        <span className="block text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                          Material
                        </span>
                        <span className="text-xs text-foreground font-medium">
                          {project.specs.material}
                        </span>
                      </div>
                      <div className="text-center p-3 bg-secondary/50 border border-border">
                        <span className="block text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                          Acabado
                        </span>
                        <span className="text-xs text-foreground font-medium">
                          {project.specs.finish}
                        </span>
                      </div>
                      <div className="text-center p-3 bg-secondary/50 border border-border">
                        <span className="block text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                          Área
                        </span>
                        <span className="text-xs text-foreground font-medium">
                          {project.specs.area}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="#contacto"
                  onClick={onClose}
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gold text-primary-foreground font-display text-sm tracking-wider hover:bg-gold-light transition-all duration-300"
                >
                  COTIZAR PROYECTO SIMILAR
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
