import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Cookie } from "lucide-react";

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      // Show after a short delay
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <div className="container-custom">
            <div className="bg-card border border-border p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xl">
              <div className="flex items-start gap-4 flex-1">
                <Cookie size={24} className="text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-foreground mb-1 font-medium">
                    Utilizamos cookies
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Este sitio utiliza cookies para mejorar tu experiencia de navegación 
                    y analizar el tráfico. Al continuar, aceptas nuestra{" "}
                    <a href="#" className="text-gold hover:underline">
                      política de privacidad
                    </a>
                    .
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                <button
                  onClick={handleDecline}
                  className="flex-1 md:flex-none px-5 py-2.5 border border-border text-muted-foreground text-xs font-display tracking-wider hover:border-gold hover:text-gold transition-colors"
                >
                  RECHAZAR
                </button>
                <button
                  onClick={handleAccept}
                  className="flex-1 md:flex-none px-5 py-2.5 bg-gold text-primary-foreground text-xs font-display tracking-wider hover:bg-gold-light transition-colors"
                >
                  ACEPTAR
                </button>
              </div>

              <button
                onClick={handleDecline}
                className="absolute top-4 right-4 md:hidden p-1 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Cerrar"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
