"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects } from "@/lib/data";
import Image from "next/image";

const ProjectCard = ({ project, i }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);
  const rotate = (i % 2 === 0) ? -2 : 2;

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity }}
      className="polaroid p-6 md:p-8 hover:z-10 transition-all duration-500"
      initial={{ rotate: rotate }}
      whileHover={{ scale: 1.05, rotate: 0 }}
    >
      <div className="tape" />
      <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
        <div className="flex-1">
          <span className="sticker-yellow inline-block px-3 py-1 text-sm font-bold mb-4 transform -rotate-2">
            {project.year}
          </span>
          <h3 className="font-headline text-4xl md:text-5xl font-bold mb-4">
            {project.title}
          </h3>
          <p className="font-body text-lg leading-relaxed mb-6 opacity-90">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((t) => (
              <span key={t} className="font-body font-bold text-xs px-3 py-1 border-2 border-[#2c3328] dark:border-[#f8f8f2] rounded-full shadow-[2px_2px_0px_rgba(44,51,40,1)] dark:shadow-[2px_2px_0px_rgba(248,248,242,1)]">
                {t}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col gap-4 w-full md:w-auto mt-4 md:mt-0">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="sticker-green px-8 py-3 text-center font-headline text-xl transform hover:rotate-3 transition-transform">
              Source Code
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="sticker px-8 py-3 text-center border-hand font-headline text-xl transform hover:-rotate-3 transition-transform">
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20 text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-16 bg-[#fbd341] opacity-40 -rotate-3 z-0" />
          <h2 className="font-headline text-5xl md:text-7xl font-bold uppercase relative z-10">
            My Portfolio
          </h2>
          <p className="font-body text-xl font-bold mt-4 uppercase tracking-widest">
            Selected Works
          </p>
        </div>
        
        <div className="space-y-24 md:space-y-32">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
