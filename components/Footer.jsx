import { personal } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="py-12 border-t-4 border-[#2c3328] dark:border-[#44475a] text-center relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <p className="font-body text-xl font-bold opacity-80">
          &copy; {new Date().getFullYear()} {personal.name}. 
        </p>
        <p className="font-body text-sm mt-2 opacity-60">
          Crafted with Next.js, Framer Motion, and a lot of paper scraps.
        </p>
      </div>
    </footer>
  );
}
