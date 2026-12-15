import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { PROJECTS, MORE_PROJECTS, type Project } from "@/data/projects";

// Tanpa warna latar: tiap pemakaian menambah bg-* sendiri (dua kelas bg-* sekaligus bertabrakan).
const CHIP = "rounded-full border-2 border-edge px-3 py-1 text-sm font-medium";

function ProjectCard({ pr, priority = false, wide = false }: { pr: Project; priority?: boolean; wide?: boolean }) {
  const feat = pr.featured;
  // Kartu unggulan dan kartu "sisa" di grid 2 kolom memakai tata letak berdampingan di layar lebar.
  const split = feat || wide;
  const body = (
    <>
      <div
        className={`relative aspect-[16/10] overflow-hidden border-b-2 border-edge bg-base ${
          split ? "lg:aspect-auto lg:min-h-[420px] lg:border-b-0 lg:border-r-2" : ""
        }`}
      >
        <Image
          src={pr.image}
          alt={`Tampilan proyek ${pr.name}`}
          fill
          priority={priority}
          sizes={split ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className="object-cover object-top"
        />
      </div>
      <div className={`flex flex-1 flex-col ${split ? "p-6 lg:p-10" : "p-6"}`}>
        <div className="mb-3 flex items-start justify-between gap-3">
          <span className={`${CHIP} bg-sun text-on-accent`}>{pr.status}</span>
          {pr.link ? (
            <ArrowUpRight className="size-6 shrink-0 text-ink" aria-hidden />
          ) : (
            pr.note && <span className="shrink-0 pt-1.5 text-right font-hand text-[1rem] font-bold text-mute">{pr.note}</span>
          )}
        </div>
        <h2 className={`font-marker leading-[1.15] ${feat ? "text-3xl lg:text-4xl" : "text-xl md:text-2xl"}`}>{pr.name}</h2>
        <p className="mt-3 leading-relaxed text-ink">{pr.desc}</p>
        {pr.stack && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {pr.stack.map((t) => (
              <li key={t} className={`${CHIP} bg-panel`}>
                {t}
              </li>
            ))}
          </ul>
        )}
        {pr.badges && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-5">
            {pr.badges.map((b) => (
              <li key={b} className={`${CHIP} bg-lime text-on-accent`}>
                {b}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );

  const cls = `card flex h-full flex-col overflow-hidden ${split ? "lg:grid lg:grid-cols-[1.35fr_1fr]" : ""}`;

  return pr.link ? (
    <a
      href={pr.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`card-lift ${cls}`}
    >
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export default function Proyek() {
  const odd = (PROJECTS.length - 1) % 2 === 1;

  return (
    <>
      <PageHeader label="Proyek" title="Yang sudah" accent="berjalan." decor="a">
        <p>Bagian saya: <mark className="hl">merancang kebutuhan dan alur</mark>, membangun, men-deploy, lalu mengoperasikannya di lingkungan nyata.</p>
      </PageHeader>

      <div>

        <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {PROJECTS.map((pr, i) => {
              const wide = !pr.featured && odd && i === PROJECTS.length - 1;
              return (
                <Reveal
                  key={pr.id}
                  delay={(i % 2) * 0.08}
                  className={pr.featured || wide ? "md:col-span-2" : undefined}
                >
                  <ProjectCard pr={pr} priority={i < 3} wide={wide} />
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <h2 className="mb-8 mt-20 font-marker text-3xl md:text-4xl">Proyek lainnya</h2>
          </Reveal>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {MORE_PROJECTS.map((m, i) => {
              const inner = (
                <>
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <span className={`${CHIP} bg-violet text-on-accent`}>{m.status}</span>
                    {m.link && <ArrowUpRight className="size-6 shrink-0 text-ink" aria-hidden />}
                  </div>
                  <h3 className="font-marker text-xl leading-[1.15] md:text-2xl">{m.name}</h3>
                  <p className="mt-3 leading-relaxed text-ink">{m.desc}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                    {m.stack.map((t) => (
                      <li key={t} className={CHIP}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </>
              );
              const cls = "card flex h-full flex-col p-6";
              return (
                <li key={m.id}>
                  <Reveal delay={(i % 2) * 0.08} className="h-full">
                    {m.link ? (
                      <a
                        href={m.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${m.name} (buka tautan jurnal)`}
                        className={`card-lift ${cls}`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
