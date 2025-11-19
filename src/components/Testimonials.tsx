import { motion, useScroll, useTransform, useInView } from "motion/react";
import { useRef, useState, useEffect, useMemo, useCallback } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marcus Chen",
    company: "Velocity Studios",
    role: "Founder",
    content: "Went from a dead website to booking 5–10 qualified leads a month — without running ads. The LCS system completely transformed our pipeline.",
    rating: 5,
    logo: "https://images.unsplash.com/photo-1673767297196-ce9739933932?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBzdHVkaW98ZW58MXx8fHwxNzYzNDQ1NDgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "Sarah Williams",
    company: "Frameshift Creative",
    role: "Creative Director",
    content: "The messaging rewrite alone changed everything. Prospects finally 'get' what we do. Our consultation bookings tripled in the first month.",
    rating: 5,
    logo: "https://images.unsplash.com/photo-1630885664862-b66bc35f47f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGFnZW5jeSUyMGxvZ298ZW58MXx8fHwxNzYzNTQ3NTc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "David Rodriguez",
    company: "Apex Media Group",
    role: "CEO",
    content: "Best investment we made. The booking system + chatbot doubled our monthly calls. We're now closing deals we would have never gotten before.",
    rating: 5,
    logo: "https://images.unsplash.com/photo-1595020738512-66672a9d72a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpYSUyMGNvbXBhbnl8ZW58MXx8fHwxNzYzNTQ3NTc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "Emily Thompson",
    company: "Reel Vision Films",
    role: "Managing Partner",
    content: "From zero leads to consistent pipeline. The AI chatbot pre-qualifies prospects so we only talk to serious buyers. Game changer for our agency.",
    rating: 5,
    logo: "https://images.unsplash.com/photo-1612544409025-e1f6a56c1152?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwc3R1ZGlvfGVufDF8fHx8MTc2MzU0NzU3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "James Park",
    company: "Cutline Productions",
    role: "Head of Operations",
    content: "Our conversion rate went from 2% to 18% after the rebuild. The trust elements and social proof made all the difference.",
    rating: 5,
    logo: "https://images.unsplash.com/photo-1627244714766-94dab62ed964?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZGl0aW5nJTIwc3R1ZGlvfGVufDF8fHx8MTc2MzU0NzU3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "Lisa Anderson",
    company: "Motion House Studios",
    role: "Founder & Creative Lead",
    content: "Finally, a site that actually sells our services. The automated follow-ups alone saved us 10+ hours a week while increasing our close rate.",
    rating: 5,
    logo: "https://images.unsplash.com/photo-1719495214083-cc196c7aef4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW50JTIwY3JlYXRpb24lMjBhZ2VuY3l8ZW58MXx8fHwxNzYzNTQ3NTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

// Additional testimonials for marquee
const marqueeTestimonials = [
  {
    name: "Tom Bradley",
    company: "Edit Suite Co.",
    content: "ROI was immediate. Paid for itself in the first week with 3 new high-ticket clients.",
    rating: 5
  },
  {
    name: "Rachel Green",
    company: "Premiere Agency",
    content: "The competitor analysis showed us exactly where we were losing leads. Fixed it in days.",
    rating: 5
  },
  {
    name: "Mike Johnson",
    company: "Post House Media",
    content: "Our bounce rate dropped 65%. People actually stick around and book calls now.",
    rating: 5
  },
  {
    name: "Nina Patel",
    company: "Frame & Focus",
    content: "We went from 'nice portfolio' to 'how do we start?' conversations. Massive shift.",
    rating: 5
  },
  {
    name: "Chris Martinez",
    company: "Montage Studios",
    content: "The booking calendar integration is seamless. No more back-and-forth emails.",
    rating: 5
  },
  {
    name: "Anna Schmidt",
    company: "Cinematic Edge",
    content: "Best part? The system works 24/7. We wake up to qualified leads in our inbox.",
    rating: 5
  }
];

const duplicatedMarquee = [...marqueeTestimonials, ...marqueeTestimonials];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0.8]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.95, 1]);
  const y = useTransform(scrollYProgress, [0, 0.2], [100, 0]);

  // Track window width for responsive offsets
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-scroll carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="testimonials"
      ref={containerRef}
      className="relative py-20 sm:py-32 md:py-40 px-4 sm:px-6 lg:px-8 bg-black overflow-hidden"
    >
      {/* Background decoration */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(255,106,0,0.1) 0%, transparent 70%)",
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
              Testimonials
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
              What Agencies Are Saying
            </span>
          </motion.h2>

          <motion.p
            className="text-white/60 text-xl leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            Real results from real agencies we've transformed.
          </motion.p>
        </motion.div>

        {/* Marquee section */}
        <div className="relative mt-32">
          {/* Gradient overlays */}
          {/* <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" /> */}

          {/* Row 1 - Left to right */}
          <motion.div
            className="flex gap-6 mb-6"
            animate={{
              x: [0, -100 * marqueeTestimonials.length],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              },
            }}
          >
            {duplicatedMarquee.map((testimonial, index) => (
              <MarqueeCard key={index} testimonial={testimonial} />
            ))}
          </motion.div>

          {/* Row 2 - Right to left */}
          <motion.div
            className="flex gap-6"
            animate={{
              x: [-100 * marqueeTestimonials.length, 0],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              },
            }}
          >
            {duplicatedMarquee.map((testimonial, index) => (
              <MarqueeCard key={index} testimonial={testimonial} reverse />
            ))}
          </motion.div>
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
            <span className="relative z-10 text-lg">Join our happy clients</span>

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

function TestimonialCard({ testimonial, index, isHighlighted }: { testimonial: any; index: number; isHighlighted?: boolean }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={cardRef}
      className="group relative p-6 sm:p-8 rounded-3xl border overflow-hidden cursor-hover w-[90vw] sm:w-[380px] max-w-[380px] h-auto min-h-[400px] sm:h-[440px]"
      style={{
        borderColor: isHighlighted ? "rgba(255, 106, 0, 0.4)" : "rgba(255,255,255,0.1)",
        background: isHighlighted
          ? "linear-gradient(135deg, rgba(255,106,0,0.08) 0%, rgba(255,255,255,0.03) 100%)"
          : "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 100%)",
      }}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {/* Company Logo */}
      <div className="relative mb-6 flex items-center justify-between">
        <div className="w-16 h-16 rounded-xl overflow-hidden bg-white/5 border border-white/10">
          <img
            src={testimonial.logo}
            alt={testimonial.company}
            className="w-full h-full object-cover"
          />
        </div>
        <Quote className="w-10 h-10 text-orange-500/30" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-6">
        {[...Array(testimonial.rating)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.15 + 0.3 + i * 0.05 }}
          >
            <Star className="w-5 h-5 text-orange-400 fill-orange-400" />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <p className="text-white/70 mb-8 leading-relaxed relative z-10 transition-colors" style={{
        color: isHighlighted ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.7)"
      }}>
        "{testimonial.content}"
      </p>

      {/* Author */}
      <div className="absolute bottom-8 left-8 right-8">
        <div className="text-white mb-1">{testimonial.name}</div>
        <div className="text-white/50 text-sm">
          {testimonial.role} • {testimonial.company}
        </div>
      </div>

      {/* Highlight glow */}
      {isHighlighted && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
      )}

      {/* Bottom line accent */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-orange-500 to-transparent"
        initial={{ width: 0 }}
        animate={{ width: isHighlighted ? "100%" : "0%" }}
        transition={{ duration: 0.5 }}
      />
    </motion.div>
  );
}

function MarqueeCard({ testimonial, reverse }: { testimonial: any; reverse?: boolean }) {
  return (
    <div className="flex-shrink-0 w-80 p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.02] to-transparent backdrop-blur-sm hover:border-orange-500/30 transition-all duration-300 group">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-orange-400 fill-orange-400" />
        ))}
      </div>

      {/* Content */}
      <p className="text-white/60 text-sm mb-4 leading-relaxed group-hover:text-white/80 transition-colors">
        "{testimonial.content}"
      </p>

      {/* Author */}
      <div>
        <div className="text-white text-sm">{testimonial.name}</div>
        <div className="text-white/40 text-xs">{testimonial.company}</div>
      </div>

      {/* Hover gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
    </div>
  );
}