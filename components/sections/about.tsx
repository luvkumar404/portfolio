import Link from "next/link";

export function About() {
  return (
    <p>
      I’m interested in distributed systems, API design, and databases. I also{" "}
      <Link href="/blog">write about system design</Link>, from handling concurrent
      requests to keeping asynchronous jobs reliable.
    </p>
  );
}
