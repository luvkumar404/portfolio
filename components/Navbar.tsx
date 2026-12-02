import { profile } from "@/lib/data/profile";
import { navigation } from "@/lib/data/portfolio";
export function Navbar() {
  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <a className="brand" href="#top">
          <span className="logo" aria-hidden="true">
            LC
          </span>
          <span>{profile.name}</span>
        </a>
        <nav aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
          <a className="button nav-contact" href="#contact">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
