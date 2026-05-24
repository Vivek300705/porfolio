"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { personal } from "@/lib/data";
import { useTheme } from "next-themes";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-6"}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? "sticker px-8 py-3" : "px-4"}`}>
          
          {/* Logo */}
          <div className="font-headline font-bold text-3xl flex items-center gap-2">
            <span className="inline-block bg-[#ff5633] text-white px-2 py-1 transform -rotate-6 shadow-sm border-2 border-[#2c3328]">
              {personal.initials}
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {["About", "Projects", "Skills", "Connect"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-headline text-xl relative group drop-shadow-md"
              >
                <span className="relative z-10">{item}</span>
                <span className="absolute left-0 bottom-1 w-full h-3 bg-[#fbd341] -z-10 -rotate-2 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              </a>
            ))}
            
            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="sticker-yellow flex items-center justify-center w-10 h-10 hover:scale-110 transition-transform"
                title="Toggle Theme"
              >
                {theme === "dark" ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
                )}
              </button>
            )}

            <a 
              href="mailto:vivekkumarsulaniya@gmail.com"
              className="sticker-green px-6 py-2 font-headline text-xl transform hover:rotate-3 transition-transform"
            >
              Hire Me
            </a>
          </div>

        </div>
      </div>
    </motion.nav>
  );
}
