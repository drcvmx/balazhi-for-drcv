import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Phone, Mail, MapPin, Send, Clock, Loader2, MessageCircle, ExternalLink } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import MarbleBackground from "./MarbleBackground";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";

const contactSchema = z.object({
  name: z.string().trim().min(2, { message: "Mínimo 2 caracteres" }).max(100),
  email: z.string().trim().email({ message: "Email inválido" }).max(255),
  phone: z.string().trim().min(10, { message: "Mínimo 10 dígitos" }).max(20)
    .regex(/^[0-9\s\-\+\(\)]+$/, { message: "Solo números" }),
  subject: z.enum(["cotizacion", "distribuidor", "otro"], { required_error: "Selecciona un asunto" }),
  message: z.string().trim().min(10, { message: "Mínimo 10 caracteres" }).max(1000),
  privacy: z.literal(true, { errorMap: () => ({ message: "Requerido" }) }),
});

type ContactFormData = z.infer<typeof contactSchema>;

const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com', icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg> },
  { name: 'Facebook', href: 'https://facebook.com', icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> },
  { name: 'YouTube', href: 'https://youtube.com', icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg> },
];

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "cotizacion",
      message: "",
      privacy: false as unknown as true,
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    toast({
      title: "¡Mensaje enviado!",
      description: "Te contactaremos en las próximas 24 horas.",
    });
    form.reset();
    setIsSubmitting(false);
  };

  return (
    <MarbleBackground className="py-10 md:py-14 lg:py-20" overlayOpacity={0.88} imageUrl="/images/textures/marble-statuario.jpg">
      <section id="contacto" ref={ref}>
        <div className="container-custom px-4 md:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-8 md:mb-10"
          >
            <span className="inline-block text-gold/70 text-[10px] font-display tracking-[0.2em] mb-2">
              CONTACTO
            </span>
            <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-light tracking-wide text-foreground mb-2">
              Hablemos de tu <span className="text-gradient-gold">Proyecto</span>
            </h2>
            <p className="text-muted-foreground/50 text-xs md:text-sm max-w-md mx-auto">
              Estamos listos para transformar tus espacios con materiales premium
            </p>
          </motion.div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-5 gap-4 md:gap-5 max-w-5xl mx-auto">
            
            {/* Left - Contact Info (2 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-2 bg-card/40 backdrop-blur-md rounded-xl border border-border/20 overflow-hidden"
            >
              <div className="p-5 md:p-6">
                {/* Quick Actions */}
                <div className="space-y-2.5 mb-5">
                  <a
                    href="tel:5515519969"
                    className="group flex items-center gap-3 p-3 rounded-lg bg-background/30 border border-border/15 hover:border-gold/25 transition-all"
                  >
                    <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center">
                      <Phone size={16} className="text-gold" />
                    </div>
                    <div>
                      <span className="text-[9px] text-muted-foreground/50 uppercase tracking-wider block">Teléfono</span>
                      <span className="text-foreground text-sm group-hover:text-gold transition-colors">55 1551 9969</span>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/525650516501"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-3 rounded-lg bg-background/30 border border-border/15 hover:border-green-500/25 transition-all"
                  >
                    <div className="w-9 h-9 rounded-full bg-green-500/10 flex items-center justify-center">
                      <MessageCircle size={16} className="text-green-500" />
                    </div>
                    <div>
                      <span className="text-[9px] text-muted-foreground/50 uppercase tracking-wider block">WhatsApp</span>
                      <span className="text-foreground text-sm group-hover:text-green-500 transition-colors">56 5051 6501</span>
                    </div>
                  </a>

                  <a
                    href="mailto:contacto@balazhistone.com"
                    className="group flex items-center gap-3 p-3 rounded-lg bg-background/30 border border-border/15 hover:border-gold/25 transition-all"
                  >
                    <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center">
                      <Mail size={16} className="text-gold" />
                    </div>
                    <div>
                      <span className="text-[9px] text-muted-foreground/50 uppercase tracking-wider block">Email</span>
                      <span className="text-foreground text-sm group-hover:text-gold transition-colors">contacto@balazhistone.com</span>
                    </div>
                  </a>
                </div>

                {/* Location & Hours - Compact */}
                <div className="space-y-3 mb-5 py-4 border-y border-border/10">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={14} className="text-gold/60 mt-0.5 flex-shrink-0" />
                    <span className="text-foreground/70 text-xs leading-relaxed">
                      Ferrocarril de Acámbaro #13, Industrial Alce Blanco,<br />
                      Naucalpan de Juárez, Estado de México, C.P. 53370
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock size={14} className="text-gold/60 mt-0.5 flex-shrink-0" />
                    <span className="text-foreground/70 text-xs">
                      L-V: 9:00am - 18:00pm · Sáb y Dom: Cerrado
                    </span>
                  </div>
                </div>

                {/* Social */}
                <div className="flex items-center gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-background/30 border border-border/15 flex items-center justify-center text-gold/50 hover:text-gold hover:border-gold/30 transition-all"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Map */}
              <div className="relative border-t border-border/15">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.4876775635!2d-99.2163!3d19.4833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d21de3d1d81a1f%3A0x3c9e3d0a7f4a4b9e!2sFerrocarril%20de%20Ac%C3%A1mbaro%2013%2C%20Industrial%20Alce%20Blanco%2C%2053370%20Naucalpan%20de%20Ju%C3%A1rez%2C%20M%C3%A9x.!5e0!3m2!1ses!2smx!4v1620000000000!5m2!1ses!2smx"
                  width="100%"
                  height="140"
                  style={{ border: 0, filter: "grayscale(100%) invert(92%) contrast(83%)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación Balazhi Stone"
                />
                <a
                  href="https://maps.app.goo.gl/e4Jqaq2g5Hzsbf3V6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-1 rounded bg-background/90 text-[9px] text-foreground/60 hover:text-gold transition-colors"
                >
                  <ExternalLink size={10} />
                  Google Maps
                </a>
              </div>
            </motion.div>

            {/* Right - Form (3 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-3 bg-card/40 backdrop-blur-md rounded-xl border border-border/20 p-5 md:p-6"
            >
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  {/* Name */}
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-muted-foreground/60 text-[10px] font-light uppercase tracking-wider">
                          Nombre completo
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Tu nombre"
                            className="bg-background/30 border-border/20 focus:border-gold/40 rounded-lg h-10 text-sm"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-[10px]" />
                      </FormItem>
                    )}
                  />

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-muted-foreground/60 text-[10px] font-light uppercase tracking-wider">
                            Email
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="correo@ejemplo.com"
                              className="bg-background/30 border-border/20 focus:border-gold/40 rounded-lg h-10 text-sm"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-[10px]" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-muted-foreground/60 text-[10px] font-light uppercase tracking-wider">
                            Teléfono
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              placeholder="55 1234 5678"
                              className="bg-background/30 border-border/20 focus:border-gold/40 rounded-lg h-10 text-sm"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-[10px]" />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Subject */}
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-muted-foreground/60 text-[10px] font-light uppercase tracking-wider">
                          Asunto
                        </FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-wrap gap-2"
                          >
                            {[
                              { value: "cotizacion", label: "Cotización" },
                              { value: "distribuidor", label: "Ser distribuidor" },
                              { value: "otro", label: "Otro" },
                            ].map((option) => (
                              <div key={option.value} className="flex items-center">
                                <RadioGroupItem
                                  value={option.value}
                                  id={option.value}
                                  className="peer sr-only"
                                />
                                <label
                                  htmlFor={option.value}
                                  className="px-3 py-1.5 rounded-full text-[10px] border border-border/20 cursor-pointer transition-all
                                    peer-data-[state=checked]:border-gold/40 peer-data-[state=checked]:bg-gold/10 peer-data-[state=checked]:text-gold
                                    hover:border-gold/20 text-muted-foreground/70"
                                >
                                  {option.label}
                                </label>
                              </div>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage className="text-[10px]" />
                      </FormItem>
                    )}
                  />

                  {/* Message */}
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-muted-foreground/60 text-[10px] font-light uppercase tracking-wider">
                          Mensaje
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="¿En qué podemos ayudarte?"
                            className="bg-background/30 border-border/20 focus:border-gold/40 rounded-lg min-h-[90px] text-sm resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-[10px]" />
                      </FormItem>
                    )}
                  />

                  {/* Privacy */}
                  <FormField
                    control={form.control}
                    name="privacy"
                    render={({ field }) => (
                      <FormItem className="flex items-start gap-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="mt-0.5 border-border/30 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                          />
                        </FormControl>
                        <div className="flex-1">
                          <FormLabel className="text-[10px] text-muted-foreground/50 font-light leading-tight cursor-pointer">
                            Acepto el{" "}
                            <a href="#" className="text-gold/70 hover:text-gold underline">
                              Aviso de Privacidad
                            </a>
                          </FormLabel>
                          <FormMessage className="text-[10px]" />
                        </div>
                      </FormItem>
                    )}
                  />

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-gold hover:bg-gold/90 text-black font-display text-xs tracking-[0.15em] rounded-lg transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        ENVIANDO...
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        ENVIAR MENSAJE
                      </>
                    )}
                  </button>
                </form>
              </Form>
            </motion.div>
          </div>
        </div>
      </section>
    </MarbleBackground>
  );
};

export default Contact;