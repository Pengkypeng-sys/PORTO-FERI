"use client";

import Image from "next/image";
import { Briefcase, Container, Users, type LucideIcon } from "lucide-react";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { Crown, MarkerUnderline, Splat, Star } from "@/components/doodles";
import { STATS } from "@/data/home";

const ICON: Record<(typeof STATS)[number]["icon"], LucideIcon> = { users: Users, container: Container, briefcase: Briefcase };

export default function AboutSection() {
  return (
    <section id="tentang" aria-labelledby="tentang-title" className="relative isolate overflow-x-clip border-y-2 border-edge bg-panel/60">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative mx-auto flex w-full max-w-[19rem] justify-center">
          <Splat color="sun" className="absolute -bottom-6 left-1/2 w-[130%] -translate-x-1/2" />
          <Star color="violet" className="absolute -right-4 top-6 w-9" delay={0.8} />
          <Crown color="sun" className="absolute -left-2 top-0 w-14 -rotate-12" delay={1} />
          {/* Tanpa overflow-hidden: foto tidak boleh terpotong. Tinggi dibatasi 80vh, lebar mengikuti rasio. */}
          <Image
            src="/foto/feri-berdiri.png"
            alt="Feriman berdiri dengan jas almamater"
            width={467}
            height={1080}
            className="relative h-[44rem] max-h-[80vh] w-auto"
            style={{ filter: "var(--sticker-filter)" }}
          />
        </div>

        <div>
          <p className="font-hand text-2xl font-bold text-lime-ink">Kenalan dulu</p>
          <h2 id="tentang-title" className="font-marker text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05]">
            <span className="relative inline-block">
              Tentang Saya
              <MarkerUnderline />
            </span>
          </h2>
          <p className="mt-8 max-w-xl text-lg text-ink">
            Saya <mark className="hl">satu-satunya staf IT</mark> di SD &amp; SMP Islam Modern Al-Fakhir, Depok. Sistem sekolahnya saya bangun sendiri, dari LMS sampai
            server tempat semuanya berjalan.
          </p>
          <div className="mt-6">
            <Button href="/profil">Selengkapnya</Button>
          </div>

          <ul className="mt-12 grid list-none gap-5 sm:grid-cols-3">
            {STATS.map((s, i) => {
              const Icon = ICON[s.icon];
              return (
                <li key={s.label}>
                  <Reveal delay={i * 0.08}>
                    <div className="card px-5 py-6">
                      <span className="grid size-11 place-items-center rounded-xl border-2 border-edge bg-lime text-on-accent">
                        <Icon className="size-6" aria-hidden />
                      </span>
                      <p className={`mt-4 font-marker text-5xl leading-none ${["text-lime-ink", "text-violet-ink", "text-sky-ink"][i]}`}>{s.value}</p>
                      <p className="mt-1 text-sm font-medium text-mute">{s.label}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
