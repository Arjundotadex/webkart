import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { AlertTriangle } from "lucide-react";

export function CoreValueSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["100px", "-100px"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const problems = [
    "Your messaging doesn't hook visitors in 3 seconds.",
    "Your CTA path is confusing or hidden.",
    "Your pages look good but don't convert.",
    "You're not capturing leads from existing traffic.",
    "You're losing warm visitors every single day."
  ];

  return (
    <section 
      ref={containerRef}
      className="relative py-32 bg-black overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-orange-500/5 rounded-full blur-3xl" />
      </div>

      {/* Animated grid */}
      <motion.div 
        className="absolute inset-0 bg-[linear-gradient(rgba(255,106,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,106,0,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"
        style={{ y, opacity: 0.5 }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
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
            <AlertTriangle className="w-4 h-4 text-orange-500" />
            <span className="text-orange-500 text-sm tracking-wider uppercase">The Real Problem</span>
          </motion.div>

          <h2 className="text-white mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
            Your Website Isn't the Problem —{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-400">
              Your Lead System Is.
            </span>
          </h2>
        </motion.div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              className="group relative p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, borderColor: "rgba(255, 106, 0, 0.3)" }}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Number badge */}
              <div className="relative mb-4 w-12 h-12 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <span className="text-orange-500">{index + 1}</span>
              </div>

              {/* Problem text */}
              <p className="relative text-white/80 leading-relaxed">
                {problem}
              </p>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-orange-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}

          {/* CTA Card */}
          <motion.div
            className="relative p-8 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/30 overflow-hidden flex items-center justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: problems.length * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="relative z-10 text-center">
              <p className="text-white/60 mb-2">Sound familiar?</p>
              <p className="text-orange-500">Let's fix this →</p>
            </div>

            {/* Animated background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/10 to-orange-500/0"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </div>

        {/* Bottom statement */}
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-white/60 text-lg leading-relaxed">
            We fix these problems using a{" "}
            <span className="text-white font-medium">conversion-first system</span>{" "}
            built for agencies that want{" "}
            <span className="text-white font-medium">real results</span>, not just traffic.
          </p>
        </motion.div>
      </div>
    </section>
  );
}