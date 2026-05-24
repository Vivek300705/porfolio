"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personal, stats } from "@/lib/data";
import Image from "next/image";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="about" className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto" ref={ref}>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Text & Stats */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20, rotate: -2 }}
              animate={inView ? { opacity: 1, x: 0, rotate: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="font-headline text-4xl md:text-6xl text-[#2c3328] dark:text-[#f8f8f2] mb-8 uppercase font-bold"
            >
              A little about me.
            </motion.h2>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-6 font-body text-xl leading-relaxed"
            >
              <p>
                I'm a Full Stack Developer focused on building highly scalable backends and blazing fast UIs. 
              </p>
              <p>
                I specialize in Node.js, React, and high-performance databases, engineering solutions that handle massive loads without breaking a sweat.
              </p>
            </motion.div>

            {/* Stats (Stickers) */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12">
              {stats.map((stat, i) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8, rotate: Math.random() * 10 - 5 }}
                  animate={inView ? { opacity: 1, scale: 1, rotate: Math.random() * 10 - 5 } : {}}
                  transition={{ delay: 0.4 + (i * 0.1), type: "spring" }}
                  className="sticker p-4 text-center border-hand-dashed hover:scale-110 transition-transform"
                >
                  <div className="font-headline text-4xl font-bold text-[#fbd341] dark:text-[#4b6f2e]" style={{ WebkitTextStroke: "1px #2c3328" }}>
                    {stat.value}
                  </div>
                  <div className="font-body text-sm font-bold uppercase mt-2">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Taped Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
            animate={inView ? { opacity: 1, scale: 1, rotate: -2 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="polaroid mx-auto max-w-sm rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="tape" />
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#e5e7eb] dark:border-[#44475a]">
                <Image 
                  src="/profile.jpg" 
                  alt="Vivek" 
                  fill 
                  className="object-cover filter sepia-[0.2] contrast-125"
                />
              </div>
              <div className="font-headline text-2xl text-center mt-6 text-[#2c3328] dark:text-[#f8f8f2]">
                {personal.name}
              </div>
              <div className="font-body text-center text-sm text-gray-500 dark:text-gray-400 mt-2">
                {personal.location}
              </div>
            </div>

            {/* Decorative drawn elements */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 opacity-20 dark:opacity-40 pointer-events-none">
               <svg viewBox="0 0 100 100" className="w-full h-full stroke-current text-[#2c3328] dark:text-[#e5e2e1]" fill="none" strokeWidth="2">
                 <path d="M10,50 Q50,10 90,50 T10,50" />
                 <path d="M30,30 L70,70" />
                 <path d="M30,70 L70,30" />
               </svg>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
