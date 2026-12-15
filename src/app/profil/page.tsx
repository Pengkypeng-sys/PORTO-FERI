import { FiArrowUpRight, FiMail, FiMapPin } from "react-icons/fi";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SocialIcon from "@/components/SocialIcon";
import { EXPERIENCE } from "@/data/experience";
import { SITE } from "@/data/site";

const ICON_BOX = "grid size-11 shrink-0 place-items-center rounded-xl border-2 border-edge bg-base text-title";

export default function Profil() {
  const [city, province] = SITE.location.split(", ");

  return (
    <>
      <PageHeader label="Tentang Feriman" title="Profil" decor="a">
        <mark className="hl">Full Stack Developer</mark> yang juga paham jaringan dan server: membangun sistem dari kode sampai deployment.
      </PageHeader>

      <section id="profil">

        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 md:px-10 md:py-16 lg:grid-cols-[360px_1fr] lg:gap-14">
          <div className="flex flex-col gap-8 lg:self-start">
            <Reveal>
              <div className="card p-6">
                <p className="font-hand -rotate-2 text-xl font-bold text-violet-ink">halo, saya Feriman</p>
                <p className="mt-3 text-[1.0625rem] leading-relaxed">
                  Lulusan S1 Teknik Komputer Universitas Amikom Yogyakarta (IPK 3.29). Full Stack Developer yang juga paham jaringan dan server: membangun sistem dari kode sampai deployment.
                </p>
                <ul className="mt-6 flex flex-col gap-4">
                  <li className="flex items-center gap-3">
                    <span className={ICON_BOX}>
                      <FiMail className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0 leading-snug">
                      <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center break-all font-medium text-title underline decoration-lime decoration-2 underline-offset-4 hover:text-lime-ink">
                        {SITE.email}
                      </a>
                      <div className="text-sm text-mute">Email</div>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className={ICON_BOX}>
                      <FiMapPin className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0 leading-snug">
                      <div className="font-medium">{city}</div>
                      {province && <div className="text-sm text-mute">{province}</div>}
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="font-marker text-2xl">Cari saya di</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {SITE.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card card-lift flex items-center justify-between gap-3 p-4"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className={ICON_BOX}>
                          <SocialIcon label={s.label} className="size-5" />
                        </span>
                        <span className="min-w-0 leading-snug">
                          <span className="block truncate font-medium">{s.handle}</span>
                          <span className="block text-sm text-mute">{s.label}</span>
                        </span>
                      </span>
                      <FiArrowUpRight className="size-5 shrink-0" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="font-hand mb-1 -rotate-2 text-xl font-bold text-sky-ink">perjalanan kerja</p>
              <h2 className="font-marker text-[clamp(1.75rem,3.5vw,2.5rem)] leading-tight">Pengalaman</h2>
            </Reveal>

            <ol className="relative mt-8 flex flex-col gap-8">
              <span aria-hidden className="absolute bottom-0 left-[11px] top-2 w-0.5 bg-edge" />
              {EXPERIENCE.map((ex) => (
                <li key={`${ex.period}-${ex.role}`} className="relative pl-10 md:pl-12">
                  <span
                    aria-hidden
                    className={`absolute left-0 top-6 size-6 rounded-full border-2 border-edge ${ex.current ? "bg-lime" : "bg-panel"}`}
                  />
                  <Reveal>
                    <article className="card p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border-2 border-edge bg-panel px-3 py-1 text-sm font-medium">{ex.period}</span>
                        {ex.current && (
                          <span className="rounded-full border-2 border-edge bg-lime px-3 py-1 text-sm font-semibold text-on-accent">
                            Sekarang
                          </span>
                        )}
                      </div>
                      <h3 className="mt-4 font-marker text-xl leading-snug md:text-2xl">{ex.role}</h3>
                      <p className="mt-1 text-sm font-medium text-mute">{ex.org}</p>
                      <ul className="mt-4 flex flex-col gap-2.5">
                        {ex.points.map((pt) => (
                          <li key={pt} className="relative pl-6 leading-relaxed">
                            <span aria-hidden className="absolute left-0 top-0 font-bold text-violet-ink">→</span>
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
