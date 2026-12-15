"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mouse } from "lucide-react";
import Button from "@/components/Button";
import HeroCharacter from "@/components/HeroCharacter";
import { CodeMark, MarkerUnderline, Splat, Zigzag } from "@/components/doodles";
import { HERO_TAGS } from "@/data/home";
import { SITE } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;
const DOT = ["bg-lime", "bg-violet", "bg-sky", "bg-sun", "bg-lime"];

const rise = (i: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: 0.15 + i * 0.1, ease: EASE },
});

export default function Hero() {
  const calm = useReducedMotion();
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Cat tumpah di sudut */}
      <Splat color="sky" className="absolute -left-14 -top-16 -z-10 w-32 md:-left-16 md:-top-20 md:w-64" />
      <Splat color="sun" className="absolute -left-56 bottom-[6%] -z-10 hidden w-64 xl:block" />
      <Splat color="violet" className="absolute -right-16 -top-14 -z-10 w-40 md:-right-20 md:w-72" />
      <Splat color="violet" className="absolute -bottom-20 -right-16 -z-10 w-56 md:-bottom-24 md:w-96" />

      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 pb-20 pt-12 md:px-10 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-6 lg:pb-24 lg:pt-8">
        <div>
          <motion.p {...rise(0)} className="font-hand text-3xl font-bold md:text-4xl -rotate-3 origin-left">
            Hei,
          </motion.p>
          <motion.h1
            {...rise(1)}
            id="hero-title"
            className="whitespace-nowrap font-marker text-[clamp(3.5rem,9vw,8.5rem)] leading-[1.05]"
          >
            Saya{" "}
            <span className="relative inline-block">
              FERI
              <MarkerUnderline />
            </span>
          </motion.h1>
          <motion.p {...rise(2)} className="mt-6 text-xl font-semibold text-sky-ink md:text-2xl">
            Full Stack Developer
          </motion.p>
          <motion.p {...rise(3)} className="mt-3 max-w-md text-lg text-ink">
            Saya membuat <mark className="hl">sistem sekolah</mark> dari database sampai aplikasi Android.
          </motion.p>

          <motion.ul {...rise(4)} className="mt-6 flex max-w-xl list-none flex-wrap gap-2.5">
            {HERO_TAGS.map((t, i) => (
              <li key={t} className="flex items-center gap-2 rounded-full border-2 border-edge bg-panel px-3.5 py-1.5 text-sm font-medium">
                <span aria-hidden className={`size-2.5 rounded-full border border-edge ${DOT[i % DOT.length]}`} />
                {t}
              </li>
            ))}
          </motion.ul>

          <motion.div {...rise(5)} className="mt-8 flex flex-wrap gap-3">
            <Button href="/proyek">Lihat Karya</Button>
            <Button href={SITE.cvUrl} download="CV_Feriman_FullStack_Developer.pdf" variant="outline">
              Unduh CV
            </Button>
          </motion.div>
        </div>

        <div className="relative">
          <HeroCharacter />

          {/* Catatan tulisan tangan di pinggir */}
          <div className="absolute -top-2 left-0 hidden -rotate-6 md:block lg:-left-6">
            <p className="font-hand text-lg font-bold leading-snug text-violet-ink">
              Kreatif
              <br />
              Pemecah masalah
              <br />
              Selalu belajar
            </p>
            <Zigzag className="mt-1 w-24" delay={1.4} />
          </div>
          <div className="absolute -bottom-12 left-0 hidden -rotate-3 md:block">
            <p className="font-hand text-xl font-bold text-lime-ink">
              Ide jadi kenyataan
              <CodeMark className="ml-2 inline-block w-12 align-middle" delay={2.2} />
            </p>
          </div>
        </div>
      </div>

      {/* Indikator scroll */}
      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-sm font-medium uppercase tracking-[0.2em] text-mute lg:flex">
        <motion.span
          animate={calm ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        >
          <Mouse className="size-6" />
        </motion.span>
        Scroll
      </div>
    </section>
  );
}
