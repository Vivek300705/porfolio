"use client";
import { personal } from "@/lib/data";
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from "@/lib/icons";

const socialLinks = [
  { label: "LINKEDIN", url: personal.linkedin, icon: LinkedinIcon },
  { label: "GITHUB", url: personal.github, icon: GithubIcon },
  { label: "LEETCODE", url: personal.leetcode, icon: LeetcodeIcon },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] px-12 py-20 w-full border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        {/* Logo */}
        <div className="font-headline italic text-4xl text-[#ff5633] mb-12 font-bold tracking-tight">
          VIVEK KUMAR SULANIYA
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 text-left">
          <div className="space-y-3">
            <h5 className="font-label text-xs text-white/30 uppercase tracking-[0.2em]">Contact</h5>
            <a
              href={`mailto:${personal.email}`}
              className="font-headline italic text-xl text-[#e5e2e1] hover:text-[#ff5633] transition-colors block"
            >
              {personal.email}
            </a>
          </div>
          <div className="space-y-3">
            <h5 className="font-label text-xs text-white/30 uppercase tracking-[0.2em]">Location</h5>
            <p className="font-headline italic text-xl text-[#e5e2e1]">{personal.location}</p>
          </div>
          <div className="space-y-3">
            <h5 className="font-label text-xs text-white/30 uppercase tracking-[0.2em]">Institute</h5>
            <p className="font-headline italic text-xl text-[#e5e2e1]">{personal.college}</p>
          </div>
          <div className="flex flex-col justify-end items-start md:items-end gap-6">
            <div className="flex gap-8">
              {socialLinks.map(({ label, url, icon: Icon }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-xs uppercase tracking-[0.2em] text-white/30 hover:text-white transition-all duration-500 flex items-center gap-2"
                >
                  <Icon size={12} />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
          <p className="font-label text-[10px] uppercase tracking-[0.2em] text-white/25">
            © {new Date().getFullYear()} VIVEK KUMAR SULANIYA. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-[#ff5633] animate-pulse" />
            <span className="font-label text-[10px] uppercase tracking-[0.2em] text-white/25">
              AVAILABLE FOR OPPORTUNITIES
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
