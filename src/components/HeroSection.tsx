import React from "react";
import { motion } from "framer-motion";

interface HeroSectionProps {
  onCollectionClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onCollectionClick }) => {
  const line1Words = ["Discover", "preloved,", "dress", "renewed."];
  const line2Words = ["all", "cute", "stuffs", "with", "good", "quality"];

  // Jelly animations for chat bubbles
  const bubbleJellyAnimation = {
    initial: { opacity: 0, scaleX: 1, scaleY: 1 },
    animate: {
      opacity: 1,
      scaleX: [1, 1.25, 0.75, 1.15, 0.95, 1.05, 1],
      scaleY: [1, 0.75, 1.25, 0.85, 1.05, 0.95, 1],
      transition: {
        duration: 0.8,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section className="relative min-h-screen w-full bg-[#F2F2F0] overflow-hidden flex flex-col items-center">
      {/* Centered Main Element */}
      <main className="w-full max-w-[1200px] px-8 pt-[140px] flex flex-col items-center text-center relative z-10">
        
        {/* Animated Headline */}
        <h1 className="font-heading text-[44px] sm:text-[64px] font-extrabold text-[#111111] leading-[1.0] tracking-[-3px] max-w-[1100px] select-none">
          <div className="block mb-2">
            {line1Words.map((word, i) => (
              <motion.span
                key={`l1-${i}`}
                className="inline-block mr-[0.25em]"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.08 }}
              >
                {word}
              </motion.span>
            ))}
          </div>
          <div className="block text-[#DB619E]">
            {line2Words.map((word, i) => {
              const globalIndex = line1Words.length + i;
              return (
                <motion.span
                  key={`l2-${i}`}
                  className="inline-block mr-[0.25em]"
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: globalIndex * 0.08 }}
                >
                  {word}
                </motion.span>
              );
            })}
          </div>
        </h1>

        {/* Spacer for Cards Overlay with absolute chat bubbles above it */}
        <div className="relative mt-10 h-[260px] w-full max-w-[1100px]">
          
          {/* @preloved bubble */}
          <motion.div
            className="absolute left-4 sm:left-[calc(50%-320px)] sm:translate-x-0 top-[-12px] z-[20] bg-[#4D7EFF] px-3 sm:px-[18px] py-[6px] sm:py-[8px] rounded-full shadow-lg pointer-events-auto"
            variants={bubbleJellyAnimation}
            initial="initial"
            animate="animate"
            style={{ originX: 0.15, originY: 1 }}
            transition={{ delay: 3.05 }}
            viewport={{ once: true }}
          >
            <span className="font-heading text-[11px] sm:text-[15px] font-semibold text-white text-center block">
@preloved
            </span>
            {/* Bubble Tail */}
            <div 
              className="absolute bottom-[-8px] left-[16px] w-0 h-0"
              style={{
                borderLeft: "8px solid transparent",
                borderRight: "4px solid transparent",
                borderTop: "10px solid #4D7EFF",
              }}
            />
          </motion.div>

          {/* @thrift bubble */}
          <motion.div
            className="absolute sm:left-auto left-1/3 sm:right-[calc(50%-420px)] sm:translate-x-0 top-[32px] sm:top-[-20px] z-[20] bg-[#3DBF7A] px-3 sm:px-[18px] py-[6px] sm:py-[8px] rounded-full shadow-lg pointer-events-auto"
            variants={bubbleJellyAnimation}
            initial="initial"
            animate="animate"
            style={{ originX: 0.85, originY: 1 }}
            transition={{ delay: 3.20 }}
            viewport={{ once: true }}
          >
            <span className="font-heading text-[11px] sm:text-[15px] font-semibold text-white text-center block">
@thrift
            </span>
            {/* Bubble Tail */}
            <div 
              className="absolute bottom-[-8px] right-[16px] w-0 h-0"
              style={{
                borderLeft: "4px solid transparent",
                borderRight: "8px solid transparent",
                borderTop: "10px solid #3DBF7A",
              }}
            />
          </motion.div>
        </div>

        {/* Hero Paragraph */}
        <motion.p
          className="font-body text-[16px] font-normal text-black/55 leading-[1.6] max-w-[480px] mt-24 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 2.2 }}
        >
          Cute thrifted pieces for your aesthetic wardrobe.
        </motion.p>

        {/* Hero CTA Buttons */}
        <motion.div
          className="flex items-center gap-4 mt-12 pb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 2.4 }}
        >
          <button
            onClick={onCollectionClick}
            className="bg-[#111111] text-white font-heading text-[15px] font-semibold px-7 py-[14px] rounded-full border-none cursor-pointer hover:bg-[#333333] transition-colors shadow-sm active:scale-98"
          >
            Browse Collection
          </button>
          <button
            onClick={() => window.open("https://carousell.app.link/vwL68o9wr4b", "_blank")}
            className="bg-transparent text-[#111111] font-heading text-[15px] font-medium px-5 py-[14px] rounded-full border-none cursor-pointer hover:bg-black/6 transition-colors active:scale-98"
          >
            DM to Order
          </button>
        </motion.div>

      </main>
    </section>
  );
};
