import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MessageSquare, Layout, Database, ArrowRight } from "lucide-react";

const pillars = [
  {
    icon: MessageSquare,
    title: "Messaging Clarity",
    items: [
      "Rewrite your hero & offer",
      "Fix your value proposition",
      "Add trust & proof",
      "Craft CTA psychology that sells"
    ],
    gradient: "from-orange-500 to-orange-600"
  },
  {
    icon: Layout,
    title: "Conversion Architecture",
    items: [
      "High-performance landing pages",
      "Scroll strategy & layout flow",
      "Mobile-first structure",
      "Trust hierarchy & call-to-action placement"
    ],
    gradient: "from-orange-600 to-red-600"
  },
  {
    icon: Database,
    title: "Lead Capture Engine",
    items: [
      "Strong lead forms",
      "WhatsApp CTA",
      "AI chatbot to qualify leads",
      "Booking system installation",
      "Follow-up automation",
      "Heatmaps & click tracking"
    ],
    gradient: "from-orange-500 to-yellow-600"
  }
];

export function LCSSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["50px", "-50px"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative py-32 bg-black overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-orange-500/10 rounded-full blur-3xl" />
      </div>

      {/* Animated grid */}
      <motion.div 
        className="absolute inset-0 bg-[linear-gradient(rgba(255,106,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,106,0,0.02)_1px,transparent_1px)] bg-[size:80px_80px]"
        style={{ y, opacity: 0.5 }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/5"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span className="text-orange-500 text-sm tracking-wider uppercase">The Solution</span>
          </motion.div>

          <h2 className="text-white mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
            The{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-400">
              Lead Conversion System
            </span>{" "}
            (LCS)
          </h2>

          <p className="text-white/60 text-lg max-w-3xl mx-auto">
            A complete transformation that turns your site into a 24/7 client-acquisition engine.
          </p>
        </motion.div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              className="group relative p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, borderColor: "rgba(255, 106, 0, 0.3)" }}
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              {/* Icon */}
              <motion.div
                className={`w-16 h-16 mb-6 bg-gradient-to-br ${pillar.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <pillar.icon className="w-8 h-8 text-white" />
              </motion.div>

              {/* Title */}
              <h3 className="text-white mb-6">{pillar.title}</h3>

              {/* Items */}
              <ul className="space-y-3">
                {pillar.items.map((item, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-3 text-white/60 group-hover:text-white/80 transition-colors"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.15 + i * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
                    <span className="text-sm leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-orange-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.a
            href="#contact"
            className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-orange-500 text-white rounded-full overflow-hidden relative cursor-hover shadow-lg shadow-orange-500/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="relative z-10 text-lg">Get a Free Lead Conversion Audit</span>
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
        </motion.div>
      </div>
    </section>
  );
}
