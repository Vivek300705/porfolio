import { Space_Grotesk, Newsreader } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-headline",
  display: "swap",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "Vivek Kumar Sulaniya — Full Stack Engineer",
  description:
    "Building production-grade systems that work at scale. Full Stack Developer specializing in React, Node.js, and cloud infrastructure.",
  keywords: ["Full Stack Developer", "Competitive Programmer", "React", "Node.js", "Portfolio"],
  authors: [{ name: "Vivek Kumar Sulaniya" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${spaceGrotesk.variable} ${newsreader.variable}`}>
        {children}
      </body>
    </html>
  );
}
