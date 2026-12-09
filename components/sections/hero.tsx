import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import { PixelArt } from "@/components/shared/pixel-art";
import { profile } from "@/lib/data/profile";

export function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><span aria-hidden="true" /> Software engineer / Backend</p>
        <h1 id="hero-title">i build systems<br />that <mark>scale.</mark></h1>
        <p className="hero-intro">
          I&apos;m {profile.name}. I design backend systems, build APIs, and develop
          full-stack applications with reliability in mind.
        </p>
        <div className="button-row">
          <a className="button" href="#projects">
            View my work <ArrowDownRight size={19} aria-hidden="true" />
          </a>
          <Link className="button button-outline" href="/resume">
            Resume <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <p className="hero-location"><MapPin size={15} aria-hidden="true" /> {profile.location}</p>
      </div>
      <div className="hero-terminal">
        <div className="hero-terminal-bar">
          <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
          <span>backend.system</span>
          <span aria-hidden="true">[ _ ]</span>
        </div>
        <div className="hero-terminal-stage" aria-hidden="true">
          <span className="terminal-corner corner-top">+</span>
          <span className="terminal-corner corner-bottom">+</span>
          <span className="terminal-bracket terminal-bracket-left">[</span>
          <PixelArt />
          <span className="terminal-bracket terminal-bracket-right">]</span>
        </div>
        <div className="hero-terminal-status"><span aria-hidden="true" /> Open to full-time roles</div>
      </div>
    </section>
  );
}
