import { Mail } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/Logo";
import SocialIcon from "@/components/SocialIcon";
import { TAGLINE } from "@/data/home";
import { NAV } from "@/data/nav";
import { SITE } from "@/data/site";

const SOCIAL_ORDER = ["GitHub", "LinkedIn", "Instagram", "YouTube"];

export default function Footer() {
  const socials = SOCIAL_ORDER.flatMap((l) => SITE.socials.filter((s) => s.label === l));
  return (
    <footer className="mt-auto border-t-2 border-edge bg-panel">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 md:px-10 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo size="lg" />
          <p className="mt-4 -rotate-2 font-hand text-2xl font-bold text-violet-ink">{TAGLINE}</p>
        </div>

        <nav aria-label="Menu footer">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mute">Menu</p>
          <ul className="mt-2 grid list-none grid-cols-2 gap-x-6 lg:grid-cols-1">
            {NAV.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-11 items-center font-medium text-title hover:underline hover:decoration-lime hover:decoration-4 hover:underline-offset-4">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mute">Sosial</p>
          <ul className="mt-4 flex list-none flex-wrap gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label}: ${s.handle}`}
                  className="grid size-11 place-items-center rounded-xl border-2 border-edge bg-base transition hover:-translate-y-0.5 hover:bg-lime hover:text-on-accent hover:shadow-hard"
                >
                  <SocialIcon label={s.label} className="size-5" />
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${SITE.email}`}
                aria-label={`Email: ${SITE.email}`}
                className="grid size-11 place-items-center rounded-xl border-2 border-edge bg-base transition hover:-translate-y-0.5 hover:bg-lime hover:text-on-accent hover:shadow-hard"
              >
                <Mail className="size-5" aria-hidden />
              </a>
            </li>
          </ul>
          <a href={`mailto:${SITE.email}`} className="mt-2 inline-flex min-h-11 items-center break-all text-sm text-mute hover:text-title">
            {SITE.email}
          </a>
        </div>
      </div>
      <p className="border-t-2 border-edge px-5 py-4 text-center text-sm text-mute md:px-10">
        © 2026 Feriman · {SITE.location}
      </p>
    </footer>
  );
}
