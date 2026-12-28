import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/footer";

const body = localFont({
  src: [
    { path: "./fonts/schibsted-grotesk.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/schibsted-grotesk-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-schibsted-grotesk",
});
const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  preload: false,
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
    <html lang="en" suppressHydrationWarning className={`${body.variable} ${mono.variable}`}>
      <body id="top">
        <a href="#main" className="skip-link">Skip to content</a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
        </ThemeProvider>
        {children}
        <Footer />
      </body>
    </html>
  );
}
