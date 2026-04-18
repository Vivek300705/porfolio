"use client";

const items = [
  "FULLSTACK ARCHITECT",
  "★",
  "SCALABLE BACKENDS",
  "★",
  "HIGH-PERFORMANCE UI",
  "★",
  "CLOUD INFRASTRUCTURE",
  "★",
  "FULLSTACK ARCHITECT",
  "★",
  "SCALABLE BACKENDS",
  "★",
  "HIGH-PERFORMANCE UI",
  "★",
  "CLOUD INFRASTRUCTURE",
  "★",
];

export default function Marquee() {
  return (
    <div className="py-12 bg-[#1c1b1b] border-y border-white/5 overflow-hidden whitespace-nowrap select-none">
      <div className="animate-marquee gap-12 items-center">
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-12 mx-6">
            {item === "★" ? (
              <span className="text-4xl text-[#ff5633] leading-none">★</span>
            ) : (
              <span className="font-headline italic font-black text-7xl" style={
                i % 8 < 4 ? { color: "transparent", WebkitTextStroke: "1px rgba(229,226,225,0.3)" } : { color: "#e5e2e1" }
              }>
                {item}
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
