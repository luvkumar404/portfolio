import { profile } from "@/lib/data/profile";
import { socials } from "@/lib/data/socials";

export function Contact() {
  return (
    <section id="contact" className="section container contact-section" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <div className="contact-links">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        {socials.filter(({ name }) => name !== "Email").map(({ name, url }) => (
          <a key={name} href={url}>{name}</a>
        ))}
      </div>
    </section>
  );
}
