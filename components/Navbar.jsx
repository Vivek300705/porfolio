"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const navLinks = [
  { label: "WORK", alt: "EXECUTION", href: "#work" },
  { label: "ABOUT", alt: "STORY", href: "#about" },
  { label: "SKILLS", alt: "ARSENAL", href: "#skills" },
  { label: "CONTACT", alt: "COLLAB", href: "#connect" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      setHidden(y > lastY.current && y > 100);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 transition-all duration-500 ${
        scrolled ? "bg-[#131313]/80 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <a
        href="#hero"
        className="font-headline italic text-xl font-black tracking-tight text-[#ff5633] uppercase"
      >
        VIVEK KUMAR SULANIYA
      </a>

      {/* Desktop Nav */}
      <div className="hidden md:flex gap-12 items-center">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="font-label text-xs uppercase tracking-[0.2em] text-white/40 hover:text-[#ff5633] transition-colors duration-300"
          >
            <span className="opposite-reveal">
              <span className="text-original">{link.label}</span>
              <span className="text-opposite">{link.alt}</span>
            </span>
          </a>
        ))}
      </div>

      {/* CTA */}
      <a
        href="mailto:vivekkumarsulaniya@gmail.com"
        className="hidden md:block bg-[#ff5633] text-[#570b00] px-8 py-3 font-label font-bold uppercase tracking-widest text-xs hover:brightness-125 transition-all duration-150"
      >
        HIRE ME
      </a>

      {/* Mobile toggle */}
      <button
        className="md:hidden text-white/60 hover:text-white transition-colors"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <span className="font-mono text-xs uppercase tracking-widest">
          {mobileOpen ? "CLOSE" : "MENU"}
        </span>
      </button>

      {/* Mobile panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-[#131313] border-b border-white/5"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-8 py-5 border-b border-white/5 font-label text-xs uppercase tracking-[0.2em] text-white/40 hover:text-[#ff5633] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
