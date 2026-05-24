"use client";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Connect from "@/components/Connect";

import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <CustomCursor />

      <Navbar />
      <Hero />
      <About />
      <Marquee />
      <Projects />
      <Skills />
      <Achievements />
      <Connect />

      <Footer />
    </main>
  );
}
