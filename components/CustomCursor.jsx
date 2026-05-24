"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const rawX = useMotionValue(-500);
  const rawY = useMotionValue(-500);

  const dotX = useSpring(rawX, { stiffness: 800, damping: 45 });
  const dotY = useSpring(rawY, { stiffness: 800, damping: 45 });
  const ringX = useSpring(rawX, { stiffness: 180, damping: 25 });
  const ringY = useSpring(rawY, { stiffness: 180, damping: 25 });

  useEffect(() => {
    setMounted(true);
    const onMove = (e) => { rawX.set(e.clientX); rawY.set(e.clientY); };
    const onOver = (e) => {
      const t = e.target;
      setIsHovering(t.tagName === "A" || t.tagName === "BUTTON" || !!t.closest("a") || !!t.closest("button"));
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [rawX, rawY]);

  if (!mounted) return null;

  return (
    <>
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 999999,
          pointerEvents: "none",
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: "#ff5633",
          boxShadow: "0 0 0 2px rgba(255,86,51,0.3), 0 0 20px 6px rgba(255,86,51,0.5), 0 0 40px 10px rgba(255,86,51,0.2)",
        }}
      />
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 999998,
          pointerEvents: "none",
          borderRadius: "50%",
        }}
        animate={{
          width: isHovering ? 64 : 40,
          height: isHovering ? 64 : 40,
          border: isHovering ? "1.5px solid rgba(255,86,51,1)" : "1.5px solid rgba(255,183,129,0.6)",
          backgroundColor: isHovering ? "rgba(255,86,51,0.07)" : "rgba(0,0,0,0)",
        }}
        transition={{ type: "spring", stiffness: 250, damping: 20 }}
      />
    </>
  );
}
