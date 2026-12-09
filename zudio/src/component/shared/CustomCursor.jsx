import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 500, damping: 38 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 38 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target?.closest?.("[data-cursor]");
      setLabel(target ? target.getAttribute("data-cursor") || "" : "");
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className="fixed top-0 left-0 z-[9999] pointer-events-none hidden lg:flex items-center justify-center"
    >
      {label ? (
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="px-3 py-1 bg-black text-white text-[10px] uppercase tracking-[0.2em] font-semibold border border-white/25 shadow-lg"
        >
          {label}
        </motion.div>
      ) : (
        <div className="w-3 h-3 border border-black/60 bg-white/30 backdrop-blur-[1px]" />
      )}
    </motion.div>
  );
};

export default CustomCursor;
