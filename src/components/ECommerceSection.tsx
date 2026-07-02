import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export const ECommerceSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Track if Section 2 is at least 95% in view
  const isSectionInView = useInView(sectionRef, { amount: 0.95, once: false });

  const line1 = ["Showcase,", "Sell"];
  const line2 = ["&", "acquire", "arts", "to"];
  const line3 = ["our", "marketplace."];

  return (
    <div
      ref={sectionRef}
      data-section="two"
      className="relative min-h-[calc(100vh-30px)] w-full bg-[#F2F2F0] px-16 pt-20 pb-0 flex items-start overflow-hidden select-none"
    >
      {/* Left Column (520px wide) */}
      <div className="w-[520px] pt-8 flex flex-col items-start z-10 shrink-0">
        
        {/* Eyebrow */}
        <motion.div
          className="font-heading text-[11px] font-medium tracking-[2.5px] text-black/45 mb-5 uppercase"
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          E-COMMERCE
        </motion.div>

        {/* Headline */}
        <h2 className="font-heading text-[60px] font-extrabold text-[#111111] leading-[1.05] tracking-[-1.5px] m-0 select-none">
          <div className="block">
            {line1.map((word, i) => (
              <motion.span
                key={`l1-${i}`}
                className="inline-block mr-[0.25em]"
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.06 }}
              >
                {word}
              </motion.span>
            ))}
          </div>
          <div className="block text-[#C0392B]">
            {line2.map((word, i) => {
              const globalIndex = line1.length + i;
              return (
                <motion.span
                  key={`l2-${i}`}
                  className="inline-block mr-[0.25em]"
                  initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: globalIndex * 0.06 }}
                >
                  {word}
                </motion.span>
              );
            })}
          </div>
          <div className="block">
            {line3.map((word, i) => {
              const globalIndex = line1.length + line2.length + i;
              return (
                <motion.span
                  key={`l3-${i}`}
                  className="inline-block mr-[0.25em]"
                  initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: globalIndex * 0.06 }}
                >
                  {word}
                </motion.span>
              );
            })}
          </div>
        </h2>

        {/* Paragraph */}
        <motion.p
          className="font-body text-[15px] font-normal text-black/55 leading-[1.65] max-w-[340px] mt-7 text-left"
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
        >
          Dynamic community where artists and buyers seamlessly merge. ArtFusion brings together creators and enthusiasts to share creativity.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex items-center gap-3 mt-12"
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.7 }}
        >
          <button className="bg-[#111111] text-white font-heading text-[15px] font-semibold px-7 py-[14px] rounded-full border-none cursor-pointer hover:bg-[#333333] transition-colors shadow-sm active:scale-98">
            Join for $9.99/m
          </button>
          <button className="bg-transparent text-[#111111] font-heading text-[15px] font-medium px-5 py-[14px] rounded-full border-[1.5px] border-black/15 cursor-pointer hover:bg-black/5 transition-colors active:scale-98">
            Read more
          </button>
        </motion.div>

      </div>

      {/* Floating Tag Bubbles overlaying the card cascade */}
      {/* Howard Tag */}
      <motion.div
        className="absolute top-[260px] left-[calc(40%+340px)] z-[20] bg-[#C0392B] px-5 py-[9px] rounded-full shadow-lg pointer-events-auto"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={isSectionInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
        style={{ originX: 0.5, originY: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <span className="font-heading text-[15px] font-semibold text-white">
          @howard
        </span>
        {/* Tail */}
        <div
          className="absolute bottom-[-9px] left-1/2 -translate-x-1/2 w-0 h-0"
          style={{
            borderLeft: "8px solid transparent",
            borderRight: "8px solid transparent",
            borderTop: "10px solid #C0392B",
          }}
        />
      </motion.div>

      {/* Robin Tag */}
      <motion.div
        className="absolute top-[430px] left-[calc(40%+680px)] z-[20] bg-[#111111] px-5 py-[9px] rounded-full shadow-lg pointer-events-auto"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={isSectionInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
        style={{ originX: 0.15, originY: 1 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
      >
        <span className="font-heading text-[15px] font-semibold text-white">
          @robin
        </span>
        {/* Tail */}
        <div
          className="absolute bottom-[-9px] left-[20px] w-0 h-0"
          style={{
            borderLeft: "8px solid transparent",
            borderRight: "8px solid transparent",
            borderTop: "10px solid #111111",
          }}
        />
      </motion.div>

      {/* Empty right side. The ScrollCards overlay renders the card ladder here */}
      <div className="flex-1 h-full min-h-[400px]" />
    </div>
  );
};
