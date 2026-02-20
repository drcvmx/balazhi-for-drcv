import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Shield, Gem, Ruler } from "lucide-react";
import MarbleBackground from "./MarbleBackground";
const features = [
  {
    icon: Gem,
    title: "Calidad Premium",
    description: "Materiales fabricados con las mejores plantas especializadas",
  },
  {
    icon: Shield,
    title: "Durabilidad",
    description: "Resistencia superior a manchas, rayones y temperaturas extremas.",
  },
  {
    icon: Ruler,
    title: "Variedad de Formatos",
    description: "Placas desde 60×60 cm hasta 320×160 cm.",
  },
  {
    icon: Award,
    title: "Garantía",
    description: "Respaldo total en cada uno de nuestros productos.",
  },
];
const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });
  return (
    <MarbleBackground className="section-padding" overlayOpacity={0.5} imageUrl="/images/textures/marble-emperador.jpg">
      <section id="nosotros" ref={ref}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <motion.div
              initial={{
                opacity: 0,
                x: -50,
              }}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      x: 0,
                    }
                  : {}
              }
              transition={{
                duration: 0.8,
              }}
            >
              <span className="inline-block px-4 py-1.5 border border-gold/50 text-gold text-sm font-display tracking-widest mb-6">
                SOBRE NOSOTROS
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium mb-6">
                Redefiniendo el concepto de <span className="text-gradient-gold">materiales premium</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  En Balazhi Stone, nos dedicamos a redefinir el concepto de materiales para la construcción y el diseño
                  de interiores. Somos una empresa especializada en la venta de placas de piedra sinterizada, cuarzo,
                  porcelanato y mármol mexicano.
                </p>
                <p>
                  Con una profunda pasión por el diseño y el estilo, entendemos que cada proyecto es único. Ofrecemos
                  una amplia gama de materiales para satisfacer las diversas necesidades de nuestros clientes, desde la
                  durabilidad de la piedra sinterizada hasta la sofisticación del mármol.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-10 pt-10 border-t border-border">
                <div>
                  <span className="block font-display text-3xl md:text-4xl text-gold font-semibold">+50</span>
                  <span className="text-sm text-muted-foreground">Modelos Disponibles</span>
                </div>
                <div>
                  <span className="block font-display text-3xl md:text-4xl text-gold font-semibold">+285 mil</span>
                  <span className="text-sm text-muted-foreground">Metros Cuadrados</span>
                </div>
                <div>
                  <span className="block font-display text-3xl md:text-4xl text-gold font-semibold">+10</span>
                  <span className="text-sm text-muted-foreground">Años de Experiencia</span>
                </div>
              </div>
            </motion.div>

            {/* Features Grid */}
            <motion.div
              initial={{
                opacity: 0,
                x: 50,
              }}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      x: 0,
                    }
                  : {}
              }
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              className="grid grid-cols-2 gap-4 sm:gap-6"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={
                    isInView
                      ? {
                          opacity: 1,
                          y: 0,
                        }
                      : {}
                  }
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + index * 0.1,
                  }}
                  className="group p-3 sm:p-6 bg-card border border-border hover:border-gold/50 transition-all duration-300"
                >
                  <feature.icon className="text-gold mb-2 sm:mb-4 group-hover:scale-110 transition-transform duration-300 w-6 h-6 sm:w-8 sm:h-8" />
                  <h3 className="font-display text-sm sm:text-lg font-medium mb-1 sm:mb-2">{feature.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-tight">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </MarbleBackground>
  );
};
export default About;
