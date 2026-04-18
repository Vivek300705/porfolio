"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const techItems = [
  {
    name: "REACT / NEXT.JS",
    level: "95%",
    description: "App Router, SSR, SSG, Zustand, React Query",
    color: "#61dafb",
    mockup: (
      <svg viewBox="0 0 280 180" width="280" height="180">
        <rect width="280" height="180" fill="#0a0a0a" />
        <rect x="10" y="10" width="260" height="30" fill="#111" />
        {["COMPONENTS","HOOKS","CONTEXT","ROUTING","STATE"].map((t,i) => (
          <rect key={t} x={20+i*52} y={8} width="45" height="6" fill={i===0?"#ff5633":"#1a1a1a"} />
        ))}
        {[50,70,90,110,130,150].map((y,i) => (
          <rect key={i} x="16" y={y} width={[200,140,180,110,160,90][i]} height="6" fill={i===0?"#1e2a1e":i===2?"#2a1a1a":"#161616"} />
        ))}
        <text x="16" y="48" fill="#333" fontSize="10" fontFamily="monospace">import React from &apos;react&apos;;</text>
      </svg>
    ),
  },
  {
    name: "NODE.JS / EXPRESS",
    level: "90%",
    description: "REST APIs, WebSockets, BullMQ, Middleware",
    color: "#68a063",
    mockup: (
      <svg viewBox="0 0 280 180" width="280" height="180">
        <rect width="280" height="180" fill="#080808" />
        <rect x="10" y="10" width="260" height="18" fill="#0f0f0f" />
        <text x="16" y="23" fill="#333" fontSize="10" fontFamily="monospace">$ node server.js</text>
        {[40,58,76,94,112,130,148,166].map((y,i) => (
          <text key={i} x="16" y={y} fill={["#1b2a1b","#2a1a0a","#1a1a2a","#1e1e1e","#1a1a1a","#232323","#1e1e1e","#191919"][i]} fontSize="9" fontFamily="monospace">
            {["app.get('/api', handler)","res.json({ status: 200 })","Redis.set(key, val)","socket.emit('event', data)","Queue.add('job', payload)","console.log('READY')","Server running: 4000","✓ Connected"][i]}
          </text>
        ))}
      </svg>
    ),
  },
  {
    name: "TAILWIND CSS",
    level: "100%",
    description: "Design systems, animations, responsive",
    color: "#38bdf8",
    mockup: (
      <svg viewBox="0 0 280 180" width="280" height="180">
        <rect width="280" height="180" fill="#0a0a0a" />
        {[["bg-surface","#1a1a1a"],["text-primary","#ff5633"],["flex","#1e1e1e"],["grid","#1e1e1e"],["gap-6","#1e1e1e"]].map(([t,c],i) => (
          <rect key={t} x={16 + (i%3)*88} y={20 + Math.floor(i/3)*40} width="82" height="30" fill={c} />
        ))}
        {[0,1,2,3,4].map(i => (
          <text key={i} x={24+(i%3)*88} y={40 + Math.floor(i/3)*40} fill="#333" fontSize="9" fontFamily="monospace">
            {[".bg-surface","text-primary","flex","grid","gap-6"][i]}
          </text>
        ))}
      </svg>
    ),
  },
  {
    name: "THREE.JS / WEBGL",
    level: "70%",
    description: "3D scenes, particle systems, GLSL shaders",
    color: "#ffffff",
    mockup: (
      <svg viewBox="0 0 280 180" width="280" height="180">
        <rect width="280" height="180" fill="#050505" />
        <polygon points="140,30 240,150 40,150" fill="none" stroke="#1a1a1a" strokeWidth="1.5" />
        <polygon points="140,55 215,140 65,140" fill="none" stroke="#222" strokeWidth="1" />
        <polygon points="140,80 190,130 90,130" fill="#0d0d0d" stroke="#1e1e1e" strokeWidth="1" />
        <circle cx="140" cy="30" r="4" fill="#ff5633" opacity="0.7" />
        <circle cx="240" cy="150" r="4" fill="#ff5633" opacity="0.4" />
        <circle cx="40" cy="150" r="4" fill="#ff5633" opacity="0.4" />
        <radialGradient id="glow3d" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff5633" stopOpacity="0.06" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <rect width="280" height="180" fill="url(#glow3d)" />
      </svg>
    ),
  },
  {
    name: "DOCKER / NGINX",
    level: "80%",
    description: "Containerization, reverse proxy, CI/CD",
    color: "#2496ed",
    mockup: (
      <svg viewBox="0 0 280 180" width="280" height="180">
        <rect width="280" height="180" fill="#080808" />
        {[0,1,2].map(row => [0,1,2,3].map(col => (
          <rect key={`${row}-${col}`} x={16+col*66} y={20+row*50} width="58" height="42" fill={row===1&&col===1?"#1a1a1a":"#0f0f0f"} />
        )))}
        {[0,1,2].map(row => [0,1,2,3].map(col => (
          <text key={`t${row}-${col}`} x={22+col*66} y={45+row*50} fill="#222" fontSize="8" fontFamily="monospace">
            {["api","nginx","redis","mongo","worker","auth","queue","db","proxy","lb","cache","cdn"][row*4+col]}
          </text>
        )))}
      </svg>
    ),
  },
];

function TechRow({ item, index, inView }) {
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const onMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.li
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative py-10 border-b border-white/8 flex items-center justify-between overflow-visible"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={onMouseMove}
    >
      {/* Tech name — fades on hover, Framer-style */}
      <h3
        className="font-headline font-black italic uppercase text-[clamp(2rem,7vw,7rem)] text-[#e5e2e1] tracking-tighter leading-none transition-opacity duration-500 z-10 relative pointer-events-none"
        style={{ opacity: hovered ? 0.35 : 1 }}
      >
        {item.name}
      </h3>

      {/* Level */}
      <span
        className="font-label text-sm text-white/30 z-10 relative transition-colors duration-500 pointer-events-none"
        style={{ color: hovered ? item.color : undefined }}
      >
        {item.level}
      </span>

      {/* Hover floating image (21st.dev pattern) */}
      <AnimatePresence>
        {hovered && (
          <>
            {/* Primary mockup — left-center */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.6, opacity: 0, y: 10 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/4 top-1/2 -translate-y-1/2 pointer-events-none z-20 border border-white/5"
              style={{ filter: "grayscale(0)", boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }}
            >
              {item.mockup}
            </motion.div>

            {/* Secondary accent card — right */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0, rotate: -15, y: 40 }}
              animate={{ scale: 1, opacity: 0.6, rotate: -6, y: 0 }}
              exit={{ scale: 0.5, opacity: 0, rotate: -15 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-1/4 top-1/2 -translate-y-1/2 pointer-events-none z-20 w-48 h-28 bg-[#0e0e0e] border border-white/5"
              style={{ filter: "sepia(0.5) brightness(0.5)" }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <span className="font-label text-[9px] uppercase tracking-widest text-white/20">
                  {item.description}
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="skills" className="py-32 bg-[#0e0e0e] overflow-hidden">
      <div className="px-8 max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-16"
        >
          <div className="w-2 h-2 bg-[#ff5633]" />
          <h2 className="font-label text-sm uppercase tracking-[0.4em] text-white/30">
            FRONTEND ARCHITECTURE
          </h2>
        </motion.div>

        <ul ref={ref} className="flex flex-col w-full">
          {techItems.map((item, i) => (
            <TechRow key={item.name} item={item} index={i} inView={inView} />
          ))}
        </ul>
      </div>
    </section>
  );
}
