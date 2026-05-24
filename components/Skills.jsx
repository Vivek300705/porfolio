"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/lib/data";
import Image from "next/image";

const categoryDescriptions = {
  Frontend: "Crafting interactive and responsive user interfaces with modern web technologies.",
  Backend: "Building scalable, robust, and secure server-side logic and APIs.",
  Languages: "The core programming languages used to solve complex problems.",
  Databases: "Designing efficient schemas and managing data persistence.",
  DevOps: "Deploying, monitoring, and maintaining applications in production.",
};

function SkillCard({ category, items, index, colSpan }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, rotate: index % 2 === 0 ? -1 : 1 }}
      animate={inView ? { opacity: 1, y: 0, rotate: index % 2 === 0 ? 1 : -1 } : {}}
      transition={{ type: "spring", bounce: 0.4, delay: index * 0.1 }}
      className={`${colSpan} sticker p-8 flex flex-col hover:scale-105 transition-transform duration-300 relative`}
    >
      {/* Random tape piece */}
      {index % 3 === 0 && <div className="tape !w-16 !top-[-10px] !right-10 !left-auto !rotate-6" />}

      {/* Card Content */}
      <div className="mb-6">
        <h3 className="font-headline text-3xl md:text-4xl font-bold mb-2">
          {category}
        </h3>
        <p className="font-body text-sm leading-relaxed opacity-80">
          {categoryDescriptions[category]}
        </p>
      </div>

      {/* Skills Tags */}
      <div className="flex flex-wrap gap-2 mt-auto">
        {items.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 text-sm font-body font-bold border-2 border-dashed border-[#2c3328] dark:border-[#f8f8f2] rounded-md shadow-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  const categories = Object.keys(skills);

  return (
    <section id="skills" className="py-24 px-6 md:px-12 relative">
      
      {/* Decorative background elements */}
      <div className="absolute top-20 right-10 opacity-20 pointer-events-none">
        <Image src="/scissors.png" alt="Scissors" width={150} height={150} className="-rotate-12 dark:invert dark:opacity-50" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 relative inline-block"
        >
          <div className="absolute -inset-4 bg-white/50 dark:bg-black/20 transform -rotate-1 -z-10" />
          <h2 className="font-headline text-5xl md:text-7xl uppercase font-bold relative z-10">
            Technical <span className="text-[#ff5633] dark:text-[#ff79c6]">Arsenal</span>
          </h2>
          <p className="font-body text-xl font-bold mt-4 uppercase tracking-widest">
            What I use to build
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category, i) => {
            let colSpan = "md:col-span-1";
            if (category === "Frontend" || category === "Backend") {
              colSpan = "md:col-span-2";
            }
            return (
              <SkillCard 
                key={category} 
                category={category} 
                items={skills[category]} 
                index={i} 
                colSpan={colSpan} 
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
