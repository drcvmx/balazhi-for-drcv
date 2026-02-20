import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PiedraSinterizadaPage from "./pages/PiedraSinterizadaPage";
import CuarzoPremiumPage from "./pages/CuarzoPremiumPage";
import PorcelanatoPage from "./pages/PorcelanatoPage";
import PiedraNaturalPage from "./pages/PiedraNaturalPage";
import TarjasHystPage from "./pages/TarjasHystPage";
import ProyectosPage from "./pages/ProyectosPage";
import QuienesSomosPage from "./pages/QuienesSomosPage";

import ContactoPage from "./pages/ContactoPage";
import ContentPreviewPage from "./pages/ContentPreviewPage";
import ScrollToTopOnNavigate from "./components/ScrollToTopOnNavigate";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTopOnNavigate />
        <Routes>
          {/* Página Principal */}
          <Route path="/" element={<Index />} />
          
          {/* Colecciones de Productos */}
          <Route path="/piedra-sinterizada" element={<PiedraSinterizadaPage />} />
          <Route path="/cuarzos" element={<CuarzoPremiumPage />} />
          <Route path="/porcelanato" element={<PorcelanatoPage />} />
          <Route path="/piedra-natural" element={<PiedraNaturalPage />} />
          <Route path="/tarjas-hyst" element={<TarjasHystPage />} />
          
          {/* Páginas Institucionales */}
          <Route path="/proyectos" element={<ProyectosPage />} />
          <Route path="/quienes-somos" element={<QuienesSomosPage />} />
          
          <Route path="/contacto" element={<ContactoPage />} />
          
          {/* Página Oculta - Solo acceso directo */}
          <Route path="/content-preview" element={<ContentPreviewPage />} />
          
          {/* Legacy routes - redirect support */}
          <Route path="/coleccion/piedra-sinterizada" element={<PiedraSinterizadaPage />} />
          <Route path="/coleccion/cuarzo" element={<CuarzoPremiumPage />} />
          <Route path="/coleccion/porcelanato" element={<PorcelanatoPage />} />
          <Route path="/coleccion/piedra-natural" element={<PiedraNaturalPage />} />
          
          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
