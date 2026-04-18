"use client";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="relative min-h-[700px] flex flex-col justify-center items-center text-center px-8 bg-[#131313] overflow-hidden">
      {/* Orange ambient blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,86,51,0.05) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-label text-xs uppercase tracking-[0.4em] text-[#ff5633] mb-8"
      >
        Ready to evolve?
      </motion.span>

      <div className="overflow-hidden mb-12">
        <motion.h2
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-headline font-bold italic leading-none tracking-tighter text-[clamp(3rem,10vw,10rem)] text-[#e5e2e1]"
        >
          LET&apos;S BUILD{" "}
          <br />
          <span
            style={{
              WebkitTextStroke: "1px rgba(229,226,225,0.3)",
              color: "transparent",
            }}
          >
            TOGETHER.
          </span>
        </motion.h2>
      </div>

      <motion.a
        href="mailto:vivekkumarsulaniya@gmail.com"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="group relative"
      >
        {/* Glow behind button */}
        <div className="absolute inset-0 bg-[#ff5633] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
        <div className="relative bg-[#ff5633] text-[#570b00] px-16 py-8 text-2xl font-headline italic font-bold hover:brightness-110 transition-all duration-300">
          START A PROJECT
        </div>
      </motion.a>
    </section>
  );
}
