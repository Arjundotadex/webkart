import { motion, useScroll, useTransform, useInView } from "motion/react";
import { useRef } from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

const benefits = [
  "Custom funnel strategy session",
  "Competitor analysis report",
  "Growth roadmap for your agency",
  "No obligation, completely free"
];

export function CTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef(null);
  const isInView = useInView(contentRef, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.2], [100, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.95, 1]);

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative py-20 sm:py-32 md:py-40 px-4 sm:px-6 lg:px-8 bg-black overflow-hidden"
    >
      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(255,106,0,0.2) 0%, transparent 70%)",
        }}
      />
      
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,106,0,0.08),transparent_60%)]" />

      {/* Grid pattern */}
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(rgba(255,106,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,106,0,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"
        style={{
          opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.5, 0.5, 0]),
        }}
      />

      <motion.div 
        ref={contentRef}
        className="relative max-w-5xl mx-auto text-center"
        style={{ opacity, y, scale }}
      >
        {/* Floating badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500/10 border border-orange-500/20 rounded-full mb-8 backdrop-blur-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Sparkles className="w-5 h-5 text-orange-400" />
          <span className="text-orange-400 text-sm tracking-wide">Limited Spots Available</span>
        </motion.div>

        <motion.h2
          className="text-white mb-8 leading-tight"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Ready to Turn Your Website Into a{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-orange-500">
            Lead-Generating Machine?
          </span>
        </motion.h2>
        
        <motion.p
          className="text-white/60 text-xl mb-12 leading-relaxed max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          Stop losing leads. Start converting them.
        </motion.p>

        {/* Benefits grid */}
        <motion.div
          className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="flex items-center gap-3 text-white/70 p-4 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-xl hover:bg-white/[0.05] transition-colors cursor-hover group"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ x: 4 }}
            >
              <CheckCircle2 className="w-5 h-5 text-orange-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
              <span className="group-hover:text-white transition-colors">{benefit}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.a
            href="#contact"
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-orange-500 text-white rounded-full overflow-hidden cursor-hover shadow-lg shadow-orange-500/20"
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="relative z-10 text-lg font-medium">Book Your Free Audit</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-2 transition-transform" />
            
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />
            
            {/* Glow */}
            <div className="absolute inset-0 bg-orange-400 blur-2xl opacity-50 group-hover:opacity-70 transition-opacity" />
          </motion.a>
          
          <motion.a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white/5 text-white rounded-full border border-white/10 backdrop-blur-xl cursor-hover hover:bg-white/10 hover:border-orange-500/30 transition-all"
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="text-lg font-medium">Message Me on LinkedIn</span>
          </motion.a>
        </motion.div>

        {/* Trust line */}
        <motion.div
          className="flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.1 }}
        >
          <div className="flex -space-x-3">
            {[
              "https://images.unsplash.com/photo-1649734926700-8dfb770ffaee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZG9iZSUyMGxvZ298ZW58MXx8fHwxNzYzNDg1Nzg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
              "https://images.unsplash.com/photo-1609538106201-e0dc68873410?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHBsZSUyMGxvZ298ZW58MXx8fHwxNzYzNTAxMzQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
              "https://images.unsplash.com/photo-1590102426319-c7526718cd70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGNvbXBhbnklMjBsb2dvfGVufDF8fHx8MTc2MzU0NzMyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
              "https://images.unsplash.com/photo-1622651132634-a7ed1fbb86dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwYnJhbmQlMjBsb2dvfGVufDF8fHx8MTc2MzQ2NTQ2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
              "https://images.unsplash.com/photo-1683089884249-a6c5f364edaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBjb21wYW55fGVufDF8fHx8MTc2MzU0NzMyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            ].map((logo, i) => (
              <motion.div
                key={i}
                className="w-10 h-10 rounded-full border-2 border-black shadow-lg overflow-hidden bg-white"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.2 + i * 0.05 }}
                whileHover={{ scale: 1.2, zIndex: 10 }}
              >
                <img 
                  src={logo} 
                  alt={`Company ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
          <p className="text-white/40">
            Join <span className="text-white">30+</span> video editing agencies already growing with us
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}