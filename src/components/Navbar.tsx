import { useState, useEffect, useRef } from "react";
import { Phone, Mail, ChevronDown, Home, LayoutGrid, Lightbulb, Users, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logoBalazhi from "@/assets/logo-balazhi.png";
import { productosData } from "@/data/products";

// Desktop navigation - Main menu items
const mainNavLinks = [
  { name: "Inicio", href: "/" },
  { name: "Piedra Sinterizada", href: "/piedra-sinterizada" },
  { name: "Cuarzos", href: "/cuarzos" },
  { name: "Porcelanato", href: "/porcelanato" },
  { name: "Tarjas HYST", href: "/tarjas-hyst" },
  { name: "Proyectos", href: "/proyectos" },
  { name: "Quiénes Somos", href: "/quienes-somos" },
];

// Product categories for dropdown (legacy support)
const productCategories = [
  { name: "Piedra Sinterizada", href: "/piedra-sinterizada", count: productosData.piedraSinterizada.length },
  { name: "Cuarzos", href: "/cuarzos", count: productosData.cuarzo.length },
  { name: "Porcelanato", href: "/porcelanato", count: productosData.porcelanato.length },
  { name: "Piedra Natural", href: "/piedra-natural", count: productosData.piedraNatural.length },
  { name: "Tarjas HYST", href: "/tarjas-hyst", count: 0 },
];

// Mobile navigation items with icons
const mobileNavItems = [
  { name: "INICIO", href: "/", Icon: Home },
  { name: "PRODUCTOS", href: "#", Icon: LayoutGrid },
  { name: "PROYECTOS", href: "/proyectos", Icon: Lightbulb },
  { name: "NOSOTROS", href: "/quienes-somos", Icon: Users },
  { name: "CONTACTO", href: "/contacto", Icon: MessageSquare },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);
  const [mobileProductDropdownOpen, setMobileProductDropdownOpen] = useState(false);
  const [showMobileLogo, setShowMobileLogo] = useState(true);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();

  // Handle navigation - works for both hash and direct routes
  const handleNavClick = (href: string) => {
    if (href === '#') return; // Skip placeholder hrefs
    
    if (href.startsWith('/#')) {
      const isHomePage = location.pathname === '/';
      const hash = href.substring(1); // Remove leading /
      if (isHomePage) {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        navigate('/' + hash);
      }
    } else {
      navigate(href);
    }
  };
  
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Desktop scroll state
      setScrolled(currentScrollY > 50);
      
      // Mobile logo bar: show when scrolling up, hide when scrolling down
      if (currentScrollY < 10) {
        setShowMobileLogo(true);
      } else if (currentScrollY > lastScrollY.current) {
        // Scrolling down
        setShowMobileLogo(false);
      } else {
        // Scrolling up
        setShowMobileLogo(true);
      }
      
      lastScrollY.current = currentScrollY;
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (mobileProductDropdownOpen && !(e.target as Element).closest('.mobile-product-dropdown')) {
        setMobileProductDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [mobileProductDropdownOpen]);

  // Scroll to hash on page load/navigation
  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  return (
    <>
      {/* Top Bar - Desktop Only (lg and up) */}
      <div className="hidden lg:block fixed top-0 left-0 right-0 z-50 border-b border-border/30 h-10 bg-[#ce9f61]">
        <div className="container-custom flex justify-between items-center h-full text-sm">
          <div className="flex items-center gap-6 text-white">
            <a href="tel:5515519969" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Phone size={14} />
              <span>55 1551 9969</span>
            </a>
            <a href="tel:5650516501" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Phone size={14} />
              <span>56 5051 6501</span>
            </a>
            <a href="mailto:contacto@balazhistone.com" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Mail size={14} />
              <span>contacto@balazhistone.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gold transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gold transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gold transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
            </a>
          </div>
        </div>
      </div>

      {/* ========== MOBILE/TABLET HEADER - Premium Cosentino/Dekton Style ========== */}
      
      {/* Mobile Logo Bar - Shows/hides based on scroll direction */}
      <motion.div 
        className="lg:hidden fixed top-0 left-0 right-0 z-[60] flex flex-col"
        initial={{ y: 0, opacity: 1 }}
        animate={{ 
          y: showMobileLogo ? 0 : -68,
          opacity: showMobileLogo ? 1 : 0
        }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Logo container */}
        <div 
          className="h-[64px] flex items-center justify-center"
          style={{ 
            backgroundColor: 'rgba(0, 0, 0, 0.92)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)'
          }}
        >
          <Link 
            to="/"
            aria-label="Balázhi Stone - Inicio" 
            className="block"
          >
            <img 
              src={logoBalazhi} 
              alt="Balázhi Stone" 
              className="h-auto object-contain"
              style={{ maxWidth: '130px' }}
              loading="eager"
            />
          </Link>
        </div>
        {/* Gold separator line */}
        <div className="h-[1px] w-full bg-[#D4A74F]/60" />
      </motion.div>

      {/* Mobile/Tablet Navigation Bar - Sticky with horizontal scroll */}
      <motion.header 
        className="lg:hidden fixed left-0 right-0 z-[55] h-[64px] bg-black"
        initial={{ top: 65 }}
        animate={{ top: showMobileLogo ? 65 : 0 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Scroll container with fade indicator */}
        <div className="relative h-full">
          <nav className="flex items-center h-full px-4 overflow-x-auto scrollbar-hide scroll-smooth">
            {mobileNavItems.map(({ name, href, Icon }) => {
              const isActive = href !== '#' && location.pathname === href;
              const isProductsActive = name === "PRODUCTOS" && ['/piedra-sinterizada', '/cuarzos', '/porcelanato', '/piedra-natural', '/tarjas-hyst'].includes(location.pathname);
              
              // Special handling for PRODUCTOS - render button only, dropdown outside
              if (name === "PRODUCTOS") {
                return (
                  <button 
                    key={name}
                    onClick={(e) => {
                      e.stopPropagation();
                      setMobileProductDropdownOpen(!mobileProductDropdownOpen);
                    }}
                    className={`flex flex-col items-center justify-center gap-1 px-4 py-2 group transition-all duration-200 ease-out hover:opacity-90 active:scale-[1.04] flex-shrink-0 mobile-product-dropdown relative ${isProductsActive ? 'after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-8 after:h-0.5 after:bg-[#D4A74F] after:rounded-full' : ''}`}
                  >
                    <div className="flex items-center gap-1">
                      <Icon 
                        size={22} 
                        strokeWidth={1.5}
                        className={`transition-all duration-200 group-hover:text-[#e8c570] group-active:scale-[1.04] ${isProductsActive ? 'text-[#D4A74F]' : 'text-[#D4A74F]'}`}
                      />
                      <ChevronDown 
                        size={14} 
                        className={`text-[#D4A74F] transition-transform duration-200 ${mobileProductDropdownOpen ? 'rotate-180' : ''}`}
                      />
                    </div>
                    <span 
                      className={`text-[10px] font-medium tracking-[0.04em] transition-all duration-200 uppercase whitespace-nowrap ${isProductsActive ? 'text-[#D4A74F]' : 'text-white/90 group-hover:text-white'}`}
                      style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
                    >
                      {name}
                    </span>
                  </button>
                );
              }
              
              return (
                <Link 
                  key={name}
                  to={href}
                  className={`flex flex-col items-center justify-center gap-1 px-4 py-2 group transition-all duration-200 ease-out hover:opacity-90 active:scale-[1.04] flex-shrink-0 relative ${isActive ? 'after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-8 after:h-0.5 after:bg-[#D4A74F] after:rounded-full' : ''}`}
                >
                  <Icon 
                    size={22} 
                    strokeWidth={1.5}
                    className={`transition-all duration-200 group-hover:text-[#e8c570] group-active:scale-[1.04] ${isActive ? 'text-[#D4A74F]' : 'text-[#D4A74F]'}`}
                  />
                  <span 
                    className={`text-[10px] font-medium tracking-[0.04em] transition-all duration-200 uppercase whitespace-nowrap ${isActive ? 'text-[#D4A74F]' : 'text-white/90 group-hover:text-white'}`}
                    style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
                  >
                    {name}
                  </span>
                </Link>
              );
            })}
          </nav>
          {/* Fade indicator on right side */}
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black to-transparent pointer-events-none" />
        </div>
      </motion.header>

      {/* Mobile Products Dropdown - Rendered outside nav to avoid overflow clipping */}
      <AnimatePresence>
        {mobileProductDropdownOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10, scale: 0.95 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            exit={{ opacity: 0, y: -10, scale: 0.95 }} 
            transition={{ duration: 0.2 }} 
            className="lg:hidden fixed left-4 right-4 bg-stone-900 border border-stone-700 rounded-xl shadow-2xl overflow-hidden z-[200] mobile-product-dropdown"
            style={{ top: showMobileLogo ? 135 : 70 }}
          >
            <div className="py-2">
              {productCategories.map(category => (
                <Link 
                  key={category.name} 
                  to={category.href}
                  onClick={() => setMobileProductDropdownOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-stone-300 hover:bg-[#D4A74F]/10 hover:text-[#D4A74F] transition-colors duration-200"
                >
                  <span className="text-sm font-medium">{category.name}</span>
                  <span className="text-xs bg-stone-800 text-stone-400 px-2 py-0.5 rounded-full">
                    {category.count}
                  </span>
                </Link>
              ))}
              <div className="border-t border-stone-700 mt-2 pt-2">
                <button 
                  onClick={() => {
                    setMobileProductDropdownOpen(false);
                    handleNavClick('/#galeria-productos');
                  }}
                  className="flex items-center justify-between w-full px-4 py-3 text-[#D4A74F] font-semibold hover:bg-[#D4A74F]/10 transition-colors duration-200"
                >
                  <span className="text-sm">Ver Todo el Catálogo</span>
                  <span className="text-lg">→</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========== END MOBILE/TABLET HEADER ========== */}

      {/* Desktop Navbar (lg and up) */}
      <header className={`hidden lg:block fixed top-10 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}>
        <nav className="container-custom flex justify-between items-center py-4 md:py-5">
          {/* Logo */}
          <Link to="/" className="relative group cursor-pointer" aria-label="Balázhi Stone - Inicio">
            <img src={logoBalazhi} alt="Balázhi Stone - Piedra Sinterizada Premium" className="h-12 md:h-16 lg:h-20 w-auto max-w-[200px] object-contain transition-all duration-300 ease-in-out group-hover:scale-105 group-hover:drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]" loading="eager" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {mainNavLinks.map(link => (
              <Link 
                key={link.name} 
                to={link.href}
                className="relative font-display text-xs lg:text-sm tracking-wider text-muted-foreground hover:text-foreground transition-colors duration-300 group whitespace-nowrap"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <Link to="/contacto" className="hidden lg:flex items-center gap-2 px-6 py-2.5 bg-gold text-primary-foreground font-display text-sm tracking-wider hover:bg-gold-light transition-all duration-300">
            COTIZAR
          </Link>
        </nav>
      </header>

      {/* Spacer for mobile/tablet header (logo bar + nav bar) */}
      <div className="lg:hidden h-[130px]" />
    </>
  );
};

export default Navbar;