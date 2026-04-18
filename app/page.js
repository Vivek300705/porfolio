"use client";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Connect from "@/components/Connect";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <CustomCursor />

      {/* Fixed gradient overlays (from HTML) */}
      <div className="fixed top-0 left-0 w-full h-24 bg-gradient-to-b from-[#131313] to-transparent z-40 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#131313] to-transparent z-40 pointer-events-none" />

      <Navbar />
      <Hero />
      <Marquee />
      <Projects />
      <Skills />
      <Achievements />
      <Connect />
      <CTA />
      <Footer />
    </main>
  );
}
