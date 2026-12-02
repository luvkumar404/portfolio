import { profile } from "@/lib/data/profile";
export function Hero() {
  return (
    <section className="hero section-white" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div>
          <span className="pill availability">
            <span className="status-dot" />
            Open to new roles
          </span>
          <h1 id="hero-title">
            I build reliable backend systems that <span>scale.</span>
          </h1>
          <p className="hero-copy">
            {profile.tagline} I specialize in architecting scalable RESTful
            backends and crafting seamless full-stack web applications.
          </p>
          <div className="button-row">
            <a className="button" href="#projects">
              View my work
            </a>
            <a className="button button-outline" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
        <aside className="profile-card" aria-label="Profile">
          <div
            className="profile-image"
            role="img"
            aria-label="Love Kumar Chaudhary initials"
          >
            LC
          </div>
          <div className="profile-caption">
            <h2>{profile.name}</h2>
            <p>Backend engineer &middot; {profile.location}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
