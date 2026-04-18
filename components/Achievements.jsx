"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { achievements } from "@/lib/data";

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="scores" className="px-8 py-32 bg-[#1c1b1b]">
      <div className="max-w-[1400px] mx-auto" ref={ref}>
        {/* Header */}
        <div className="flex items-end justify-between mb-20 pb-8 border-b border-white/5">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="block font-label text-[9px] uppercase tracking-[0.5em] text-white/25 mb-3"
            >
              Competitive Programming
            </motion.span>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%", opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="font-headline font-bold italic text-[clamp(3rem,8vw,8rem)] leading-none tracking-tighter text-[#e5e2e1]"
              >
                HIGH{" "}
                <span style={{ color: "#ff5633" }}>_SCORES</span>
              </motion.h2>
            </div>
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="font-label text-[9px] uppercase tracking-widest text-white/15 pb-2"
          >
            [04]
          </motion.span>
        </div>

        {/* Achievement rows */}
        <div className="flex flex-col divide-y divide-white/5">
          {achievements.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex items-center gap-8 md:gap-16 py-8 hover:bg-[#201f1f] transition-colors duration-300 px-4 -mx-4"
            >
              {/* Accent line */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#ff5633] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />

              {/* Index */}
              <span
                className="font-headline font-black text-5xl md:text-7xl leading-none transition-all duration-300 flex-shrink-0 w-20 md:w-28"
                style={{
                  WebkitTextStroke: "1px rgba(229,226,225,0.15)",
                  color: "transparent",
                }}
              >
                {item.id}
              </span>

              {/* Content */}
              <div className="flex-1">
                <div className="font-headline font-bold italic text-xl md:text-3xl text-[#e5e2e1] tracking-tight">
                  {item.title}
                </div>
                <div className="font-label text-[10px] uppercase tracking-[0.3em] text-white/30 mt-1">
                  {item.subtitle}
                </div>
              </div>

              {/* Badge */}
              <div className="hidden md:block flex-shrink-0">
                <span className="font-label text-[10px] uppercase tracking-widest text-white/25 border border-white/8 px-4 py-2">
                  {item.badge}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
