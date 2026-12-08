import { Reveal } from "@/components/animations/Reveal";
import { ArrowDown } from "@/components/icons";
import type { PersonalInfo, ResumeItem } from "@/lib/types";

const groups: { kind: ResumeItem["kind"]; label: string }[] = [
  { kind: "experience", label: "Experience" },
  { kind: "education", label: "Education" },
];

function ResumeEntry({ item }: { item: ResumeItem }) {
  return (
    <article className="grid gap-2 border-t border-line py-7 first:border-t-0 first:pt-0 sm:grid-cols-12 sm:gap-6">
      <p className="label pt-1 text-ash sm:col-span-3">{item.period}</p>
      <div className="sm:col-span-9">
        <h3 className="text-lg tracking-[-0.02em] sm:text-xl">{item.title}</h3>
        <p className="mt-1 text-sm text-acid">{item.organization}</p>
        {item.description ? (
          <p className="mt-3 max-w-[58ch] text-sm leading-[1.75] text-ash">
            {item.description}
          </p>
        ) : null}
      </div>
    </article>
  );
}

export function Resume({
  items,
  fileUrl,
}: {
  items: PersonalInfo["resume"];
  fileUrl: PersonalInfo["resumeFile"];
}) {
  if (items.length === 0 && !fileUrl) return null;

  return (
    <section id="resume" className="relative scroll-mt-20 py-24 md:py-36">
      <div className="shell">
        <Reveal className="flex flex-col gap-8 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-ash">03 — Résumé</p>
            <h2 className="display mt-5 text-[clamp(2.75rem,7vw,7rem)]">
              The short{" "}
              <span className="text-outline">version.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end md:pb-2">
            <p className="max-w-xs text-sm leading-relaxed text-ash">
              Roles, studies and the work in between — the parts a portfolio
              can&apos;t always show.
            </p>
            {fileUrl ? (
              <a href={fileUrl} download className="btn-acid">
                Download résumé
                <ArrowDown size={13} />
              </a>
            ) : null}
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-12">
          {groups.map((group) => {
            const entries = items.filter((item) => item.kind === group.kind);
            if (entries.length === 0) return null;

            return (
              <div
                key={group.kind}
                className="grid gap-6 md:grid-cols-12 md:gap-12"
              >
                <Reveal className="md:col-span-3">
                  <p className="label text-ash/60">{group.label}</p>
                </Reveal>
                <Reveal
                  className="md:col-span-9"
                  stagger={0.08}
                  y={28}
                >
                  {entries.map((item) => (
                    <ResumeEntry
                      key={`${item.period}-${item.title}`}
                      item={item}
                    />
                  ))}
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
