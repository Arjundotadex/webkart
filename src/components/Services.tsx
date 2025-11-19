import { motion, useScroll, useTransform, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { Search, Pen, Layout, MessageSquare, Settings, Target } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Conversion Audit (Free)",
    description: "A 2-minute teardown showing exactly where your website leaks leads.",
    gradient: "from-orange-500 to-orange-600"
  },
  {
    icon: Pen,
    title: "Messaging Makeover",
    description: "Crystal-clear value proposition, benefit-driven sections, and CTA language.",
    gradient: "from-orange-600 to-red-600"
  },
  {
    icon: Layout,
    title: "High-Converting Pages",
    description: "Homepage, Services page, Landing page, Contact — rebuilt for conversions.",
    gradient: "from-orange-500 to-yellow-600"
  },
  {
    icon: MessageSquare,
    title: "Lead Capture System",
    description: "Chatbot, booking flow, forms, WhatsApp CTA, auto-emails.",
    gradient: "from-orange-600 to-orange-700"
  },
  {
    icon: Settings,
    title: "Automation Setup",
    description: "Form → CRM → Email/WhatsApp connections.",
    gradient: "from-orange-500 to-pink-600"
  },
  {
    icon: Target,
    title: "Competitor Snapshot",
    description: "Learn where your competitors are weak — and how you can out-convert them.",
    gradient: "from-orange-600 to-purple-600"
  }
];

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0.8]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.95, 1]);
  const y = useTransform(scrollYProgress, [0, 0.2], [100, 0]);

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative py-20 sm:py-32 md:py-40 px-4 sm:px-6 lg:px-8 bg-black overflow-hidden"
    >
      {/* Animated background elements */}
      <motion.div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(255,106,0,0.15) 0%, transparent 70%)",
          y: useTransform(scrollYProgress, [0, 1], ["0%", "50%"]),
        }}
      />

      {/* Grid with clip path reveal */}
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(rgba(255,106,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,106,0,0.02)_1px,transparent_1px)] bg-[size:80px_80px]"
        style={{
          opacity: useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0, 1, 1, 0]),
        }}
      />

      <motion.div 
        className="relative max-w-[1400px] mx-auto"
        style={{ opacity, scale }}
      >
        <motion.div 
          className="text-center max-w-4xl mx-auto mb-24"
          style={{ y }}
        >
          {/* Section label with line animation */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <motion.div
              className="h-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent"
              initial={{ width: 0 }}
              whileInView={{ width: 120 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.span
              className="text-orange-400 tracking-[0.2em] uppercase text-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Our Services
            </motion.span>
            <motion.div
              className="h-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent"
              initial={{ width: 0 }}
              whileInView={{ width: 120 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <motion.h2
            className="text-white mb-8 leading-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-orange-500">
              What You Get
            </span>
          </motion.h2>
          
          <motion.p
            className="text-white/60 text-xl leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            From messaging to automation — everything you need to convert more leads.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.a
            href="#pricing"
            className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-orange-500 text-white rounded-full overflow-hidden relative cursor-hover shadow-lg shadow-orange-500/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="relative z-10 text-lg">View pricing & packages</span>
            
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
      </motion.div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: any; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={cardRef}
      className="group relative p-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent backdrop-blur-xl overflow-hidden cursor-hover"
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ 
        y: -12,
        transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
      }}
    >
      {/* Gradient border glow on hover */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${service.gradient} opacity-20 blur-xl`} />
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        {/* Icon with enhanced styling */}
        <motion.div
          className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg relative overflow-hidden`}
          whileHover={{ 
            scale: 1.1,
            rotate: 5,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <service.icon className="w-8 h-8 text-white relative z-10" />
          
          {/* Icon glow */}
          <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} blur-xl opacity-60`} />
          
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.6 }}
          />
        </motion.div>

        {/* Title */}
        <h3 className="text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-orange-400 transition-all duration-300">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-white/60 leading-relaxed group-hover:text-white/80 transition-colors duration-300">
          {service.description}
        </p>
      </div>

      {/* Hover line accent */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-orange-500 to-transparent"
        initial={{ width: 0 }}
        whileHover={{ width: "100%" }}
        transition={{ duration: 0.4 }}
      />

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,106,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,106,0,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
      </div>
    </motion.div>
  );
}