"use client";

import type { IconType } from "react-icons";
import { SiDocker, SiFlutter, SiGit, SiMikrotik, SiN8N, SiNestjs, SiNextdotjs, SiPostgresql, SiProxmox, SiTypescript } from "react-icons/si";
import Reveal from "@/components/Reveal";
import { Bolt, MarkerUnderline, Zigzag } from "@/components/doodles";
import { TOOLS } from "@/data/home";

/** Ikon resmi (simple-icons) dengan warna merek; ditaruh di kotak putih supaya terbaca di kedua tema. */
const ICONS: Record<string, { Icon: IconType; color: string }> = {
  TypeScript: { Icon: SiTypescript, color: "#3178c6" },
  "Next.js": { Icon: SiNextdotjs, color: "#000000" },
  NestJS: { Icon: SiNestjs, color: "#e0234e" },
  Flutter: { Icon: SiFlutter, color: "#0553b1" },
  PostgreSQL: { Icon: SiPostgresql, color: "#336791" },
  Docker: { Icon: SiDocker, color: "#1d63ed" },
  Proxmox: { Icon: SiProxmox, color: "#c25800" },
  MikroTik: { Icon: SiMikrotik, color: "#293239" },
  n8n: { Icon: SiN8N, color: "#c73a62" },
  Git: { Icon: SiGit, color: "#c8381b" },
};

export default function SkillsSection() {
  return (
    <section id="keahlian" aria-labelledby="keahlian-title" className="relative isolate overflow-hidden">
      <Bolt color="sun" className="absolute left-[6%] top-14 -z-10 hidden w-10 -rotate-12 md:block" />
      <Zigzag color="violet" className="absolute bottom-10 right-[8%] -z-10 hidden w-28 md:block" />
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <p className="font-hand text-2xl font-bold text-sky-ink">Alat yang saya pakai</p>
        <h2 id="keahlian-title" className="font-marker text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05]">
          <span className="relative inline-block">
            Keahlian Saya
            <MarkerUnderline />
          </span>
        </h2>

        <ul className="mt-14 grid list-none grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {TOOLS.map((name, i) => {
            const { Icon, color } = ICONS[name];
            return (
              <li key={name}>
                <Reveal delay={(i % 5) * 0.06}>
                  <div className="card card-lift flex flex-col items-center gap-3 px-4 py-6">
                    <span className="grid size-16 place-items-center rounded-2xl border-2 border-edge bg-white">
                      <Icon className="size-9" style={{ color }} aria-hidden />
                    </span>
                    <span className="font-semibold">{name}</span>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
