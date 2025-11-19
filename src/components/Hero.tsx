import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 50, damping: 20, mass: 0.5 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  // Parallax transforms - disabled on mobile
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  const rotateX = useTransform(mouseYSpring, [-300, 300], [3, -3]);
  const rotateY = useTransform(mouseXSpring, [-300, 300], [-3, 3]);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (prefersReducedMotion || isMobile) return;
    
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    requestAnimationFrame(() => {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      mouseX.set((e.clientX - centerX) * 0.3);
      mouseY.set((e.clientY - centerY) * 0.3);
    });
  }, [prefersReducedMotion, isMobile, mouseX, mouseY]);

  const shouldAnimate = !prefersReducedMotion && !isMobile;

  return (
    <motion.section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
      style={shouldAnimate ? { opacity, scale } : {}}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
    >
      {/* 3D Background Elements - Only render on desktop */}
      {!isMobile && (
        <div 
          className="absolute inset-0 flex items-center justify-center"
          style={{
            perspective: "1000px",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Large rotating geometric shapes */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            style={shouldAnimate ? {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            } : {}}
          >
            {/* Main central cube frame */}
            <motion.div
              className="relative"
              style={{
                width: "600px",
                height: "600px",
                transformStyle: "preserve-3d",
              }}
              animate={shouldAnimate ? {
                rotateY: [0, 360],
                rotateX: [0, 15, 0],
              } : {}}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {/* Front face */}
              <div 
                className="absolute inset-0 border-2 border-orange-500/20 rounded-3xl"
                style={{
                  transform: "translateZ(100px)",
                }}
              />
              {/* Back face */}
              <div 
                className="absolute inset-0 border-2 border-orange-500/10 rounded-3xl"
                style={{
                  transform: "translateZ(-100px) rotateY(180deg)",
                }}
              />
              {/* Top face */}
              <div 
                className="absolute inset-0 border-2 border-orange-500/15 rounded-3xl"
                style={{
                  transform: "rotateX(90deg) translateZ(100px)",
                }}
              />
              {/* Bottom face */}
              <div 
                className="absolute inset-0 border-2 border-orange-500/15 rounded-3xl"
                style={{
                  transform: "rotateX(-90deg) translateZ(100px)",
                }}
              />
              {/* Left face */}
              <div 
                className="absolute inset-0 border-2 border-orange-500/15 rounded-3xl"
                style={{
                  transform: "rotateY(-90deg) translateZ(100px)",
                }}
              />
              {/* Right face */}
              <div 
                className="absolute inset-0 border-2 border-orange-500/15 rounded-3xl"
                style={{
                  transform: "rotateY(90deg) translateZ(100px)",
                }}
              />
            </motion.div>

            {/* Smaller floating cubes */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-32 h-32 border border-orange-500/10 rounded-2xl"
                style={{
                  left: `${20 + (i % 4) * 20}%`,
                  top: `${25 + Math.floor(i / 4) * 50}%`,
                  transformStyle: "preserve-3d",
                }}
                animate={shouldAnimate ? {
                  rotateX: [0, 360],
                  rotateY: [0, 360],
                  y: [0, -30, 0],
                } : {}}
                transition={{
                  duration: 15 + i * 2,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.5,
                }}
              />
            ))}

            {/* Wireframe rings */}
            <motion.div
              className="absolute w-[800px] h-[800px] border border-orange-500/5 rounded-full"
              animate={shouldAnimate ? {
                rotateZ: [0, 360],
              } : {}}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <motion.div
              className="absolute w-[600px] h-[600px] border border-orange-500/10 rounded-full"
              animate={shouldAnimate ? {
                rotateZ: [360, 0],
              } : {}}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear"
              }}
            />

            {/* Grid plane */}
            <motion.div
              className="absolute w-[1000px] h-[1000px] bg-[linear-gradient(rgba(255,106,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,106,0,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"
              style={{
                transform: "rotateX(75deg) translateZ(-200px)",
                transformStyle: "preserve-3d",
              }}
            />
          </motion.div>
        </div>
      )}

      {/* Animated grid background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-[linear-gradient(rgba(255,106,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,106,0,0.02)_1px,transparent_1px)] bg-[size:100px_100px]"
          style={{
            y: useTransform(scrollYProgress, [0, 1], ["0%", "20%"]),
            opacity: useTransform(scrollYProgress, [0, 0.5], [1, 0]),
          }}
        />
      </div>

      {/* Gradient orbs with enhanced glow */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(255,106,0,0.25) 0%, transparent 70%)",
          y: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]),
        }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(255,106,0,0.15) 0%, transparent 70%)",
          y: useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]),
        }}
      />

      {/* Centered Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 sm:pt-40 pb-24 sm:pb-32">
        <div className="flex flex-col items-center justify-center text-center">
          <motion.div
            style={!prefersReducedMotion ? { y: useTransform(scrollYProgress, [0, 1], ["0%", "30%"]) } : {}}
            className="max-w-5xl"
          >
            {/* Preheadline with stagger */}
            <motion.div
              className="flex items-center justify-center gap-3 mb-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="h-[1px] w-12 bg-gradient-to-r from-transparent to-orange-500"
                initial={{ width: 0 }}
                animate={{ width: 48 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              />
              <span className="text-white/60 tracking-[0.2em] uppercase text-sm">
                Lead Conversion System
              </span>
              <motion.div
                className="h-[1px] w-12 bg-gradient-to-l from-transparent to-orange-500"
                initial={{ width: 0 }}
                animate={{ width: 48 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              />
            </motion.div>

            {/* Headline with character reveal */}
            <div className="mb-12 overflow-hidden">
              <motion.h1
                className="text-white leading-[1.1]"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 1.2, 
                  delay: 0.3,
                  ease: [0.22, 1, 0.36, 1]
                }}
              >
                Transform Your Website Into a{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-orange-500 animate-gradient">
                  Lead-Generating Machine
                </span>
              </motion.h1>
            </div>

            {/* Subhead */}
            <motion.p
              className="text-white/60 text-xl leading-relaxed max-w-3xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              Most agency websites look good… but fail to convert.<br/>
              We rebuild your site into a high-performance Lead Conversion System that captures, qualifies, and books clients — without needing extra traffic.
            </motion.p>

            {/* CTAs with advanced hover */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center mt-8 mb-20"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.a
                href="#contact"
                className="group relative inline-flex items-center justify-center gap-3 px-12 py-6 bg-orange-500 text-white rounded-full overflow-hidden cursor-hover shadow-lg shadow-orange-500/30"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <span className="relative z-10 text-lg font-medium">Book a Free 2-Minute Website Audit</span>
                <ArrowRight className="w-6 h-6 relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
                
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

              <motion.a
                href="#services"
                className="group relative inline-flex items-center justify-center gap-3 px-12 py-6 bg-white/5 text-white rounded-full border border-white/10 backdrop-blur-xl overflow-hidden cursor-hover"
                whileHover={{ 
                  scale: 1.05,
                  borderColor: "rgba(255, 106, 0, 0.3)",
                  backgroundColor: "rgba(255, 255, 255, 0.08)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <span className="relative z-10 text-lg font-medium">See How My System Works</span>
              </motion.a>
            </motion.div>

            {/* Trust indicators with animation */}
            <motion.div
              className="flex items-center justify-center gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  <motion.div
                    className="w-12 h-12 rounded-full border-2 border-black shadow-lg overflow-hidden bg-white p-1"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 }}
                    whileHover={{ scale: 1.15, zIndex: 10 }}
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1649734926700-8dfb770ffaee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZG9iZSUyMGxvZ298ZW58MXx8fHwxNzYzNDg1Nzg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                      alt="DaVinci Resolve"
                      className="w-full h-full object-contain"
                    />
                  </motion.div>
                  {[
                    "https://images.unsplash.com/photo-1609538106201-e0dc68873410?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHBsZSUyMGxvZ298ZW58MXx8fHwxNzYzNTAxMzQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                    "https://images.unsplash.com/photo-1590102426319-c7526718cd70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGNvbXBhbnklMjBsb2dvfGVufDF8fHx8MTc2MzU0NzMyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                    "https://images.unsplash.com/photo-1622651132634-a7ed1fbb86dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwYnJhbmQlMjBsb2dvfGVufDF8fHx8MTc2MzQ2NTQ2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  ].map((logo, i) => (
                    <motion.div
                      key={i}
                      className="w-12 h-12 rounded-full border-2 border-black shadow-lg overflow-hidden bg-white"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + (i + 1) * 0.1 }}
                      whileHover={{ scale: 1.15, zIndex: 10 }}
                    >
                      <img 
                        src={logo} 
                        alt={`Company ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  ))}
                </div>
                <div className="text-white/60">
                  Trusted by growing agencies in the <span className="text-white font-medium">US, UK & Australia</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating particles */}
      {!prefersReducedMotion && (
        <>
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-orange-500/40 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -200, 0],
                opacity: [0, 0.8, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 4,
                ease: "easeInOut"
              }}
            />
          ))}
        </>
      )}
    </motion.section>
  );
}