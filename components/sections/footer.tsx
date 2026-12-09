import { ArrowUp } from "lucide-react";
import { profile } from "@/lib/data/profile";
import { socials } from "@/lib/data/socials";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <nav aria-label="Social links">
          {socials.filter(({ name }) => name !== "Email").map(({ name, url }) => <a key={name} href={url}>{name}</a>)}
        </nav>
        <a className="back-to-top" href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
