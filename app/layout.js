import { Balsamiq_Sans, Shadows_Into_Light } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const headlineFont = Balsamiq_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-headline",
});

const bodyFont = Shadows_Into_Light({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-body",
});

export const metadata = {
  title: "VKS | Portfolio",
  description: "Portfolio of Vivek Kumar Sulaniya, Full Stack Developer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${headlineFont.variable} ${bodyFont.variable} antialiased selection:bg-[#ff5633] selection:text-white`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
