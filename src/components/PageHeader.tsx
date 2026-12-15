"use client";

import type { ReactNode } from "react";
import { Arrow, Bolt, MarkerUnderline, Splat, Star, Zigzag } from "@/components/doodles";

type Decor = "a" | "b" | "c";

interface PageHeaderProps {
  /** Label tulisan tangan di atas judul, mis. "Profil". */
  label: string;
  /** Judul Permanent Marker, putih, dengan garis bawah hijau limau. */
  title: string;
  /** Kata aksen di akhir judul (hijau limau), bukan abu. */
  accent?: string;
  /** Keterangan singkat di bawah judul. */
  children?: ReactNode;
  /** Variasi dekorasi: tiap halaman memakai satu yang berbeda. */
  decor?: Decor;
}

/** Kepala halaman dalam: 1 cat tumpah + 2 doodle di sisi kanan (jauh dari teks). */
export default function PageHeader({ label, title, accent, children, decor = "a" }: PageHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden border-b-2 border-edge">
      {decor === "a" && (
        <>
          <Splat color="sun" className="absolute -right-12 -top-14 -z-10 w-44 md:-right-6 md:w-64" />
          <Star color="violet" className="absolute bottom-8 right-[26%] -z-10 hidden w-9 md:block" />
          <Zigzag color="sky" className="absolute bottom-6 right-[10%] -z-10 hidden w-28 md:block" delay={0.3} />
        </>
      )}
      {decor === "b" && (
        <>
          <Splat color="violet" className="absolute -right-14 -top-16 -z-10 w-44 md:w-60" />
          <Bolt color="sun" className="absolute right-[26%] top-14 -z-10 hidden w-8 rotate-12 md:block" />
          <Star color="lime" className="absolute bottom-8 right-[12%] -z-10 hidden w-9 md:block" delay={0.3} />
        </>
      )}
      {decor === "c" && (
        <>
          <Splat color="sky" className="absolute -right-12 -top-14 -z-10 w-40 md:-bottom-16 md:-right-10 md:top-auto md:w-64" />
          <Star color="sun" className="absolute right-[32%] top-10 -z-10 hidden w-9 md:block" />
          <Arrow color="lime" className="absolute right-[22%] bottom-8 -z-10 hidden w-24 md:block" delay={0.3} />
        </>
      )}
      <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-12 md:px-10 md:pb-16 md:pt-16">
        <p className="font-hand text-2xl font-bold text-violet-ink">{label}</p>
        <h1 className="mt-1 font-marker text-[2.75rem] leading-[1.1] md:text-[clamp(3.5rem,7vw,5.5rem)]">
          <span className="relative inline-block">
            {title}
            {accent && (
              <>
                {" "}
                <span className="text-lime-ink">{accent}</span>
              </>
            )}
            <MarkerUnderline />
          </span>
        </h1>
        {children && <div className="mt-8 max-w-2xl text-lg text-ink">{children}</div>}
      </div>
    </header>
  );
}
