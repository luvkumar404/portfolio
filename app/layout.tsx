import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/footer";

const body = localFont({
  src: "./fonts/archivo.woff2",
  weight: "100 900",
  variable: "--font-archivo",
});
const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  weight: "100 800",
  adjustFontFallback: false,
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: {
    default: "Love Kumar Chaudhary | Software Engineer",
    template: "%s | Love Kumar Chaudhary",
  },
  description:
    "Backend systems, APIs, and full-stack applications by Love Kumar Chaudhary.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable}`}>
      <body id="top">
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
