import { profile } from "@/lib/data/profile";
import { socials } from "@/lib/data/socials";
import { Footer } from "./footer";
import { iconMap } from "@/components/shared/social-button";

export function Contact() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="contact-content">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">
            Have a system to build or fix? Let&apos;s talk.
          </h2>
          <p>
            {profile.status}. Have an idea, a role, or a backend challenge in
            mind? I&apos;d love to hear about it.
          </p>
          <div className="button-row">
            <a className="button email-button" href={`mailto:${profile.email}`}>
              <span className="contact-icon" aria-hidden="true">
                {iconMap.Email}
              </span>
              Email me
            </a>
            {socials
              .filter((s) => ["GitHub", "LinkedIn", "Medium"].includes(s.name))
              .map((s) => (
                <a className="button social-button" key={s.name} href={s.url}>
                  <span className="contact-icon" aria-hidden="true">
                    {iconMap[s.name]}
                  </span>
                  {s.name}
                </a>
              ))}
          </div>
        </div>
        <Footer />
      </div>
    </section>
  );
}
