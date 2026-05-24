"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { connect } from "@/lib/data";

export default function Connect() {
  return (
    <section id="connect" className="relative py-32 px-4 overflow-hidden flex flex-col items-center justify-center text-center">
      
      {/* Decorative background image */}
      <div className="absolute top-10 left-10 opacity-50 dark:opacity-20 pointer-events-none -rotate-12">
        <Image src="/backpacker.png" alt="Decoration" width={200} height={200} />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        className="z-10 relative"
      >
        {/* Taped paper bg */}
        <div className="absolute -inset-10 bg-white dark:bg-[#2a2d36] rounded-xl shadow-xl -rotate-1 -z-10 border-4 border-dashed border-[#2c3328] dark:border-[#e5e2e1]" />
        <div className="tape !w-32 !top-[-3rem] !rotate-3" />

        <p className="font-body font-bold text-xl uppercase tracking-[0.2em] mb-4 text-[#4b6f2e] dark:text-[#8be9fd]">
          Next steps
        </p>
        
        <h2 className="font-headline text-[clamp(3rem,8vw,8rem)] leading-[0.9] tracking-tighter flex flex-col items-center text-[#2c3328] dark:text-[#f8f8f2]">
          <span className="block mb-2">
            LET'S BUILD
          </span>
          <span 
            className="text-transparent block"
            style={{ WebkitTextStroke: "2px #ff5633" }}
          >
            TOGETHER.
          </span>
        </h2>

        <a 
          href="mailto:vivekkumarsulaniya@gmail.com"
          className="inline-block mt-12 sticker-yellow px-10 py-5 text-2xl font-headline transform hover:scale-110 hover:-rotate-3 transition-transform"
        >
          Say Hello 👋
        </a>

        {/* Social Links */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {connect.map(item => (
            <a 
              key={item.platform}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="sticker px-4 py-2 font-body font-bold text-sm transform hover:rotate-6 transition-transform"
            >
              {item.platform}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
