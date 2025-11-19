import { motion, useScroll, useTransform, useInView } from "motion/react";
import { useRef } from "react";
import { Check, Zap, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Mini Lead Fix",
    price: "Starting $350",
    period: "one-time",
    description: "Quick fixes that start converting leads faster",
    features: [
      "1 landing page rebuild",
      "Messaging fixes",
      "CTA optimization",
      "Lead form + WhatsApp CTA",
      "Light trust section",
      "Basic mobile optimization"
    ],
    cta: "Get Started",
    popular: false,
    icon: Sparkles,
    customQuote: false
  },
  {
    name: "Full LCS System",
    price: "Starting $1,000",
    period: "one-time",
    description: "Complete transformation that captures and converts",
    features: [
      "3–5 high-converting pages",
      "Complete messaging rewrite",
      "Lead capture engine",
      "Booking system",
      "AI chatbot",
      "Competitor snapshot",
      "Mobile-first redesign"
    ],
    cta: "Most Popular",
    popular: true,
    icon: Zap,
    customQuote: false
  },
  {
    name: "Premium LCS",
    price: "Custom Quote",
    period: "",
    description: "Enterprise-level conversion machine with ongoing optimization",
    features: [
      "Full site rebuild",
      "Conversion architecture",
      "Advanced automations",
      "Behavioral analytics",
      "A/B testing",
      "30-day performance optimization"
    ],
    cta: "Get Custom Quote",
    popular: false,
    icon: Sparkles,
    customQuote: true
  }
];

export function Pricing() {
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
      id="pricing"
      ref={containerRef}
      className="relative py-20 sm:py-32 md:py-40 px-4 sm:px-6 lg:px-8 bg-black overflow-hidden"
    >
      {/* Background grid */}
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(rgba(255,106,0,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,106,0,0.015)_1px,transparent_1px)] bg-[size:60px_60px]"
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
              Pricing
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
            Simple Pricing.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-orange-500">
              Real Results.
            </span>
          </motion.h2>
          
          <motion.p
            className="text-white/60 text-xl leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            All projects delivered in 7–10 days with full transparency and weekly updates.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <PricingCard key={index} plan={plan} index={index} />
          ))}
        </div>

        {/* Money-back guarantee */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-white/50 text-lg">
            All plans include a 30-day money-back guarantee. Need a custom solution?{" "}
            <a href="#contact" className="text-orange-400 hover:text-orange-300 underline underline-offset-4 transition-colors cursor-hover">
              Contact us
            </a>
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.a
            href="#contact"
            className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-orange-500 text-white rounded-full overflow-hidden relative cursor-hover shadow-lg shadow-orange-500/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="relative z-10 text-lg">Get Your Free Website Audit</span>
            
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

function PricingCard({ plan, index }: { plan: any; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={cardRef}
      className={`group relative p-8 rounded-3xl backdrop-blur-xl ${
        plan.popular
          ? 'border-2 border-orange-500/50 bg-gradient-to-b from-orange-500/10 via-orange-500/5 to-transparent'
          : 'border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent overflow-hidden'
      }`}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ 
        y: plan.popular ? -20 : -12,
        scale: plan.popular ? 1.02 : 1,
      }}
    >
      {plan.popular && (
        <motion.div
          className="absolute -top-5 left-1/2 -translate-x-1/2 z-20"
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full shadow-lg relative overflow-hidden">
            <Zap className="w-4 h-4 fill-white" />
            <span className="text-sm font-medium">Most Popular</span>
            <div className="absolute inset-0 bg-orange-400 blur-xl opacity-50" />
          </div>
        </motion.div>
      )}

      {/* Icon */}
      <motion.div
        className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden ${
          plan.popular
            ? 'bg-gradient-to-br from-orange-500 to-orange-600'
            : 'bg-white/5'
        }`}
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <plan.icon className={`w-8 h-8 ${plan.popular ? 'text-white' : 'text-orange-500'} relative z-10`} />
        {plan.popular && <div className="absolute inset-0 bg-orange-400 blur-xl opacity-50" />}
      </motion.div>

      <div className="mb-8">
        <h3 className="text-white mb-3 text-2xl">{plan.name}</h3>
        <div className="flex items-baseline gap-2 mb-4">
          <motion.span
            className="text-white"
            style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)" }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.15 + 0.3 }}
          >
            {plan.price}
          </motion.span>
          <span className="text-white/50">/ {plan.period}</span>
        </div>
        <p className="text-white/60 leading-relaxed">{plan.description}</p>
      </div>

      <motion.a
        href="#contact"
        className={`block w-full py-4 rounded-xl text-center transition-colors mb-8 relative overflow-hidden ${
          plan.popular
            ? 'bg-orange-500 text-white hover:bg-orange-600'
            : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
        }`}
        whileHover={{ 
          scale: 1.02,
          y: -2,
        }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <span className="relative z-10 font-medium">{plan.cta}</span>
        {plan.popular && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-orange-600 to-orange-500"
            initial={{ x: "-100%" }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </motion.a>

      <ul className="space-y-4">
        {plan.features.map((feature: string, featureIndex: number) => (
          <motion.li
            key={featureIndex}
            className="flex items-start gap-3"
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: index * 0.15 + 0.4 + featureIndex * 0.05 }}
          >
            <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
            <span className="text-white/70 group-hover:text-white/90 transition-colors">{feature}</span>
          </motion.li>
        ))}
      </ul>

      {/* Glow effect for popular plan */}
      {plan.popular && (
        <div className="absolute -inset-[2px] bg-gradient-to-r from-orange-500/30 via-orange-600/30 to-orange-500/30 rounded-3xl blur-2xl -z-10 opacity-50 group-hover:opacity-100 transition-opacity" />
      )}

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}