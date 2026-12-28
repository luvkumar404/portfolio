"use client";

import { PreviewCard } from "@base-ui/react/preview-card";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";

export type LinkPreviewProps = {
  url: string;
  children: ReactNode;
  /** Supply a screenshot to avoid sending the target URL to Microlink. */
  imageSrc?: string;
};

function screenshotUrl(target: URL) {
  const params = new URLSearchParams({
    url: target.href,
    screenshot: "true",
    meta: "false",
    embed: "screenshot.url",
  });
  return `https://api.microlink.io/?${params}`;
}

// Mounted inside the portal only after the link is hovered or focused.
function Screenshot({ url, imageSrc }: Omit<LinkPreviewProps, "children">) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const target = new URL(url, document.baseURI);

  return (
    <div className="relative grid aspect-2/1 place-items-center overflow-hidden rounded-lg bg-(--tint) text-xs text-(--secondary)">
      {status === "loading" && <span className="motion-safe:animate-pulse">Loading preview…</span>}
      {status === "error" ? (
        <span className="max-w-full truncate px-4">{target.hostname}</span>
      ) : (
        <Image
          src={imageSrc ?? screenshotUrl(target)}
          alt=""
          fill
          unoptimized
          loading="eager"
          referrerPolicy="no-referrer"
          className={`object-cover object-top transition-opacity ${status === "loaded" ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
        />
      )}
    </div>
  );
}

export function LinkPreview({ url, children, imageSrc }: LinkPreviewProps) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 320, damping: 28 });

  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger
        render={<Link href={url} />}
        delay={80}
        closeDelay={0}
        className="link-preview pb-1"
        onMouseMove={(event) => {
          if (reduceMotion) return;
          const { left, width } = event.currentTarget.getBoundingClientRect();
          x.set(((event.clientX - left) / width - 0.5) * 24);
        }}
        onMouseLeave={() => x.set(0)}
      >
        {children}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner side="top" sideOffset={10} collisionPadding={20} className="pointer-events-none z-50">
          <PreviewCard.Popup
            aria-hidden="true"
            className="w-68 max-w-[calc(100vw-40px)] transition-opacity duration-150 data-ending-style:opacity-0"
          >
            <motion.div
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 24, opacity: { duration: 0.12 } }}
              style={{ x: reduceMotion ? 0 : x, transformOrigin: "var(--transform-origin)" }}
              className="rounded-xl bg-(--surface) p-1 shadow-xl ring-1 ring-black/10"
            >
              <Screenshot url={url} imageSrc={imageSrc} />
            </motion.div>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}
