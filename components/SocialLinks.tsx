import type { SocialLink, SocialPlatform } from "@/lib/types";
import {
  ArrowUpRight,
  Dribbble,
  Github,
  Instagram,
  Linkedin,
  XMark,
} from "@/components/icons";

const icons: Record<
  SocialPlatform,
  (props: { size?: number; className?: string }) => React.JSX.Element
> = {
  github: Github,
  linkedin: Linkedin,
  x: XMark,
  dribbble: Dribbble,
  instagram: Instagram,
};

type SocialLinksProps = {
  links: SocialLink[];
  showLabels?: boolean;
  className?: string;
};

export function SocialLinks({
  links,
  showLabels = false,
  className = "",
}: SocialLinksProps) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {links.map((link) => {
        const Icon = icons[link.platform] ?? ArrowUpRight;

        return (
          <li key={`${link.platform}-${link.url}`}>
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={link.label}
              className={
                showLabels
                  ? "group flex items-center gap-2.5 rounded-full border border-line px-3.5 py-2 text-xs text-ash transition-colors hover:border-bone/40 hover:text-bone"
                  : "grid size-9 place-items-center rounded-full border border-line text-ash transition-colors hover:border-acid/60 hover:text-acid"
              }
            >
              <Icon size={14} />
              {showLabels ? (
                <span className="flex items-center gap-2">
                  {link.label}
                  <ArrowUpRight
                    size={11}
                    className="opacity-40 transition-opacity group-hover:opacity-100"
                  />
                </span>
              ) : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
