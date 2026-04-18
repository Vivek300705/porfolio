"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { connect } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

function ConnectCard({ item, delay, inView }) {
  const [hovered, setHovered] = useState(false);
  
  const shitTalkMap = {
    "GITHUB": "Because who actually tests before pushing? Not me.",
    "LINKEDIN": "Ah yes, another 'thrilled to announce' post. Thrilling.",
    "LEETCODE": "Flexing virtual points because touching grass is hard.",
    "CODEFORCES": "When LeetCode just wasn't depressing enough.",
    "EMAIL": "100% chance I flag it and forget it exists.",
    "PHONE": "Ring ring... please don't actually call me.",
  };
  
  const shitTalk = shitTalkMap[item.platform?.toUpperCase()] || "Another pointless link.";

  return (
    <motion.a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group bg-[#1c1b1b] overflow-hidden border border-white/5 hover:border-[#ff5633]/30 transition-all duration-400 min-h-[160px] cursor-pointer"
    >
      {/* Left accent line */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#ff5633] z-20"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: hovered ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        style={{ originY: "0%" }}
      />
      
      {/* Container for sliding effect */}
      <motion.div 
        className="absolute inset-0 flex flex-col justify-between p-7"
        initial={{ y: "0%" }}
        animate={{ y: hovered ? "-100%" : "0%" }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex justify-between items-start">
          <span className="font-label text-[9px] uppercase tracking-[0.4em] text-white/25">
            {item.platform}
          </span>
          <ArrowUpRight
            size={14}
            className="text-white/20 transition-all duration-300"
          />
        </div>

        <div>
          <div className="font-headline italic font-bold text-xl text-[#e5e2e1] tracking-tight">
            {item.title}
          </div>
          <div className="font-label text-[10px] text-white/25 mt-1 truncate">
            {item.handle}
          </div>
        </div>
      </motion.div>
      
      {/* Shit talking hidden layer */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center p-7 bg-[#ff5633]/5 z-10"
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: hovered ? "0%" : "100%", opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-headline italic font-black text-lg text-[#ff5633] text-center leading-tight">
          "{shitTalk}"
        </p>
      </motion.div>
    </motion.a>
  );
}

export default function Connect() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="connect" className="px-8 py-32 bg-[#0e0e0e]">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div ref={ref} className="flex items-end justify-between mb-16 pb-6 border-b border-white/5">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="block font-label text-[9px] uppercase tracking-[0.5em] text-white/25 mb-3"
            >
              Let&apos;s talk
            </motion.span>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%", opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="font-headline font-bold italic text-[clamp(3rem,8vw,8rem)] leading-none tracking-tighter text-[#e5e2e1]"
              >
                LET&apos;S{" "}
                <span style={{ color: "#ff5633" }}>CONNECT</span>
              </motion.h2>
            </div>
          </div>
        </div>

        {/* Connect grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {connect.map((item, i) => (
            <ConnectCard key={item.platform} item={item} delay={0.05 * i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
