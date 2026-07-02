import React from "react";
import { motion } from "framer-motion";

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full overflow-hidden"
    >
      <img
        src="/about-bg.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center px-8 text-center">
        <motion.p
          className="font-body text-[15px] text-white/60 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          cute thrifted pieces, always good quality
        </motion.p>

        <motion.hr
          className="w-12 border-t border-white/20 my-6"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        />

        <motion.div
          className="flex flex-col items-center gap-3 font-body text-[14px] text-white/70 max-w-[400px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          <span>each piece is one-of-a-kind — once sold, it's gone</span>
          <span>chat 8am-9pm | shipping h+1 after payment</span>
          <span>preloved with love</span>
          <span>transfer only — price excludes shipping</span>
          <span>serious buyers only, please</span>
        </motion.div>

        <motion.div
          className="mt-8 font-body text-[13px] text-white/50"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          ampera, south jakarta
        </motion.div>
      </div>
    </section>
  );
};
