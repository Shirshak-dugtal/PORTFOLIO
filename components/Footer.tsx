import { Reveal } from "@/components/animations/Reveal";
import { Magnetic } from "@/components/animations/Magnetic";
import { ArrowUpRight } from "@/components/icons";
import { SocialLinks } from "@/components/SocialLinks";
import type { PersonalInfo } from "@/lib/types";

export function Footer({ info }: { info: PersonalInfo }) {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t border-line pt-20 md:pt-28"
    >
      <div className="shell relative z-10">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-ash">04 — Contact</p>
          <p className="label flex items-center gap-2 text-ash">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-acid opacity-50" />
              <span className="relative inline-flex size-1.5 rounded-full bg-acid" />
            </span>
            {info.availability}
          </p>
        </Reveal>

        <Reveal className="mt-10 md:mt-14">
          <h2 className="display text-[clamp(3.5rem,11.5vw,11.5rem)]">
            <span className="block">Let&apos;s build</span>
            <span className="block text-outline">something great.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 border-t border-line py-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <Magnetic strength={0.18}>
              <a
                href={`mailto:${info.email}`}
                className="group inline-flex items-center gap-3 text-xl tracking-[-0.03em] transition-colors hover:text-acid sm:text-2xl md:text-3xl"
              >
                {info.email}
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-hover:rotate-45 group-hover:border-acid group-hover:bg-acid group-hover:text-ink">
                  <ArrowUpRight size={16} />
                </span>
              </a>
            </Magnetic>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ash">
              Have an idea that needs both a sharp eye and a solid
              implementation? My inbox is open.
            </p>
          </div>

          <div className="md:col-span-5 md:justify-self-end">
            <SocialLinks links={info.socials} showLabels />
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-6 text-[11px] text-ash/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {info.name}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.1em]">
            Design & build — {info.name}
          </p>
          <a
            href="#top"
            className="font-mono uppercase tracking-[0.1em] transition-colors hover:text-bone"
          >
            Back to top ↑
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[5vw] left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[26vw] font-semibold leading-none tracking-[-0.08em] text-bone/[0.035]"
      >
        {info.name.toUpperCase()}
      </div>
    </footer>
  );
}
