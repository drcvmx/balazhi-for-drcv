import { motion, AnimatePresence } from "framer-motion";
import { X, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PDFViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string;
  title: string;
}

const PDFViewerModal = ({ isOpen, onClose, pdfUrl, title }: PDFViewerModalProps) => {
  // Convert Google Drive URL to embeddable format
  const getEmbedUrl = (url: string) => {
    const fileIdMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (fileIdMatch) {
      return `https://drive.google.com/file/d/${fileIdMatch[1]}/preview`;
    }
    return url;
  };

  const getDownloadUrl = (url: string) => {
    const fileIdMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (fileIdMatch) {
      return `https://drive.google.com/uc?export=download&id=${fileIdMatch[1]}`;
    }
    return url;
  };

  const embedUrl = getEmbedUrl(pdfUrl);
  const downloadUrl = getDownloadUrl(pdfUrl);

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
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative w-full max-w-6xl h-[90vh] bg-card border border-gold/20 rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-gold/40 pointer-events-none z-10" />
            <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2 border-gold/40 pointer-events-none z-10" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-l-2 border-b-2 border-gold/40 pointer-events-none z-10" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-gold/40 pointer-events-none z-10" />

            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border/50 bg-background/50">
              <div>
                <span className="text-gold text-xs tracking-[0.2em] uppercase block mb-1">
                  Catálogo Digital
                </span>
                <h3 className="text-xl font-display font-medium text-foreground">
                  {title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gold/30 text-gold hover:bg-gold/10"
                  onClick={() => window.open(pdfUrl, "_blank")}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Abrir
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gold/30 text-gold hover:bg-gold/10"
                  asChild
                >
                  <a href={downloadUrl} download>
                    <Download className="w-4 h-4 mr-2" />
                    Descargar
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-foreground"
                  onClick={onClose}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* PDF Viewer */}
            <div className="h-[calc(100%-80px)] bg-muted/20">
              <iframe
                src={embedUrl}
                className="w-full h-full"
                allow="autoplay"
                title={`Catálogo ${title}`}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PDFViewerModal;
