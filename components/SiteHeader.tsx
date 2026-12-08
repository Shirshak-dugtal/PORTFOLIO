"use client";

import { useRef } from "react";
import { ArrowUpRight, Asterisk } from "@/components/icons";
import { Magnetic } from "@/components/animations/Magnetic";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { PersonalInfo } from "@/lib/types";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Résumé", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader({ info }: { info: PersonalInfo }) {
  const headerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const header = headerRef.current;
      if (!header) return;

      const trigger = ScrollTrigger.create({
        start: 40,
        end: "max",
        toggleClass: { targets: header, className: "is-scrolled" },
      });

      return () => trigger.kill();
    },
    { scope: headerRef },
  );

  return (
    <header ref={headerRef} className="site-header fixed inset-x-0 top-0 z-50">
      <div className="shell flex h-20 items-center justify-between gap-6">
        <a
          href="#top"
          aria-label={`${info.name} — back to top`}
          className="group flex items-center gap-3"
        >
          <span className="grid size-9 place-items-center rounded-full border border-line text-acid transition-colors duration-500 group-hover:border-acid/60">
            <Asterisk
              size={14}
              className="transition-transform duration-700 ease-out group-hover:rotate-90"
            />
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="text-[13px] font-medium leading-tight tracking-[-0.01em]">
              {info.name}
            </span>
            <span className="label mt-0.5 text-[9px] text-ash">
              {info.role}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative font-mono text-[11px] uppercase tracking-[0.12em] text-ash transition-colors hover:text-bone"
            >
              <span className="mr-1.5 text-[9px] text-ash/40">
                0{index + 1}
              </span>
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-acid transition-[width] duration-500 ease-out group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span
            className="label hidden max-w-52 items-center gap-2 truncate text-ash xl:flex"
            title={info.availability}
          >
            <span className="relative flex size-1.5 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-acid opacity-50" />
              <span className="relative inline-flex size-1.5 rounded-full bg-acid" />
            </span>
            {info.availability}
          </span>

          <Magnetic strength={0.22}>
            <a href="#contact" className="btn-acid">
              Let&apos;s talk
              <ArrowUpRight size={13} />
            </a>
          </Magnetic>
        </div>
      </div>
    </header>
  );
}
