import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from "framer-motion";

const MARQUEE_ITEMS = [
  "ZUDIO STUDIO",
  "AW EDITION",
  "FREE SHIPPING OVER ₹999",
  "MINIMALIST ESSENTIALS",
  "14-DAY EASY RETURNS",
  "NEW DROPS WEEKLY",
];

const EditorialMarquee = () => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });
  const skewX = useTransform(smoothVelocity, [-1200, 1200], [-6, 6]);
  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * -3.2 * (delta / 1000);
    const v = velocityFactor.get();
    if (v < 0) directionFactor.current = -1;
    else if (v > 0) directionFactor.current = 1;

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(v), 3);

    let next = baseX.get() + moveBy;
    if (next <= -50) next = 0;
    if (next > 0) next = -50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="w-full overflow-hidden bg-black text-white border-y border-neutral-800 py-3 select-none">
      <motion.div
        style={{ x, skewX }}
        className="flex whitespace-nowrap will-change-transform"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center flex-shrink-0">
            {MARQUEE_ITEMS.map((text, idx) => (
              <span
                key={`${dup}-${idx}`}
                className="inline-flex items-center text-[11px] sm:text-xs uppercase tracking-[0.28em] font-medium mx-6 text-neutral-100"
              >
                {text}
                <span className="ml-12 w-1.5 h-1.5 bg-white/60 inline-block" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default EditorialMarquee;
