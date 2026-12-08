"use client";

import { useRef } from "react";
import { ArrowDown } from "@/components/icons";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export function RotatingBadge({ text }: { text: string }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tween = gsap.to(".badge-ring", {
        rotation: 360,
        duration: 28,
        ease: "none",
        repeat: -1,
        svgOrigin: "80 80",
      });

      return () => tween.kill();
    },
    { scope: ref },
  );

  const label = `${text} • ${text} •`.toUpperCase();

  return (
    <a
      ref={ref}
      href="#work"
      aria-label="Scroll to selected work"
      className="group relative hidden size-28 shrink-0 place-items-center rounded-full border border-line text-ash transition-colors hover:border-acid/60 hover:text-bone sm:grid lg:size-32"
    >
      <svg
        viewBox="0 0 160 160"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <defs>
          <path
            id="badge-circle"
            d="M80,80 m-59,0 a59,59 0 1,1 118,0 a59,59 0 1,1 -118,0"
          />
        </defs>
        <g className="badge-ring">
          <text
            fill="currentColor"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "8px",
              letterSpacing: "0.18em",
            }}
          >
            <textPath href="#badge-circle">{label}</textPath>
          </text>
        </g>
      </svg>
      <span className="grid size-9 place-items-center rounded-full bg-acid text-ink transition-transform duration-500 ease-out group-hover:scale-110">
        <ArrowDown size={14} />
      </span>
    </a>
  );
}
