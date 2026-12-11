import { ArrowUpRight, Mail } from "lucide-react";
import { PixelArt } from "@/components/shared/pixel-art";
import { profile } from "@/lib/data/profile";
import { socials } from "@/lib/data/socials";

export function Contact() {
  return (
    <section id="contact" className="section container contact-section" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">let&apos;s build something.</h2>
          <p className="contact-copy">I&apos;m open to full-time software engineering roles, especially work on backend systems and infrastructure.</p>
          <div className="button-row">
            <a className="button" href={`mailto:${profile.email}`}><Mail size={18} aria-hidden="true" /> Email me</a>
            {socials.filter(({ name }) => name === "GitHub" || name === "LinkedIn" || name === "Medium").map(({ name, url }) => (
              <a className="button button-outline" key={name} href={url}>{name} <ArrowUpRight size={16} aria-hidden="true" /></a>
            ))}
          </div>
        </div>
        <PixelArt motif="signal" />
      </div>
    </section>
  );
}
