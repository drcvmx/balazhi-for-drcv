import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryBanners from "@/components/CategoryBanners";
import About from "@/components/About";
import WhatIsSinteredStone from "@/components/WhatIsSinteredStone";
import ProjectGallery from "@/components/ProjectGallery";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import CookieConsent from "@/components/CookieConsent";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <CategoryBanners />
      <About />
      <WhatIsSinteredStone />
      <ProjectGallery />
      <FAQ />
      <Contact />
      <Footer />
      
      {/* Floating UI Elements */}
      <ScrollToTop />
      <WhatsAppButton />
      <CookieConsent />
    </main>
  );
};

export default Index;
