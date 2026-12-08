"use client";

import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Animate direct children with this stagger instead of the wrapper itself. */
  stagger?: number;
  y?: number;
  delay?: number;
  start?: string;
};

export function Reveal({
  children,
  className,
  stagger,
  y = 40,
  delay = 0,
  start = "top 85%",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      if (prefersReducedMotion()) {
        gsap.set(root, { opacity: 1, y: 0 });
        if (stagger) gsap.set(Array.from(root.children), { opacity: 1, y: 0 });
        return;
      }

      const targets = stagger ? Array.from(root.children) : [root];

      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: stagger ?? 0,
          delay,
          scrollTrigger: {
            trigger: root,
            start,
            once: true,
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
