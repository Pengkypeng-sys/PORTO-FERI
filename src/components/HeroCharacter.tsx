"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Bolt, Crown, Float, Splat, Star } from "@/components/doodles";

/* Untuk mengganti dengan ilustrasi kartun: ubah CHARACTER saja (rasio dan alt ikut berubah). */
const CHARACTER = {
  src: "/foto/feri-hero.png",
  width: 597,
  height: 609,
  alt: "Foto Feriman, Full Stack Developer",
};

/** Karakter hero: foto stiker dengan mahkota, petir, bintang, dan balon ucapan. Outline mengikuti tema (--sticker-filter). */
export default function HeroCharacter({ className = "" }: { className?: string }) {
  const calm = useReducedMotion();
  return (
    <div className={`relative mx-auto w-full max-w-[30rem] ${className}`} style={{ aspectRatio: `${CHARACTER.width} / ${CHARACTER.height}` }}>
      <Splat color="violet" className="absolute -bottom-[6%] left-[4%] w-[92%]" />

      <motion.div
        className="absolute inset-0"
        initial={calm ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={CHARACTER.src}
          alt={CHARACTER.alt}
          fill
          priority
          sizes="(min-width: 1024px) 30rem, 80vw"
          className="object-contain object-bottom"
          style={{ filter: "var(--sticker-filter)" }}
        />
      </motion.div>

      <Float speed={30} className="absolute left-[34%] top-[-12%] w-[24%] -rotate-6">
        <Crown className="w-full" delay={1} />
      </Float>
      <Float speed={60} className="absolute -left-[7%] top-[26%] w-[13%] -rotate-12">
        <Bolt className="w-full" delay={1.3} />
      </Float>
      <Float speed={20} className="absolute right-[2%] top-[34%] w-[9%]">
        <Star className="w-full" delay={1.6} />
      </Float>
      <Float speed={50} className="absolute -left-[2%] bottom-[22%] w-[7%]">
        <Star className="w-full" color="lime" delay={1.9} />
      </Float>

      <motion.div
        className="absolute -right-[4%] -top-[6%] hidden w-[46%] sm:block"
        initial={{ rotate: -4 }}
        animate={calm ? { rotate: -4 } : { rotate: [-4, 1, -4] }}
        transition={{ duration: 4, repeat: calm ? 0 : Infinity, ease: "easeInOut" }}
      >
        <p className="relative rounded-2xl border-2 border-edge bg-sky px-4 py-3 text-center font-hand text-[1rem] font-bold leading-tight text-on-accent shadow-hard md:text-lg">
          Ayo bikin sesuatu yang keren!
          <span aria-hidden className="absolute -bottom-[9px] left-8 size-4 rotate-45 border-b-2 border-r-2 border-edge bg-sky" />
        </p>
      </motion.div>
    </div>
  );
}
