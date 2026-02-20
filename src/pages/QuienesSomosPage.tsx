import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Target, Building2, MapPin, Phone, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProjectGallery from "@/components/ProjectGallery";
import { Helmet } from "react-helmet";

const QuienesSomosPage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [videoUrl, setVideoUrl] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: "easeOut" as const,
      },
    }),
  };

  return (
    <>
      <Helmet>
        <title>Quiénes Somos | Balázhi Stone - Piedra Sinterizada Premium</title>
        <meta
          name="description"
          content="Conoce a Balázhi Stone. Líderes en piedra sinterizada, cuarzo y materiales arquitectónicos premium en México. Más de 15 años transformando espacios."
        />
        <meta
          name="keywords"
          content="Balázhi Stone, piedra sinterizada México, cuarzo premium, materiales arquitectónicos, BalTech Pro, Full Body"
        />
      </Helmet>

      <div className="min-h-screen bg-background overflow-x-hidden">
        <Navbar />

        {/* ============================================
            1) VIDEO HERO
            ============================================ */}
        <section className="relative h-[70vh] md:h-[85vh] flex items-center justify-center overflow-hidden">
          {/* Video Background */}
          <div className="absolute inset-0">
            {videoUrl && (
              <video
                src={videoUrl}
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
          </div>

          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative z-10 text-center px-4"
          >
            <span className="inline-block px-5 py-2 border border-gold/40 text-gold text-xs font-display tracking-[0.25em] mb-6 backdrop-blur-sm bg-background/30">
              CONOZCA NUESTRA HISTORIA
            </span>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] mb-4">
              <span className="block text-white drop-shadow-lg">Quiénes</span>
              <span className="block text-gradient-gold drop-shadow-lg">Somos</span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 max-w-xl mx-auto drop-shadow-md">
              Más de 10 años transformando espacios en obras de arte
            </p>
          </motion.div>
        </section>

        {/* ============================================
            2) NUESTRA HISTORIA
            ============================================ */}
        <section className="py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.02]">
            <img src="/images/textures/marble-statuario.jpg" alt="" className="w-full h-full object-cover" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
              {/* Left: Text (3 cols) */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUpVariants}
                custom={0}
                className="lg:col-span-3"
              >
                <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Nuestra Historia</span>
                <h2 className="text-3xl md:text-4xl font-display font-light text-foreground mb-5 leading-tight">
                  Tradición de
                  <span className="text-gold font-medium"> Excelencia</span>
                </h2>
                <div className="w-16 h-[1px] bg-gold/40 mb-5" />

                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    En <strong className="text-foreground">Balázhi Stone</strong>, nos dedicamos a redefinir el concepto
                    de materiales para la construcción y el diseño de interiores. Somos una empresa especializada en la
                    venta de placas de piedra sinterizada, cuarzo, porcelanato y mármol mexicano, ofreciendo soluciones
                    que combinan calidad, elegancia y sostenibilidad.
                  </p>

                  <p>
                    Nuestro compromiso es proveer los mejores materiales a excelentes precios. Con una profunda pasión por
                    el diseño y el estilo, en <strong className="text-foreground">Balázhi Stone</strong> entendemos que
                    cada proyecto es único.
                  </p>

                  <p className="text-muted-foreground/80">
                    Por eso, ofrecemos una amplia gama de materiales para satisfacer las diversas necesidades de nuestros
                    clientes. Desde la durabilidad y versatilidad de la piedra sinterizada hasta la sofisticación del
                    mármol mexicano, cada producto ha sido cuidadosamente seleccionado para garantizar la excelencia.
                  </p>
                </div>
              </motion.div>

              {/* Right: Image Grid (2 cols) */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUpVariants}
                custom={1}
                className="lg:col-span-2"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-3">
                    <div className="aspect-[3/4] overflow-hidden">
                      <img
                        src="/images/showroom/showroom-01.jpg"
                        alt="Showroom Balázhi Stone"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="aspect-square overflow-hidden">
                      <img
                        src="/images/showroom/showroom-02.jpg"
                        alt="Almacén de piedra Balázhi"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="space-y-3 pt-6">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src="/images/showroom/showroom-03.png"
                        alt="Placas de piedra sinterizada"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="aspect-[3/4] overflow-hidden">
                      <img
                        src="/images/showroom/showroom-04.png"
                        alt="Instalaciones Balázhi Stone"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============================================
            3) FILOSOFÍA Y VALORES
            ============================================ */}
        <section className="py-14 md:py-20 bg-card/50">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              custom={0}
              className="text-center mb-12"
            >
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-3 block">Lo Que Nos Define</span>
              <h2 className="text-2xl md:text-4xl font-display font-light text-foreground mb-3">Nuestra Filosofía</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
                Tres pilares fundamentales guían cada decisión que tomamos
              </p>
              <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6" />
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                {
                  icon: Award,
                  title: "Excelencia Sin Compromiso",
                  description:
                    "Trabajamos con los materiales más prestigiosas del mundo. Cada producto que ofrecemos ha pasado rigurosos estándares de calidad. No vendemos productos, vendemos soluciones de por vida.",
                },
                {
                  icon: Users,
                  title: "Servicio Personalizado",
                  description:
                    "Cada proyecto es único. Nuestro equipo de expertos trabaja de cerca con arquitectos, diseñadores y propietarios para garantizar que cada detalle supere las expectativas.",
                },
                {
                  icon: Target,
                  title: "Innovación Constante",
                  description:
                    "No nos conformamos con el status quo. Desarrollamos tecnologías propias y buscamos constantemente nuevas soluciones para llevar la industria al siguiente nivel.",
                },
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="text-center p-6 border border-border/50 bg-background hover:border-gold/30 transition-all duration-500 group"
                >
                  <div className="w-14 h-14 mx-auto mb-5 border border-gold/30 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                    <value.icon className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="text-lg font-display font-medium text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================
            4) DIFERENCIADORES
            ============================================ */}
        <section className="py-14 md:py-20 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              custom={0}
              className="text-center mb-12"
            >
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-3 block">¿Por Qué Elegirnos?</span>
              <h2 className="text-2xl md:text-4xl font-display font-light text-foreground mb-3">
                Lo Que Nos Hace Diferentes
              </h2>
              <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6" />
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto mb-10">
              {[
                {
                  number: "280 mil",
                  unit: "m²",
                  label: "En Proyectos Diferentes",
                  sublabel: "Residenciales y comerciales",
                },
                { number: "+10", unit: "", label: "Años de Experiencia", sublabel: "En el mercado mexicano" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-5 border border-gold/20 bg-card/30 hover:border-gold/40 transition-colors"
                >
                  <span className="text-3xl md:text-4xl font-display font-bold text-gold">
                    {stat.number}
                    {stat.unit && <span className="text-xl md:text-2xl ml-1">{stat.unit}</span>}
                  </span>
                  <span className="block text-foreground font-medium mt-2 text-sm">{stat.label}</span>
                  <span className="block text-muted-foreground/60 text-xs mt-1">{stat.sublabel}</span>
                </motion.div>
              ))}
            </div>

            {/* Additional differentiators */}
            <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {[
                "Stock de materiales más amplio de México — Entrega inmediata disponible",
                "En Balázhi tenemos de los mayores inventarios de piedra sinterizada",
                "Asesoría técnica gratuita para arquitectos y diseñadores",
                "Capacitación continua para nuestro equipo técnico",
              ].map((diff, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-3 border border-border/30 hover:border-gold/30 transition-colors"
                >
                  <div className="w-2 h-2 bg-gold rotate-45 flex-shrink-0" />
                  <span className="text-muted-foreground text-sm">{diff}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================
            5) NUESTRO EQUIPO / INSTALACIONES
            ============================================ */}
        <section className="py-14 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-5xl mx-auto">
              {/* Left: Image */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUpVariants}
                custom={0}
                className="relative order-2 lg:order-1"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/textures/marble-calacatta.jpg"
                    alt="Showroom Balázhi Stone"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-3 -left-3 w-12 h-12 border-l-2 border-t-2 border-gold/40" />
                <div className="absolute -bottom-3 -right-3 w-12 h-12 border-r-2 border-b-2 border-gold/40" />
              </motion.div>

              {/* Right: Text */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUpVariants}
                custom={1}
                className="order-1 lg:order-2"
              >
                <span className="text-gold text-sm tracking-[0.3em] uppercase mb-3 block">Visítenos</span>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-light text-foreground mb-4 leading-tight">
                  Nuestro
                  <span className="text-gold font-medium"> Showroom</span>
                </h2>
                <div className="w-14 h-[1px] bg-gold/40 mb-5" />

                <p className="text-muted-foreground leading-relaxed mb-6 text-sm md:text-base">
                  Le invitamos a conocer nuestro showroom donde podrá{" "}
                  <strong className="text-foreground">ver y tocar</strong> cada uno de nuestros materiales. Nuestro
                  equipo de especialistas estará encantado de asesorarle en su próximo proyecto.
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 border border-gold/30 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <span className="text-foreground font-medium block text-sm">Dirección</span>
                      <span className="text-muted-foreground text-xs">
                        Ferrocarril de Acámbaro #13, Industrial Alce Blanco,
                        <br />
                        Naucalpan de Juárez, Estado de México, C.P. 53370
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 border border-gold/30 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <span className="text-foreground font-medium block text-sm">Teléfono</span>
                      <span className="text-muted-foreground text-xs">55 1551 9969</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 border border-gold/30 flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <span className="text-foreground font-medium block text-sm">Horario</span>
                      <span className="text-muted-foreground text-xs">
                        L-V: 9:00am - 18:00pm
                        <br />
                        Sáb y Dom: Cerrado
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href="/contacto"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-primary-foreground hover:bg-gold-light transition-all duration-300 text-xs tracking-[0.15em] uppercase font-medium group"
                >
                  Agendar Visita
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============================================
            7) GALERÍA DE PROYECTOS
            ============================================ */}
        <ProjectGallery />

        {/* ============================================
            8) CTA FINAL
            ============================================ */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-card/50 to-background">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              custom={0}
            >
              <span className="text-gold text-sm tracking-[0.3em] uppercase mb-3 block">Únase a Nuestra Historia</span>
              <h2 className="text-xl md:text-3xl font-display font-light text-foreground mb-4">
                Transformemos su proyecto juntos
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto mb-6 text-sm">
                Más de 5,000 clientes satisfechos nos respaldan. Sea parte de nuestra historia de excelencia.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="/contacto"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gold text-primary-foreground hover:bg-gold-light transition-all duration-300 text-xs tracking-[0.15em] uppercase font-medium"
                >
                  Contactar Ahora
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/piedra-sinterizada"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gold/40 text-gold hover:bg-gold/10 transition-all duration-300 text-xs tracking-[0.15em] uppercase"
                >
                  Ver Productos
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
};

export default QuienesSomosPage;
