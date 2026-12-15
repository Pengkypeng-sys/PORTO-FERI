"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { CodeMark, MarkerUnderline, Splat, Star } from "@/components/doodles";
import { FEATURED } from "@/data/home";
import { MORE_PROJECTS, PROJECTS } from "@/data/projects";

function find(id: string) {
  const p = PROJECTS.find((x) => x.id === id);
  if (p) return { name: p.name, image: p.image };
  const m = MORE_PROJECTS.find((x) => x.id === id);
  if (m) return { name: m.name, image: undefined };
  throw new Error(`Proyek tidak ditemukan: ${id}`);
}

export default function ProjectsSection() {
  return (
    <section id="proyek-pilihan" aria-labelledby="proyek-title" className="relative isolate overflow-hidden border-y-2 border-edge bg-panel/60">
      <Splat color="sky" className="absolute -left-14 top-10 -z-10 hidden w-48 md:block" />
      <Star color="violet" className="absolute right-[8%] top-10 -z-10 hidden w-10 md:block" />
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-hand text-2xl font-bold text-violet-ink">Karya terbaru</p>
            <h2 id="proyek-title" className="font-marker text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05]">
              <span className="relative inline-block">
                Proyek Pilihan
                <MarkerUnderline />
              </span>
            </h2>
          </div>
          <Button href="/proyek" variant="outline">
            Lihat semua proyek
            <ArrowUpRight className="size-4" aria-hidden />
          </Button>
        </div>

        <ul className="grid list-none gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {FEATURED.map((f, i) => {
            const p = find(f.id);
            const external = f.href.startsWith("http");
            return (
              <li key={f.id}>
                <Reveal delay={i * 0.08} className="h-full">
                  <Link
                    href={f.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="card card-lift flex h-full flex-col overflow-hidden"
                  >
                    <div className="relative aspect-[16/10] border-b-2 border-edge bg-violet">
                      {p.image ? (
                        <Image
                          src={p.image}
                          alt={`Tampilan proyek ${p.name}`}
                          fill
                          sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 90vw"
                          className="object-cover object-top"
                        />
                      ) : (
                        <div className="grid h-full place-items-center">
                          <CodeMark className="w-20" color="sun" />
                          <span className="sr-only">Proyek Android tanpa tangkapan layar</span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="w-fit rounded-full border-2 border-edge bg-sun px-3 py-1 text-sm font-semibold text-on-accent">
                        {f.category}
                      </span>
                      <h3 className="mt-3 flex items-start justify-between gap-3 font-marker text-xl leading-snug">
                        {p.name}
                        <ArrowUpRight className="mt-1 size-5 shrink-0" aria-label={external ? "Buka di tab baru" : "Lihat di halaman proyek"} />
                      </h3>
                      <p className="mt-2 text-ink">{f.line}</p>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
