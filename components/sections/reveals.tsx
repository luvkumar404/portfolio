"use client";

import { useEffect } from "react";

export function SectionReveals() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!motion.matches && !target.matches(":focus-within, :target")) {
          target.animate(
            [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
            { duration: 400, easing: "ease-out" },
          );
        }
      }
    });
    document.querySelectorAll("main > .section").forEach(section => {
      if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
