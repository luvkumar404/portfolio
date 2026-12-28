import Link from "next/link";
import { profile } from "@/lib/data/profile";
import { About } from "./about";

export function Hero() {
  return (
    <section className="container hero" id="about" aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">{profile.name} — Software Engineer / Backend</h1>
      <p>
        I’m a backend software engineer based in {profile.location}. I build systems that scale.
        My recent work includes <Link href="/projects/interviewlab">InterviewLab</Link> for live
        coding interviews and <Link href="/projects/file-share">Secure File Sharing</Link> for
        sending files with expiring links.
      </p>
      <About />
      <p>
        I’m open to full-time roles. <a href={`mailto:${profile.email}`}>Email me</a>, browse
        my <a href="#projects">projects</a>, or read my <Link href="/resume">résumé</Link>.
      </p>
    </section>
  );
}
