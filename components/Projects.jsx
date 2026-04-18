"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Dark SVG mockups for each project
function ProjectMockup({ id }) {
  if (id === "lms") return (
    <svg className="w-full h-full" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="450" fill="#0a0a0a" />
      <rect x="0" y="0" width="800" height="48" fill="#111" />
      {[60,80,100].map((x,i) => <rect key={i} x={x} y="18" width="12" height="12" rx="6" fill={["#ff5633","#ffb781","#444"][i]} />)}
      <rect x="0" y="48" width="200" height="402" fill="#0d0d0d" />
      {[80,115,150,185,220,255].map((y,i) => <rect key={i} x="20" y={y} width={[140,100,120,90,130,85][i]} height="10" rx="0" fill={i===0?"#ff5633":"#1a1a1a"} />)}
      <rect x="200" y="48" width="600" height="402" fill="#0e0e0e" />
      {[[220,70,340,12],[220,90,200,8],[220,108,280,8]].map(([x,y,w,h],i) => <rect key={i} x={x} y={y} width={w} height={h} fill={["#ff5633","#1e1e1e","#1a1a1a"][i]} />)}
      {[130,165,200,235,270,305,340].map((y,i) => (
        <g key={i}>
          <rect x="220" y={y} width="560" height="24" fill="#111" />
          <rect x="230" y={y+7} width={[80,60,100,70,90,65,75][i]} height="10" fill="#1e1e1e" />
          <rect x="650" y={y+6} width="60" height="12" fill={i===2?"#ff5633":"#1a1a1a"} />
        </g>
      ))}
      <radialGradient id="glow-lms" cx="50%" cy="100%" r="60%">
        <stop offset="0%" stopColor="#ff5633" stopOpacity="0.06" />
        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
      </radialGradient>
      <rect width="800" height="450" fill="url(#glow-lms)" />
    </svg>
  );

  if (id === "codearena") return (
    <svg className="w-full h-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill="#080808" />
      {[0,1,2,3,4,5,6,7,8].map(y => [0,1,2,3,4,5].map(x => (
        <rect key={`${x}-${y}`} x={x*66} y={y*56} width="60" height="50" fill={Math.random() > 0.85 ? "#1a1a1a" : "#0d0d0d"} />
      )))}
      <rect x="80" y="120" width="240" height="140" fill="#111" />
      <rect x="80" y="120" width="240" height="20" fill="#181818" />
      {[150,168,186,204,222].map((y,i) => (
        <rect key={i} x="96" y={y} width={[160,100,130,80,110][i]} height="6" fill={["#ff5633","#1e1e1e","#1e1e1e","#ff8a0d","#1e1e1e"][i]} />
      ))}
      <radialGradient id="glow-ca" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ff5633" stopOpacity="0.08" />
        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
      </radialGradient>
      <rect width="400" height="500" fill="url(#glow-ca)" />
    </svg>
  );

  return (
    <svg className="w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="200" fill="#0a0a0a" />
      {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => (
        <rect key={i} x={i*66} y="30" width="60" height="140" fill="#0d0d0d" />
      ))}
      {[40,70,55,90,65,80,45,100,75,50,85,60].map((h,i) => (
        <rect key={i} x={8+i*66} y={170-h} width="44" height={h} fill={i===4?"#ff5633":"#151515"} />
      ))}
    </svg>
  );
}

// Clip-path curtain reveal using Framer Motion
function RevealCard({ children, className, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={inView ? { clipPath: "inset(0 0 0% 0)" } : {}}
      transition={{ duration: 1.2, delay, ease: [0.77, 0, 0.175, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Chip
function Chip({ label }) {
  return (
    <span className="text-[10px] font-label border border-white/15 px-2 py-1 uppercase text-white/40">
      {label}
    </span>
  );
}

export default function Projects() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-10%" });

  return (
    <section id="work" className="px-8 py-32 bg-[#131313]">
      <div className="max-w-[1400px] mx-auto">

        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-between items-end mb-20"
        >
          <h2 className="font-headline font-bold tracking-tighter text-[clamp(3.5rem,8vw,8rem)] leading-[0.85]">
            SELECTED{" "}
            <br />
            <span className="italic" style={{ color: "#ff5633" }}>
              <span className="opposite-reveal">
                <span className="text-original">WORKS.</span>
                <span className="text-opposite" style={{ color: "#ffb781" }}>SHIPPED.</span>
              </span>
            </span>
          </h2>
          <p className="hidden md:block w-1/3 text-white/40 text-sm font-label leading-relaxed text-right">
            Curating digital experiences through the lens of architectural permanence. Each project is a study in speed, resilience, and visual impact.
          </p>
        </motion.div>

        {/* ─── 12-col Bento grid (matching HTML layout) ─── */}
        <div className="grid grid-cols-12 gap-6">

          {/* Project 1: LMS — col-span 8, tall */}
          <RevealCard
            className="col-span-12 md:col-span-8 group relative overflow-hidden bg-[#1c1b1b]"
            delay={0}
          >
            <div className="relative aspect-video overflow-hidden bg-[#0e0e0e]">
              <div className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-700 brightness-50 group-hover:brightness-75">
                <ProjectMockup id="lms" />
              </div>
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-transparent to-transparent opacity-90" />
            </div>
            <div className="absolute inset-0 p-10 flex flex-col justify-end">
              <div className="flex justify-between items-end">
                <div>
                  <span className="font-label text-xs text-[#ff5633] tracking-widest uppercase mb-2 block">
                    EDTECH ARCHITECTURE
                  </span>
                  <h3 className="font-headline text-5xl md:text-6xl font-bold text-[#e5e2e1] mb-2">
                    LMS CORE
                  </h3>
                  <p className="text-sm font-label text-white/60 leading-relaxed max-w-sm mb-4">
                    Full-stack Learning Management System with Clerk authentication, role-based access for educators and students, Cloudinary media, Quill rich-text editor, and secure Stripe payment processing.
                  </p>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 flex gap-3">
                  <a href="https://frontend-olive-nu-12.vercel.app" target="_blank" rel="noopener noreferrer"
                    className="bg-[#ff5633] text-[#570b00] px-6 py-2.5 font-label font-bold uppercase text-xs hover:brightness-110 transition-all flex items-center gap-2">
                    LIVE <ArrowUpRight size={12} />
                  </a>
                  <a href="https://github.com/Vivek300705/learning-management-system" target="_blank" rel="noopener noreferrer"
                    className="border border-white/20 text-white px-6 py-2.5 font-label font-bold uppercase text-xs hover:border-[#ff5633] hover:text-[#ff5633] transition-all flex items-center gap-2">
                    CODE <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            </div>
          </RevealCard>

          {/* Project 2: Code Arena — col-span 4 */}
          <RevealCard
            className="col-span-12 md:col-span-4 group relative overflow-hidden bg-[#1c1b1b] min-h-[380px]"
            delay={0.15}
          >
            {/* Background */}
            <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity duration-700">
              <ProjectMockup id="codearena" />
            </div>
            <div className="absolute inset-0 p-10 flex flex-col justify-between relative z-10">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ff5633" strokeWidth="1.5">
                <polyline points="4 17 10 11 4 5" />
                <line x1="12" y1="19" x2="20" y2="19" />
              </svg>
              <div>
                <h3 className="font-headline text-4xl font-bold mb-4 text-[#e5e2e1]">CODE ARENA</h3>
                <p className="text-sm font-label text-white/40 leading-relaxed mb-6">
                  Production-grade competitive coding platform — 1,000+ algorithm problems, real-time 1v1 duels with live scoring and ELO ratings, Redis-powered global leaderboard cached every 60s, and a multi-language code judge (C++, Python, Java, Go, Rust) running in isolated Docker sandboxes. Features AI-generated problems via Gemini and Socket.io execution.
                </p>
                <hr className="border-white/10 mb-6" />
                <div className="flex flex-wrap gap-2">
                  {["REACT", "NODE.JS", "REDIS", "DOCKER"].map(t => <Chip key={t} label={t} />)}
                </div>
                <div className="flex gap-3 mt-5">
                  <a href="https://codearena.sbs" target="_blank" rel="noopener noreferrer"
                    className="text-[10px] font-label uppercase tracking-widest text-[#ff5633] flex items-center gap-1 hover:opacity-70 transition-opacity">
                    LIVE SITE <ArrowUpRight size={10} />
                  </a>
                  <a href="https://github.com/Vivek300705/CodeArena" target="_blank" rel="noopener noreferrer"
                    className="text-[10px] font-label uppercase tracking-widest text-white/30 flex items-center gap-1 hover:text-white transition-colors">
                    GITHUB <ArrowUpRight size={10} />
                  </a>
                </div>
              </div>
            </div>
          </RevealCard>

          {/* Project 3: Full-width typography showcase */}
          <RevealCard
            className="col-span-12 group relative overflow-hidden bg-[#1c1b1b] h-96"
            delay={0.3}
          >
            {/* Giant bg text */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none select-none overflow-hidden">
              <span className="font-headline font-black italic text-[22vw] leading-none tracking-tighter text-[#e5e2e1]">
                <span className="opposite-reveal">
                  <span className="text-original">TRACKIFY</span>
                  <span className="text-opposite">ANALYTICS</span>
                </span>
              </span>
            </div>
            {/* Content */}
            <div className="relative z-10 p-12 flex items-center h-full">
              <div className="grid grid-cols-1 md:grid-cols-2 w-full items-center gap-12">
                <div>
                  <h3 className="font-headline text-5xl font-bold text-[#e5e2e1] mb-2">TRACKIFY</h3>
                  <p className="font-label text-[#ff5633] uppercase tracking-widest text-xs mb-8">
                    Expense Tracking & Real-Time Analytics
                  </p>
                  <p className="text-lg max-w-md text-white/40 font-light italic font-headline leading-relaxed">
                    "Category-based expense tracking with real-time Chart.js dashboards and monthly breakdown."
                  </p>
                  <div className="flex flex-wrap gap-2 mt-8">
                    {["REACT", "NODE.JS", "MONGODB", "CHART.JS"].map(t => <Chip key={t} label={t} />)}
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="relative w-64 h-64 border border-[#ff5633]/20 group-hover:border-[#ff5633] transition-colors duration-500 p-4 flex items-center justify-center">
                    <div className="absolute inset-0 bg-[#ff5633]/5" />
                    <ProjectMockup id="trackify" />
                    <a href="https://github.com/Vivek300705/Trackify" target="_blank" rel="noopener noreferrer"
                      className="absolute bottom-4 right-4 bg-[#ff5633] text-[#570b00] px-4 py-2 font-label font-bold uppercase text-[10px] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                      CODE <ArrowUpRight size={10} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </RevealCard>

        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center mt-16"
        >
          <a
            href="https://github.com/Vivek300705"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-4 border border-white/10 px-12 py-5 hover:border-[#ff5633]/40 transition-all duration-400"
          >
            <span className="font-headline italic font-bold text-2xl text-[#e5e2e1] group-hover:text-[#ff5633] transition-colors">
              View All Projects
            </span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowUpRight size={20} className="text-white/30 group-hover:text-[#ff5633] transition-colors" />
            </motion.span>
            <span className="absolute bottom-full left-0 font-label text-[9px] uppercase tracking-[0.4em] text-white/20 mb-2">
              @Vivek300705 · 17 Public Repos
            </span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
