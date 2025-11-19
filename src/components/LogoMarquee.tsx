import { motion } from "motion/react";
import { useMemo } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import davinciLogo from "figma:asset/abc1e4d4c945315ab3faaa6c9468953c8f5b456f.png";

// Real video editing software and tools companies
const logos = [
  {
    name: "DaVinci Resolve",
    image: davinciLogo,
    isImported: true
  },
  {
    name: "Adobe Premiere Pro",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=400&fit=crop"
  },
  {
    name: "Final Cut Pro",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&h=400&fit=crop"
  },
  {
    name: "After Effects",
    image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=400&h=400&fit=crop"
  },
  {
    name: "Avid Media Composer",
    image: "https://images.unsplash.com/photo-1696041760912-a06e1f747850?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBzb2Z0d2FyZSUyMGxvZ298ZW58MXx8fHwxNzYzNTQ4Mjg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "Adobe Creative Cloud",
    image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=400&h=400&fit=crop"
  },
];

export function LogoMarquee() {
  // Memoize duplicated logos to prevent recreation on re-renders
  const duplicatedLogos = useMemo(() => [...logos, ...logos, ...logos], []);

  return (
    <section className="relative py-20 bg-black overflow-hidden border-y border-white/5">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-white/40 tracking-widest uppercase text-sm mb-2">
            Our Trusted Clients
          </p>
          <h3 className="text-white/60 text-lg">
            Agencies using industry-leading tools trust us with their growth
          </h3>
        </motion.div>
      </div>

      {/* Marquee Container */}
      <div className="relative">
        {/* Gradient overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />

        {/* Scrolling logos */}
        <motion.div
          className="flex gap-16"
          style={{ willChange: "transform" }}
          animate={{
            x: [0, -100 * logos.length],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {duplicatedLogos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-48 h-24 flex items-center justify-center"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-white/[0.02] backdrop-blur-sm border border-white/5 hover:border-orange-500/20 transition-all duration-300 group p-6 flex items-center justify-center">
                {logo.isImported ? (
                  <img
                    src={logo.image}
                    alt={logo.name}
                    className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 opacity-50 group-hover:opacity-100 transition-all duration-300"
                  />
                ) : (
                  <ImageWithFallback
                    src={logo.image}
                    alt={logo.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 opacity-30 group-hover:opacity-60 transition-all duration-300"
                  />
                )}
                
                {/* Logo name on hover */}
                <div className="absolute inset-0 flex items-end justify-center pb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-xs px-2 py-1 bg-black/80 rounded backdrop-blur-sm">
                    {logo.name}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}