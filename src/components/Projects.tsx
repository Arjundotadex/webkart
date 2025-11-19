import { motion, useScroll, useTransform, useInView } from "motion/react";
import { useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const projects = [
  {
    company: "Agency Redesign",
    industry: "Increased conversions by 38%",
    image: "https://images.unsplash.com/photo-1627244714766-94dab62ed964?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBzdHVkaW98ZW58MXx8fHwxNzYzNDc4ODQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    results: {
      leads: "+38%",
      conversion: "3-7/week",
      revenue: "Conversions"
    },
    description: "Rebuilt messaging, CTA flow, and lead capture. Client now books 3–7 calls/week from the same traffic.",
    color: "orange"
  },
  {
    company: "Content Studio",
    industry: "4x more inbound leads",
    image: "https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc2MzQ0ODU3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    results: {
      leads: "4x",
      conversion: "More Leads",
      revenue: "Chatbot"
    },
    description: "Replaced outdated portfolio site with a conversion-focused LCS. Installed chatbot + booking system.",
    color: "red"
  },
  {
    company: "Marketing Agency",
    industry: "Shorter sales cycles",
    image: "https://images.unsplash.com/photo-1762341107847-d4d75c6da8c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MzQ4NTMzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    results: {
      leads: "Faster",
      conversion: "Conversions",
      revenue: "Sales"
    },
    description: "Clarified offer, added trust elements, and redesigned landing pages for faster upfront conversions.",
    color: "yellow"
  }
];

export function Projects() {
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
      id="projects"
      ref={containerRef}
      className="relative py-20 sm:py-32 md:py-40 px-4 sm:px-6 lg:px-8 bg-black overflow-hidden"
    >
      {/* Decorative elements */}
      <motion.div
        className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(255,106,0,0.12) 0%, transparent 70%)",
          y: useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]),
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
              Our Work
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
              Recent Transformations
            </span>
          </motion.h2>
          
          <motion.p
            className="text-white/60 text-xl leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            From pretty websites to powerful lead-machines.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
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
            href="#contact"
            className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-orange-500 text-white rounded-full overflow-hidden relative cursor-hover shadow-lg shadow-orange-500/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="relative z-10 text-lg">Get similar results for your agency</span>
            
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

function ProjectCard({ project, index }: { project: any; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={cardRef}
      className="group relative rounded-3xl overflow-hidden cursor-hover"
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 1, 
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1]
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -16 }}
    >
      {/* Image container with clip-path reveal */}
      <div className="relative aspect-[4/3] overflow-hidden bg-black">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.2 }}
          animate={isInView ? { scale: 1 } : { scale: 1.2 }}
          transition={{ duration: 1.4, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <ImageWithFallback
            src={project.image}
            alt={project.company}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </motion.div>
        
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Play button overlay */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Play className="w-8 h-8 text-white fill-white ml-1" />
          </motion.div>
        </motion.div>

        {/* Industry tag */}
        <div className="absolute top-4 left-4 px-4 py-2 bg-black/60 backdrop-blur-xl rounded-full border border-white/10">
          <span className="text-white/90 text-sm">{project.industry}</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 border-t-0 backdrop-blur-xl p-6">
        {/* Title */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-orange-400 transition-all duration-300">
              {project.company}
            </h3>
          </div>
          <motion.div
            whileHover={{ scale: 1.3, rotate: 45 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <ArrowUpRight className="w-6 h-6 text-white/40 group-hover:text-orange-400 transition-colors" />
          </motion.div>
        </div>
        
        <p className="text-white/60 leading-relaxed mb-6 group-hover:text-white/80 transition-colors">
          {project.description}
        </p>
        
        {/* Results grid */}
        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
          {Object.entries(project.results).map(([key, value], i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15 + 0.3 + i * 0.1 }}
            >
              <div className="text-orange-400 mb-1">{value}</div>
              <div className="text-white/50 text-xs capitalize">{key}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Glow effect */}
      <div className="absolute -inset-[1px] bg-gradient-to-r from-orange-500/20 via-transparent to-orange-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10" />
    </motion.div>
  );
}