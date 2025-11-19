import { useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Calendar, Menu, X } from "lucide-react";
import logo from "figma:asset/f0f4d5d7bd8b726ceec2c8a56857d47583bf725c.png";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  
  const navHeight = useTransform(scrollY, [0, 100], [56, 48]);
  const navBlur = useTransform(scrollY, [0, 100], [8, 16]);
  const navOpacity = useTransform(scrollY, [0, 100], [0.06, 0.1]);

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen(prev => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const navLinks = [
    { href: "#projects", label: "Work" },
    { href: "#services", label: "Services" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#pricing", label: "Pricing" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <>
      {/* Logo - Top Left */}
      <motion.a
        href="#"
        className="fixed top-4 left-4 md:top-6 md:left-12 z-50 group"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        whileHover={{ scale: 1.05 }}
      >
        <img 
          src={logo} 
          alt="Logo" 
          className="w-14 h-14 md:w-20 md:h-20 object-contain transition-transform"
        />
      </motion.a>

      {/* Mobile Menu Button */}
      <motion.button
        className="fixed top-6 right-4 z-50 md:hidden p-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        onClick={toggleMobileMenu}
      >
        {mobileMenuOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <Menu className="w-6 h-6 text-white" />
        )}
      </motion.button>

      {/* Mobile Menu */}
      <motion.div
        className="fixed inset-0 z-40 md:hidden"
        initial={{ opacity: 0, x: "100%" }}
        animate={{ 
          opacity: mobileMenuOpen ? 1 : 0,
          x: mobileMenuOpen ? 0 : "100%"
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{ pointerEvents: mobileMenuOpen ? "auto" : "none" }}
      >
        <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="text-white/70 hover:text-white transition-colors text-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: mobileMenuOpen ? 1 : 0,
                  y: mobileMenuOpen ? 0 : 20
                }}
                transition={{ delay: index * 0.1 }}
                onClick={closeMobileMenu}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 text-white rounded-full mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: mobileMenuOpen ? 1 : 0,
                y: mobileMenuOpen ? 0 : 20
              }}
              transition={{ delay: navLinks.length * 0.1 }}
              onClick={closeMobileMenu}
            >
              <Calendar className="w-5 h-5" />
              <span>Book a Call</span>
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* Centered Navbar - Desktop */}
      <motion.nav
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden md:block"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <motion.div
          className="relative rounded-full border border-white/10 shadow-2xl px-8"
          style={{
            height: navHeight,
            backdropFilter: useTransform(navBlur, (v) => `blur(${v}px)`),
            background: useTransform(navOpacity, (v) => `rgba(255, 255, 255, ${v})`),
          }}
          animate={{
            borderColor: scrolled ? "rgba(255, 255, 255, 0.15)" : "rgba(255, 255, 255, 0.1)",
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Navigation Links - Centered */}
          <div className="h-full flex items-center justify-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/70 hover:text-white transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>
        </motion.div>
      </motion.nav>

      {/* CTA Button - Top Right - Desktop */}
      <motion.div
        className="fixed top-6 right-12 z-50 hidden md:block"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <motion.a
          href="#contact"
          className="group relative inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-full overflow-hidden cursor-hover shadow-lg shadow-orange-500/30"
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 10px 40px -10px rgba(255, 106, 0, 0.6)"
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <Calendar className="w-4 h-4 relative z-10" />
          <span className="relative z-10 font-medium">Book a Call</span>
          
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.6 }}
          />
          
          {/* Glow */}
          <div className="absolute inset-0 bg-orange-400 blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />
        </motion.a>
      </motion.div>
    </>
  );
}