"use client";

import { useState } from "react";

export function CopyCode({ language }: { language: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy(event: React.MouseEvent<HTMLButtonElement>) {
    const code = event.currentTarget.closest("[data-rehype-pretty-code-figure]")?.querySelector("pre code");

    try {
      if (!code?.textContent) throw new Error("Code unavailable");
      await navigator.clipboard.writeText(code.textContent);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button type="button" onClick={copy} aria-label={status === "idle" ? `Copy ${language} code` : undefined}>
        {status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "Copy"}
      </button>
      <span className="sr-only" role="status">
        {status === "copied" && "Code copied."}
        {status === "failed" && "Could not copy. Select and copy the code manually."}
      </span>
    </>
  );
}
