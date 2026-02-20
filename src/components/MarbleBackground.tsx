import { ReactNode, useRef, useEffect, useState } from "react";

interface MarbleBackgroundProps {
  children: ReactNode;
  className?: string;
  overlayOpacity?: number;
  imageUrl?: string;
}

const MarbleBackground = ({
  children,
  className = "",
  overlayOpacity = 0.4,
  imageUrl = "/images/textures/marble-dark.jpg",
}: MarbleBackgroundProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (!isMobile) {
      setParallaxOffset(0);
      return;
    }

    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const elementHeight = rect.height;
            
            // Calculate how far the element is through the viewport
            // When element top is at viewport bottom: progress = 0
            // When element bottom is at viewport top: progress = 1
            const visibleStart = windowHeight;
            const visibleEnd = -elementHeight;
            const currentPosition = rect.top;
            
            // Normalize to 0-1 range
            const progress = (visibleStart - currentPosition) / (visibleStart - visibleEnd);
            
            // Clamp between 0 and 1
            const clampedProgress = Math.max(0, Math.min(1, progress));
            
            // Convert to parallax offset (-20% to +20% of the extra height)
            // The bg is 140% height (top: -20%, bottom: -20%), so we have 40% extra
            // Move from +20% to -20% as we scroll through
            const offset = (0.5 - clampedProgress) * 40; // Will range from +20 to -20
            
            setParallaxOffset(offset);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* Desktop/Tablet: CSS-based fixed parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center hidden md:block"
        style={{
          backgroundImage: `url('${imageUrl}')`,
          backgroundAttachment: "fixed",
        }}
      />
      
      {/* Mobile: Transform-based parallax */}
      <div
        className="absolute md:hidden bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: `url('${imageUrl}')`,
          top: "-20%",
          left: 0,
          right: 0,
          bottom: "-20%",
          transform: `translateY(${parallaxOffset}%)`,
          transition: "transform 0.1s linear",
        }}
      />
      
      {/* Dark overlay for readability */}
      <div
        className="absolute inset-0 bg-background"
        style={{ opacity: overlayOpacity }}
      />
      
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default MarbleBackground;
