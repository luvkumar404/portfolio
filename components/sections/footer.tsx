import { profile } from "@/lib/data/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <p>
        &copy; {new Date().getFullYear()} {profile.name}
      </p>
      <a href="#top">Back to top &uarr;</a>
    </footer>
  );
}
