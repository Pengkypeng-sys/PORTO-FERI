import { FiArrowUpRight, FiDownload, FiMail, FiMapPin } from "react-icons/fi";
import Button from "@/components/Button";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SocialIcon from "@/components/SocialIcon";
import { SITE } from "@/data/site";

const ROWS = [SITE.whatsapp, ...SITE.socials];

export default function Kontak() {
  return (
    <>
      <PageHeader label="Ayo ngobrol" title="Kontak" decor="c">
        Punya lowongan IT atau proyek menarik? Mari bicara, saya <mark className="hl">terbuka untuk peluang baru</mark>.
      </PageHeader>

      <section id="kontak">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-2">
          <Reveal className="lg:row-span-2">
            <div className="card flex h-full flex-col gap-8 p-6 md:p-8">
              <div>
                <p className="-rotate-2 font-hand text-2xl font-bold text-violet-ink">halo!</p>
                <h2 className="mt-1 font-marker text-[clamp(2rem,4vw,3.25rem)] leading-tight">
                  Punya lowongan IT? <span className="text-lime-ink">Mari bicara.</span>
                </h2>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 break-all text-lg font-semibold text-title underline decoration-lime decoration-4 underline-offset-4 transition hover:text-lime-ink md:text-xl"
                >
                  <FiMail className="size-5 shrink-0" aria-hidden />
                  {SITE.email}
                </a>
              </div>

              <div className="mt-auto flex flex-wrap gap-4">
                <Button href={SITE.cvUrl} download="CV_Feriman_FullStack_Developer.pdf">
                  <FiDownload className="size-5" aria-hidden />
                  Unduh CV
                </Button>
                <Button variant="outline" href={`mailto:${SITE.email}`}>
                  <FiMail className="size-5" aria-hidden />
                  Kirim email
                </Button>
              </div>
            </div>
          </Reveal>

          <ul className="grid list-none gap-4 sm:grid-cols-2">
            {ROWS.map((r, i) => (
              <li key={r.url} className={i === 0 ? "sm:col-span-2" : undefined}>
                <Reveal delay={i * 0.06} className="h-full">
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card card-lift flex h-full items-center justify-between gap-4 p-6"
                  >
                    <span className="flex min-w-0 items-center gap-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl border-2 border-edge bg-base text-title">
                        <SocialIcon label={r.label} className="size-6" />
                      </span>
                      <span className="min-w-0 leading-snug">
                        <span className="block truncate text-lg font-semibold text-title">{r.handle}</span>
                        <span className="block text-sm text-mute">{r.label}</span>
                      </span>
                    </span>
                    <FiArrowUpRight className="size-5 shrink-0 text-title" aria-hidden />
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="lg:col-start-2">
            <ul className="card grid list-none gap-4 p-6 sm:grid-cols-2">
              <li className="flex items-center gap-3">
                <span aria-hidden className="size-3.5 shrink-0 rounded-full bg-lime shadow-[0_0_10px_#b6ff2e]" />
                <span>
                  <span className="block text-sm text-mute">Status</span>
                  <span className="block font-semibold text-title">{SITE.status}</span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FiMapPin className="size-5 shrink-0 text-violet-ink" aria-hidden />
                <span>
                  <span className="block text-sm text-mute">Lokasi</span>
                  <span className="block font-semibold text-title">{SITE.location}</span>
                </span>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
