import { motion } from "motion/react";
import logo from "figma:asset/f0f4d5d7bd8b726ceec2c8a56857d47583bf725c.png";

export function LoadingAnimation() {
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50 overflow-hidden">
      <div className="relative">
        {/* Logo */}
        <motion.div
          className="relative z-10 flex items-center justify-center"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          <motion.div
            className="w-24 h-24"
            animate={{
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: [0.4, 0, 0.6, 1],
            }}
          >
            <img src={logo} alt="Logo" className="w-full h-full object-contain" />
          </motion.div>
        </motion.div>
      </div>

      {/* Circle wipe effect - bottom left to top right */}
      <motion.div
        className="absolute rounded-full bg-orange-500"
        initial={{
          width: 0,
          height: 0,
          bottom: "-10%",
          left: "-10%",
          opacity: 0.8,
        }}
        animate={{
          width: "250vmax",
          height: "250vmax",
          bottom: "-125vmax",
          left: "-125vmax",
          opacity: [0.8, 0.6, 0],
        }}
        transition={{
          duration: 2.2,
          ease: [0.22, 1, 0.36, 1],
          times: [0, 0.5, 1],
        }}
      />

      {/* Secondary circle for depth */}
      <motion.div
        className="absolute rounded-full bg-orange-600"
        initial={{
          width: 0,
          height: 0,
          bottom: "-10%",
          left: "-10%",
          opacity: 0.4,
        }}
        animate={{
          width: "220vmax",
          height: "220vmax",
          bottom: "-110vmax",
          left: "-110vmax",
          opacity: [0.4, 0.3, 0],
        }}
        transition={{
          duration: 2.2,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
          times: [0, 0.5, 1],
        }}
      />
    </div>
  );
}