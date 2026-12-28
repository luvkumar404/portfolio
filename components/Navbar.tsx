"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/data/profile";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { id: "about", label: "About" },
  { id: "experience", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <>
      <header className="container site-header">
        <Link className="brand" href="/" aria-label={`${profile.name} home`}>
          <Image src="/profile.jpg" width={40} height={40} alt="" unoptimized loading="eager" />
          <span>{profile.name}</span>
        </Link>
      </header>
      <div className="site-nav">
        <div className="container nav-inner">
          <nav id="primary-nav" aria-label="Main navigation">
            {navigation.map(({ id, label }) => (
              <Link key={id} href={pathname === "/" ? `#${id}` : `/#${id}`}>{label}</Link>
            ))}
            <Link href="/blog" aria-current={pathname === "/blog" ? "page" : undefined}>Blog</Link>
            <Link href="/resume" aria-current={pathname === "/resume" ? "page" : undefined}>Resume</Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </>
  );
}
