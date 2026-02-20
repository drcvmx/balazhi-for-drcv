import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Contact from "@/components/Contact";
import { Helmet } from "react-helmet";

const ContactoPage = () => {
  return (
    <>
      <Helmet>
        <title>Contacto | Balázhi Stone</title>
        <meta name="description" content="Contáctanos para cotizar tu proyecto. Atención personalizada en piedra sinterizada premium." />
      </Helmet>

      <Navbar />
      
      <main className="min-h-screen bg-background pt-20">
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default ContactoPage;
