"use client";
import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Dark silhouette-style hero background using pure CSS/SVG
function HeroBg() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* Dark gradient bg */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      {/* Ambient glow — fire orange */}
      <div
        className="absolute bottom-0 left-1/4 w-[900px] h-[600px] rounded-full opacity-10"
        style={{
          background: "radial-gradient(ellipse at center, #ff5633 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      {/* Grid overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.04]">
        <defs>
          <pattern id="hero-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>
      {/* Gradient fade to surface color at top */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent" />
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // GSAP-style scroll shrink — section scales and fades out
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  // Mouse-based 3D tilt for hero content
  const contentRef = useRef(null);
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 10;
      const y = (e.clientY / window.innerHeight - 0.5) * -6;
      el.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
    };
    const onLeave = () => { el.style.transform = "rotateY(0deg) rotateX(0deg)"; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <motion.section
      id="hero"
      ref={sectionRef}
      style={{ scale, opacity }}
      className="relative h-screen flex items-end overflow-hidden px-8 pb-20 origin-center"
    >
      <HeroBg />

      {/* Cinematic Central Portrait Background */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none"
        initial={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
        animate={{ opacity: 0.3, filter: "blur(0px)", scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div className="relative w-full max-w-[800px] h-full">
          {/* Top/Bottom gradient fades to blend the image seamlessly */}
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#131313] to-transparent z-10" />
          <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[#131313] via-[#131313]/50 to-transparent z-10" />
          <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-[#131313] to-transparent z-10" />
          <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-[#131313] to-transparent z-10" />
          
          <img 
            src="/profile.jpg" 
            alt="Hero Background" 
            className="w-full h-full object-cover object-top grayscale mix-blend-screen opacity-60"
            style={{ filter: "contrast(1.2) brightness(0.8)" }}
          />
        </div>
      </motion.div>

      {/* Hero content */}
      <div
        ref={contentRef}
        className="relative z-10 w-full"
        style={{ transition: "transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)" }}
      >
        <div className="flex flex-col">
          {/* Eyebrow */}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-label text-[#ff5633] uppercase tracking-[0.4em] text-sm mb-4"
          >
            <span className="opposite-reveal">
              <span className="text-original">ENGINEERING SCALABLE SYSTEMS</span>
              <span className="text-opposite">CRAFT THAT SHIPS TO PRODUCTION</span>
            </span>
          </motion.span>

          {/* Giant italic serif headline */}
          <h1 className="font-headline font-bold italic tracking-tighter leading-[0.8] overflow-hidden">
            <div className="overflow-hidden">
              <motion.span
                className="block text-[clamp(4.5rem,12vw,14rem)] text-[#e5e2e1]"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                VIVEK{" "}
                <span style={{ color: "#ff5633" }}>KUMAR</span>
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span
                className="block text-[clamp(4.5rem,12vw,14rem)] text-[#e5e2e1] ml-[8vw]"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                SULANIYA
              </motion.span>
            </div>
          </h1>
        </div>
      </div>

      {/* Floating badge — bottom right */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-12 right-12 flex items-center gap-6 group"
      >
        <div className="text-right">
          <p className="font-label text-xs uppercase tracking-widest text-white/40">Core Principle</p>
          <p className="font-headline italic text-2xl text-[#e5e2e1]">Performance-Driven</p>
        </div>
        <div className="w-16 h-16 border border-[#ff5633] flex items-center justify-center group-hover:bg-[#ff5633] transition-all duration-500">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#ff5633] group-hover:text-[#570b00] transition-colors">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ scaleY: [1, 0.3, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-[#ff5633] to-transparent origin-top"
        />
        <span className="font-label text-[9px] uppercase tracking-widest text-white/20">Scroll</span>
      </motion.div>
    </motion.section>
  );
}
