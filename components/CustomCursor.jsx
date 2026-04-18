"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const cursorXSpring = useSpring(rawX, { stiffness: 500, damping: 40, mass: 0.2 });
  const cursorYSpring = useSpring(rawY, { stiffness: 500, damping: 40, mass: 0.2 });
  
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const move = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("hover-trigger")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [rawX, rawY]);

  // Hide on mobile devices
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[99999] w-2 h-2 rounded-full bg-[#ff5633]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
          boxShadow: "0 0 10px 2px rgba(255, 86, 51, 0.4)"
        }}
      />
      
      {/* Outer Expandable Ring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[99998] rounded-full border border-[#ffb781]/40"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovering ? 60 : 30,
          height: isHovering ? 60 : 30,
          backgroundColor: isHovering ? "rgba(255, 86, 51, 0.05)" : "transparent",
          borderColor: isHovering ? "rgba(255, 86, 51, 0.8)" : "rgba(255, 183, 129, 0.4)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
    </>
  );
}
