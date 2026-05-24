"use client";

const items = [
  "SOFTWARE ENGINEER",
  "★",
  "PROBLEM SOLVER",
  "★",
  "CREATIVE THINKER",
  "★",
  "COFFEE ADDICT",
  "★",
  "SOFTWARE ENGINEER",
  "★",
  "PROBLEM SOLVER",
  "★",
  "CREATIVE THINKER",
  "★",
  "COFFEE ADDICT",
  "★",
];

export default function Marquee() {
  return (
    <div className="relative py-8 bg-[#fbd341] dark:bg-[#4b6f2e] border-y-4 border-[#2c3328] dark:border-[#1a1d24] overflow-hidden whitespace-nowrap select-none -rotate-1">
      <div className="animate-marquee gap-8 items-center flex">
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-8 mx-6">
            {item === "★" ? (
              <span className="text-2xl text-[#2c3328] dark:text-[#f8f8f2]">★</span>
            ) : (
              <span className="font-headline font-bold text-5xl md:text-6xl text-[#2c3328] dark:text-[#f8f8f2] uppercase"
                style={{ WebkitTextStroke: "2px transparent" }}
              >
                {item}
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
