"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";

export default function Hero() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Default to light image if not mounted yet to avoid hydration mismatch
  const bgImage = mounted && resolvedTheme === "dark" 
    ? "/hero_bats.png" 
    : "/hero_landscape.png";

  return (
    <section id="hero" className="relative min-h-[95vh] w-full overflow-hidden flex items-center justify-center">
      
      {/* Watercolor Landscape Background */}
      <div className="absolute inset-0 z-0 opacity-80 mix-blend-multiply dark:mix-blend-normal">
        <Image
          src={bgImage}
          alt="Watercolor landscape"
          fill
          priority
          className="object-cover object-center transition-opacity duration-1000"
        />
        {/* Gradient overlay to fade into the paper background at the bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--color-paper-bg,#f5f2e6)] dark:to-[var(--color-paper-bg,#1a1d24)]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: -20, rotate: -5 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 inline-block sticker px-6 py-2 border-hand"
        >
          <span className="font-headline text-xl text-[#4b6f2e] dark:text-[#8be9fd]">
            Hello, World! 👋
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="font-headline font-bold text-[clamp(4rem,15vw,12rem)] leading-[0.85] tracking-tighter text-[#2c3328] dark:text-[#f8f8f2]"
          style={{ WebkitTextStroke: "2px white" }}
        >
          PORTFOLIO
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, rotate: 2 }}
          animate={{ opacity: 1, rotate: -1 }}
          transition={{ delay: 0.6 }}
          className="font-label text-xl md:text-3xl font-bold bg-[#fbd341] dark:bg-[#4b6f2e] text-[#2c3328] dark:text-[#f8f8f2] px-4 py-2 mt-4 inline-block border-2 border-[#2c3328] dark:border-[#f8f8f2] shadow-[4px_4px_0px_rgba(44,51,40,1)] dark:shadow-[4px_4px_0px_rgba(248,248,242,1)]"
        >
          VIVEK KUMAR SULANIYA
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="font-headline text-2xl md:text-3xl mt-8 max-w-xl mx-auto"
        >
          Crafting digital experiences piece by piece.
        </motion.p>

      </div>

    </section>
  );
}
