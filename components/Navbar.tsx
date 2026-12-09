"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  { id: "about", label: "About" },
  { id: "experience", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Tech Stack" },
  { id: "open-source", label: "Open Source" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [active, setActive] = useState("");

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navigation.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    let frame = 0;

    function updateActive() {
      const header = document.querySelector("header.site-nav");
      const threshold = (header?.getBoundingClientRect().bottom ?? 0) + 42;
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= threshold);
      const contact = sections.at(-1);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atBottom && contact ? contact.id : current?.id ?? "");
    }

    function scheduleUpdate() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActive);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);

  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <Link className="brand" href={pathname === "/" ? "#top" : "/"} aria-label="Love Kumar Chaudhary home">
          <span className="logo" aria-hidden="true">&gt;_</span>
          <span>love<span className="brand-period">.</span></span>
        </Link>
        <nav aria-label="Main navigation">
          {navigation.map(({ id, label }) => (
            <Link
              className="nav-link"
              key={id}
              href={pathname === "/" ? `#${id}` : `/#${id}`}
              aria-current={pathname === "/" && active === id ? "location" : undefined}
            >
              {label}
            </Link>
          ))}
          <Link
            className="nav-link"
            href="/blog"
            aria-current={pathname === "/blog" ? "page" : pathname.startsWith("/blog/") ? "location" : undefined}
          >
            Blog
          </Link>
        </nav>
        <Link className="button nav-resume" href="/resume" aria-current={pathname === "/resume" ? "page" : undefined}>
          Resume <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
