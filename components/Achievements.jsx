"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { achievements } from "@/lib/data";
import Image from "next/image";

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="scores" className="px-6 md:px-12 py-24 relative overflow-hidden">
      
      {/* Decorative Stickers */}
      <div className="absolute -left-10 top-40 opacity-30 pointer-events-none -rotate-12 dark:invert">
         <Image src="/stickers.png" alt="Stickers" width={200} height={200} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b-4 border-dashed border-[#2c3328] dark:border-[#e5e2e1]">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="font-body font-bold text-xl uppercase tracking-[0.2em] mb-2 inline-block bg-[#fbd341] dark:bg-[#4b6f2e] text-[#2c3328] dark:text-[#f8f8f2] px-2 py-1 transform -rotate-1"
            >
              Competitive Programming
            </motion.div>
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="font-headline font-bold text-[clamp(3rem,8vw,7rem)] leading-none tracking-tighter mt-2"
            >
              HIGH SCORES
            </motion.h2>
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="font-headline text-3xl mt-4 md:mt-0 opacity-50"
          >
            // 04
          </motion.span>
        </div>

        {/* Achievement rows */}
        <div className="flex flex-col gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30, rotate: i % 2 === 0 ? -1 : 1 }}
              animate={inView ? { opacity: 1, x: 0, rotate: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="sticker p-6 md:p-8 flex items-center gap-6 md:gap-12 hover:-translate-y-2 transition-transform duration-300 relative"
            >
              {/* Index number behind text */}
              <span
                className="absolute left-4 top-1/2 -translate-y-1/2 font-headline font-black text-6xl md:text-8xl leading-none opacity-10 pointer-events-none"
              >
                {item.id}
              </span>

              {/* Content */}
              <div className="flex-1 z-10 pl-4 md:pl-12">
                <div className="font-headline font-bold text-2xl md:text-4xl mb-2">
                  {item.title}
                </div>
                <div className="font-body text-lg uppercase tracking-[0.1em] opacity-80">
                  {item.subtitle}
                </div>
              </div>

              {/* Badge */}
              <div className="hidden md:block flex-shrink-0 z-10">
                <span className="sticker-yellow px-4 py-2 font-bold uppercase transform rotate-3 inline-block">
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
