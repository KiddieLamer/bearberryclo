import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const products = [
  {
    id: "1447163152",
    title: "Nathelabel classic paris jadul black hitam",
    price: "Rp 30,000",
    image: "https://media.karousell.com/media/photos/products/2026/7/2/nathelabel_classic_paris_jadul_1782974200_e62bf936_progressive_thumbnail.jpg",
  },
  {
    id: "1396851320",
    title: "Halter tank top atasan ribbed aesthete sage",
    price: "Rp 40,000",
    image: "https://media.karousell.com/media/photos/products/2025/10/7/halter_tank_top_atasan_ribbed__1759800532_5795c47c_progressive_thumbnail.jpg",
  },
  {
    id: "1385613885",
    title: "Sweater crewneck atasan stripes garis y2k grunge",
    price: "Rp 50,000",
    image: "https://media.karousell.com/media/photos/products/2025/8/8/sweater_crewneck_atasan_stripe_1754695693_72dddaca_progressive_thumbnail.jpg",
  },
  {
    id: "1226970305",
    title: "Hardware Outer Cardigan Short Sleeve Lengan Pendek",
    price: "Rp 67,000",
    image: "https://media.karousell.com/media/photos/products/2023/4/16/hardware_outer_cardigan_short__1681636009_84983aeb_progressive_thumbnail.jpg",
  },
  {
    id: "1189961898",
    title: "Cardigan rajut knit pink dusty",
    price: "Rp 49,000",
    image: "https://media.karousell.com/media/photos/products/2022/10/11/cardigan_rajut_knit_pink_dusty_1665460022_aa923342_progressive_thumbnail.jpg",
  },
  {
    id: "1436587376",
    title: "Straight jeans blue denim celana jeans bawahan",
    price: "Rp 115,000",
    image: "https://media.karousell.com/media/photos/products/2026/5/7/straight_jeans_blue_denim_cela_1778155761_e940c9bd_progressive_thumbnail.jpg",
  },
  {
    id: "1429595144",
    title: "Hon & yan shoulder bag square sling bag black",
    price: "Rp 75,000",
    image: "https://media.karousell.com/media/photos/products/2026/4/1/hon__yan_shoulder_bag_square_s_1775039619_61d0755c_progressive_thumbnail.jpg",
  },
];

// Cubic Bezier curve solver helper
const smoothEase: [number, number, number, number] = [0.22, 1.0, 0.36, 1.0];

function solveUForY(yTarget: number, y1: number, y2: number): number {
  let low = 0;
  let high = 1;
  for (let iter = 0; iter < 20; iter++) {
    const u = (low + high) / 2;
    const y = 3 * (1 - u) * (1 - u) * u * y1 + 3 * (1 - u) * u * u * y2 + u * u * u;
    if (y < yTarget) {
      low = u;
    } else {
      high = u;
    }
  }
  return (low + high) / 2;
}

function getTimeForProgress(progress: number, ease: [number, number, number, number]): number {
  const [x1, y1, x2, y2] = ease;
  const u = solveUForY(progress, y1, y2);
  const t = 3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u;
  return t;
}

// Coordinate definitions for Section 1 slots
const slots = [
  { x: -480, y: 18, rotate: -18, scale: 0.88, z: 1 },
  { x: -310, y: 6, rotate: -10, scale: 0.92, z: 2 },
  { x: -155, y: -2, rotate: -4, scale: 0.96, z: 3 },
  { x: 0, y: -8, rotate: 0, scale: 1.0, z: 4 },
  { x: 160, y: -2, rotate: 5, scale: 0.96, z: 3 },
  { x: 320, y: 6, rotate: 12, scale: 0.92, z: 2 },
  { x: 480, y: 18, rotate: 20, scale: 0.88, z: 1 },
];

// Helper to pre-compute the reveal delays for slots 1 to 6
const getRevealDelays = () => {
  const delays: number[] = [0]; // slot 0 is the lead card and doesn't use this
  const sweepStart = 0.8 + 0.72 + 0.6; // 2.12s
  const sweepLeftDuration = 1.6;
  const x0 = slots[0].x; // -480
  const x6 = slots[6].x; // 480
  const denom = x0 - x6; // -960

  for (let i = 1; i <= 6; i++) {
    const progress = (slots[i].x - x6) / denom;
    const revealTime = getTimeForProgress(progress, smoothEase);
    const delay = sweepStart + revealTime * sweepLeftDuration;
    delays.push(delay);
  }
  return delays;
};

const revealDelays = getRevealDelays();

// Cascade target layout for Section 2 (diagonal ladder)
const cascadeTargets = Array.from({ length: 7 }, (_, i) => ({
  top: 300 + i * 70,
  left: 20 + i * 150,
  rotate: -3 + i * 3,
  z: 7 - i,
}));

// Linear interpolation helper
function interpolate(value: number, inputRange: number[], outputRange: number[]): number {
  if (value <= inputRange[0]) return outputRange[0];
  if (value >= inputRange[inputRange.length - 1]) return outputRange[outputRange.length - 1];

  for (let i = 0; i < inputRange.length - 1; i++) {
    const startX = inputRange[i];
    const endX = inputRange[i + 1];
    if (value >= startX && value <= endX) {
      const startY = outputRange[i];
      const endY = outputRange[i + 1];
      const t = (value - startX) / (endX - startX);
      return startY + t * (endY - startY);
    }
  }
  return outputRange[outputRange.length - 1];
}

interface ScrollCardsProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export const ScrollCards: React.FC<ScrollCardsProps> = ({ containerRef }) => {
  const [introDone, setIntroDone] = useState(false);
  const [vp, setVp] = useState({ w: window.innerWidth, h: window.innerHeight });
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);
  const [revealedStates, setRevealedStates] = useState<boolean[]>(Array(7).fill(false));
  const [currentProgress, setCurrentProgress] = useState(0);

  const [lockParams, setLockParams] = useState({
    lockProgress: 0.5,
    scrollableHeight: 1000,
    containerTop: 0,
    sectionTwoTop: 1000,
    sectionHeight: 800,
  });

  // Track viewport dimensions
  useEffect(() => {
    const handleResize = () => {
      setVp({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fail-safe timer to guarantee intro animation transitions to scroll link
  useEffect(() => {
    const timer = setTimeout(() => {
      setIntroDone(true);
    }, 3800);
    return () => clearTimeout(timer);
  }, []);

  // Measure Section 2 on mount & resize (plus 300ms timeout)
  const measureLayout = () => {
    const container = containerRef.current;
    const sectionTwo = document.querySelector('[data-section="two"]');
    if (!container || !sectionTwo) return;

    const containerRect = container.getBoundingClientRect();
    const sectionTwoRect = sectionTwo.getBoundingClientRect();

    const docScrollY = window.scrollY;
    const containerTop = containerRect.top + docScrollY;
    const containerScrollHeight = container.scrollHeight;
    const sectionTwoTop = sectionTwoRect.top + docScrollY;
    const sectionHeight = sectionTwoRect.height;

    const scrollableHeight = containerScrollHeight - window.innerHeight;
    const rawProgress = (sectionTwoTop - containerTop) / (scrollableHeight || 1);
    const lockProgress = Math.max(0.05, Math.min(0.99, rawProgress));

    setLockParams({
      lockProgress,
      scrollableHeight,
      containerTop,
      sectionTwoTop,
      sectionHeight,
    });
  };

  useEffect(() => {
    measureLayout();

    let resizeTimeout: any;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        measureLayout();
      }, 300);
    };

    window.addEventListener("resize", handleResize);
    // Add load listener as well for assets settling
    window.addEventListener("load", measureLayout);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("load", measureLayout);
      clearTimeout(resizeTimeout);
    };
  }, [containerRef]);

  // Bind scroll progress of container
  const { scrollYProgress } = useScroll();

  // Watch scroll progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setCurrentProgress(latest);
  });

  // Use a ref to feed the latest layout details to functional transforms to avoid stale closures
  const layoutRef = useRef({
    lp: lockParams.lockProgress,
    vp: vp,
    slots: slots,
    cascade: cascadeTargets,
    scrollableHeight: lockParams.scrollableHeight,
  });

  useEffect(() => {
    layoutRef.current = {
      lp: lockParams.lockProgress,
      vp: vp,
      slots: slots,
      cascade: cascadeTargets,
      scrollableHeight: lockParams.scrollableHeight,
    };
  }, [lockParams, vp]);

  // Create MotionValues for scroll-linked coordinates for each card
  const xTransforms = Array.from({ length: 7 }, (_, i) =>
    useTransform(scrollYProgress, (latest) => {
      const layout = layoutRef.current;
      const clamped = Math.max(0, Math.min(layout.lp, latest));
      const p1 = layout.lp * 0.33;
      const p2 = layout.lp * 0.66;

      const slot = layout.slots[i];
      const cascadeItem = layout.cascade[i];

      const s1Cx = layout.vp.w / 2 + slot.x;
      const stackCx = layout.vp.w / 2;
      const cascadeLeftRef = layout.vp.w * 0.4;
      const s2Cx = cascadeLeftRef + cascadeItem.left + 220 / 2;

      return interpolate(clamped, [0, p1, p2, layout.lp], [s1Cx, stackCx, stackCx, s2Cx]);
    })
  );

  const yTransforms = Array.from({ length: 7 }, (_, i) =>
    useTransform(scrollYProgress, (latest) => {
      const layout = layoutRef.current;
      const clamped = Math.max(0, Math.min(layout.lp, latest));
      const p1 = layout.lp * 0.33;
      const p2 = layout.lp * 0.66;

      const slot = layout.slots[i];
      const cascadeItem = layout.cascade[i];

      const s1Cy = 522 + slot.y; // HERO_ROW_Y = 522px
      const stackCy = layout.vp.h / 2;
      const s2Cy = cascadeItem.top + 220 / 2;

      return interpolate(clamped, [0, p1, p2, layout.lp], [s1Cy, stackCy, s2Cy, s2Cy]);
    })
  );

  const rotateTransforms = Array.from({ length: 7 }, (_, i) =>
    useTransform(scrollYProgress, (latest) => {
      const layout = layoutRef.current;
      const clamped = Math.max(0, Math.min(layout.lp, latest));
      const p1 = layout.lp * 0.33;

      const slot = layout.slots[i];
      const cascadeItem = layout.cascade[i];

      return interpolate(clamped, [0, p1, layout.lp], [slot.rotate, 0, cascadeItem.rotate]);
    })
  );

  const scaleTransforms = Array.from({ length: 7 }, (_, i) =>
    useTransform(scrollYProgress, (latest) => {
      const layout = layoutRef.current;
      const clamped = Math.max(0, Math.min(layout.lp, latest));
      const p1 = layout.lp * 0.33;

      const slot = layout.slots[i];

      return interpolate(clamped, [0, p1, layout.lp], [slot.scale, 1, 1]);
    })
  );

  // Locked is true when the intro is complete and the scroll progress has reached lockProgress
  const isLocked = introDone && (currentProgress >= lockParams.lockProgress);

  const wrapperStyle = isLocked
    ? {
        position: "absolute" as const,
        top: lockParams.lockProgress * lockParams.scrollableHeight,
        left: 0,
        width: "100%",
        height: vp.h,
        zIndex: 5,
        pointerEvents: "none" as const,
      }
    : {
        position: "fixed" as const,
        inset: 0,
        zIndex: 5,
        pointerEvents: "none" as const,
      };

  return (
    <div style={wrapperStyle}>
      {Array.from({ length: 7 }).map((_, i) => {
        // z-index cascades down in Section 2 (7 down to 1). Hovered card jumps to 30.
        const zIndexVal = hoveredCardIndex === i ? 30 : introDone ? cascadeTargets[i].z : slots[i].z;

        return (
          <motion.div
            key={`card-${i}`}
            onMouseEnter={() => setHoveredCardIndex(i)}
            onMouseLeave={() => setHoveredCardIndex(null)}
            whileHover={{ scale: 1.05 }}
            className="absolute top-0 left-0 w-[220px] h-[220px] rounded-[18px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.20)] cursor-pointer pointer-events-auto select-none"
            style={
              introDone
                ? {
                    x: xTransforms[i],
                    y: yTransforms[i],
                    rotate: rotateTransforms[i],
                    scale: scaleTransforms[i],
                    translateX: "-50%",
                    translateY: "-50%",
                    zIndex: zIndexVal,
                    opacity: 1,
                  }
                : i === 0
                ? {
                    // Card 1 starts at center
                    translateX: "-50%",
                    translateY: "-50%",
                    zIndex: zIndexVal,
                  }
                : {
                    // Cards 2-7 start at their fan slot positions
                    x: vp.w / 2 + slots[i].x,
                    y: 522 + slots[i].y,
                    rotate: slots[i].rotate,
                    scale: slots[i].scale,
                    translateX: "-50%",
                    translateY: "-50%",
                    zIndex: zIndexVal,
                  }
            }
            // Animate prop for the intro sequence
            animate={
              introDone
                ? undefined
                : i === 0
                ? {
                    x: [vp.w / 2, vp.w / 2, vp.w / 2 + slots[6].x, vp.w / 2 + slots[0].x],
                    y: [vp.h / 2 + 180, 522, 522 + slots[6].y, 522 + slots[0].y],
                    rotate: [0, 0, slots[6].rotate, slots[0].rotate],
                    scale: [0.3, 1, slots[6].scale, slots[0].scale],
                    opacity: [0, 1, 1, 1],
                  }
                : {
                    opacity: 1,
                  }
            }
            initial={
              introDone
                ? undefined
                : i === 0
                ? {
                    x: vp.w / 2,
                    y: vp.h / 2 + 180,
                    rotate: 0,
                    scale: 0.3,
                    opacity: 0,
                  }
                : {
                    opacity: 0,
                  }
            }
            transition={
              introDone
                ? undefined
                : i === 0
                ? {
                    delay: 0.8, // introDelay
                    duration: 2.92, // totalDuration
                    times: [0, 0.72 / 2.92, (0.72 + 0.6) / 2.92, 1],
                    ease: [
                      [0.22, 1, 0.36, 1],
                      [0.22, 1, 0.36, 1],
                      [0.22, 1, 0.36, 1],
                    ],
                  }
                : revealedStates[i]
                ? {
                    duration: 0.25,
                    ease: [0.34, 1.56, 0.64, 1],
                  }
                : {
                    delay: revealDelays[i],
                    duration: i <= 3 ? 0.06 : 0.18,
                    ease: "easeOut",
                  }
            }
            onAnimationComplete={() => {
              if (i === 0) {
                setIntroDone(true);
              } else {
                if (!revealedStates[i]) {
                  setRevealedStates((prev) => {
                    const next = [...prev];
                    next[i] = true;
                    return next;
                  });
                }
              }
            }}
          >
            <img
              src={products[i].image}
              alt={products[i].title}
              className="w-full h-full object-cover pointer-events-none"
              draggable={false}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-8 pointer-events-none">
              <p className="text-white text-[8px] sm:text-[11px] font-semibold leading-tight">{products[i].title}</p>
              <p className="text-white/90 text-[8px] sm:text-[12px] font-bold mt-0.5">{products[i].price}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
