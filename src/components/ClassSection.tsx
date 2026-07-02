import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import products from "../../products.json";

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const shuffled = shuffleArray(products as { image: string }[]);
const productSlides = shuffled.slice(0, 10).map((p) => p.image.replace("_progressive_thumbnail.jpg", ".jpg"));

interface ClassSectionProps {
  onCollectionClick?: () => void;
}

export const ClassSection: React.FC<ClassSectionProps> = ({ onCollectionClick }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = productSlides;
  // Autoplay setInterval with cleanup
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [activeSlide, slides.length]);

  const words = ["Find", "your", "next", "favorite."];

  const jellyAnimation = {
    initial: { opacity: 0, scaleX: 1, scaleY: 1 },
    animate: {
      opacity: 1,
      scaleX: [1, 1.25, 0.75, 1.15, 0.95, 1.05, 1],
      scaleY: [1, 0.75, 1.25, 0.85, 1.05, 0.95, 1],
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      data-section="three"
      className="relative min-h-screen w-full bg-[#F2F2F0] px-16 py-20 flex flex-col justify-start overflow-hidden select-none"
    >
      {/* Top Text Block */}
      <div className="max-w-[520px] mb-10 relative z-10">
        {/* Eyebrow */}
        <motion.div
          className="font-heading text-[11px] font-medium tracking-[2.5px] text-black/45 mb-5 uppercase"
          initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          CURATED BY BEARBERRY
        </motion.div>

        {/* Heading */}
        <h2 className="font-heading text-[80px] font-extrabold text-[#111111] leading-[1.0] tracking-[-2.5px] m-0">
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-[0.2em]"
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.07 }}
            >
              {word}
            </motion.span>
          ))}
        </h2>
      </div>

      {/* Floating @reatha Tag */}
      <motion.div
        className="absolute top-[120px] right-[180px] z-10 bg-[#111111] px-[22px] py-[10px] rounded-full shadow-lg pointer-events-auto"
        variants={jellyAnimation}
        initial="initial"
        whileInView="animate"
        style={{ originX: 0.85, originY: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.65 }}
      >
        <span className="font-heading text-[16px] font-semibold text-white">
@bearberry
        </span>
        {/* Tail */}
        <div
          className="absolute bottom-[-9px] right-[24px] w-0 h-0"
          style={{
            borderLeft: "8px solid transparent",
            borderRight: "4px solid transparent",
            borderTop: "10px solid #111111",
          }}
        />
      </motion.div>

      {/* Autoplay Banner */}
      <motion.div
        className="relative w-full h-[600px] bg-[#111111] rounded-[24px] overflow-hidden"
        initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
      >
        {/* Banner Images Stack */}
        {slides.map((src, index) => {
          const isActive = index === activeSlide;
          return (
            <motion.img
              key={src}
              src={src}
              alt={`Banner slide ${index + 1}`}
              className="absolute inset-0 w-full h-full object-cover object-top select-none pointer-events-none"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.04,
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          );
        })}

        {/* Top-Right Dots Controls */}
        <div className="absolute top-6 right-6 z-10 flex gap-[5px] pointer-events-auto">
          {slides.map((_, index) => {
            const isActive = index === activeSlide;
            return (
              <button
                key={index}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className="h-[6px] rounded-full cursor-pointer transition-all duration-300 border-none p-0 shrink-0"
                style={{
                  width: isActive ? "18px" : "6px",
                  backgroundColor: isActive
                    ? "rgba(255, 255, 255, 0.95)"
                    : "rgba(255, 255, 255, 0.45)",
                }}
              />
            );
          })}
        </div>

        {/* Bottom-Left Watch CTA with Pulsing Rings */}
        <div className="absolute bottom-7 left-7 z-10 flex items-center pointer-events-auto">
          <div className="relative inline-block">
            {/* Ring 1 */}
            <motion.span
              className="absolute rounded-full border-2 border-white/40 pointer-events-none"
              style={{ inset: "-8px" }}
              animate={{
                scale: [1, 1.5],
                opacity: [0.8, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
            {/* Ring 2 */}
            <motion.span
              className="absolute rounded-full border-2 border-white/25 pointer-events-none"
              style={{ inset: "-4px" }}
              animate={{
                scale: [1, 1.5],
                opacity: [0.8, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
                delay: 0.5,
              }}
            />
            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
              onClick={onCollectionClick}
              className="relative z-[2] bg-white text-[#111111] font-heading text-[15px] font-semibold px-7 py-3 rounded-full border-none cursor-pointer flex items-center gap-2 shadow-md hover:bg-white/95"
            >
              <Play size={14} className="fill-[#111111] text-[#111111]" />
              Collection
            </motion.button>
          </div>
        </div>

        {/* Bottom-Right Arrow Navigation Buttons */}
        <div className="absolute bottom-7 right-7 z-10 flex gap-[10px] pointer-events-auto">
          {/* Previous Arrow */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            onClick={handlePrev}
            aria-label="Previous slide"
            className="w-11 h-11 rounded-full bg-white/90 shadow-lg flex items-center justify-center cursor-pointer border-none transition-colors hover:bg-white active:scale-95"
          >
            <ChevronLeft size={20} className="text-[#111111]" />
          </motion.button>

          {/* Next Arrow */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            onClick={handleNext}
            aria-label="Next slide"
            className="w-11 h-11 rounded-full bg-white/90 shadow-lg flex items-center justify-center cursor-pointer border-none transition-colors hover:bg-white active:scale-95"
          >
            <ChevronRight size={20} className="text-[#111111]" />
          </motion.button>
        </div>

      </motion.div>
    </section>
  );
};
