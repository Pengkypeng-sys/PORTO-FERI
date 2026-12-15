"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";

/** Warna goresan doodle: variabel CSS tema (globals.css), jadi ikut berganti terang/gelap. */
export const NEON = { lime: "var(--doodle-lime)", violet: "var(--doodle-violet)", sky: "var(--doodle-sky)", sun: "var(--doodle-sun)" } as const;
export type NeonColor = keyof typeof NEON;

interface DoodleProps {
  className?: string;
  color?: NeonColor;
  /** Detik tunda sebelum mulai tergambar. */
  delay?: number;
}

/** Goresan yang tergambar (stroke-dashoffset lewat pathLength) saat masuk layar. Statis bila reduced motion. */
function Draw({ d, delay = 0, duration = 0.9, fill }: { d: string; delay?: number; duration?: number; fill?: string }) {
  const calm = useReducedMotion();
  return (
    <motion.path
      d={d}
      fill={fill ?? "none"}
      initial={calm ? false : { pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration, delay, ease: "easeInOut" }}
    />
  );
}

function Svg({ viewBox, className, color = "lime", children }: { viewBox: string; className?: string; color?: NeonColor; children: ReactNode }) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      fill="none"
      stroke={NEON[color]}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function Star({ className, color = "sun", delay }: DoodleProps) {
  return (
    <Svg viewBox="0 0 60 60" className={className} color={color}>
      <Draw d="M30 6 L36 23 L54 24 L40 35 L45 53 L30 43 L15 53 L20 35 L6 24 L24 23 Z" delay={delay} />
    </Svg>
  );
}

export function Bolt({ className, color = "sun", delay }: DoodleProps) {
  return (
    <Svg viewBox="0 0 50 80" className={className} color={color}>
      <Draw d="M30 4 L8 44 L24 44 L18 76 L42 32 L26 32 Z" delay={delay} />
    </Svg>
  );
}

export function Crown({ className, color = "sun", delay }: DoodleProps) {
  return (
    <Svg viewBox="0 0 80 60" className={className} color={color}>
      <Draw d="M8 48 L4 14 L24 30 L40 8 L56 30 L76 14 L72 48 Z" delay={delay} />
      <Draw d="M10 54 L70 54" delay={(delay ?? 0) + 0.5} duration={0.4} />
    </Svg>
  );
}

export function Arrow({ className, color = "lime", delay }: DoodleProps) {
  return (
    <Svg viewBox="0 0 120 70" className={className} color={color}>
      <Draw d="M6 52 C 30 8, 70 6, 108 34" delay={delay} />
      <Draw d="M88 28 L110 36 L98 56" delay={(delay ?? 0) + 0.7} duration={0.4} />
    </Svg>
  );
}

export function Zigzag({ className, color = "sky", delay }: DoodleProps) {
  return (
    <Svg viewBox="0 0 120 30" className={className} color={color}>
      <Draw d="M4 22 L22 6 L40 22 L58 6 L76 22 L94 6 L112 22" delay={delay} />
    </Svg>
  );
}

export function CodeMark({ className, color = "lime", delay }: DoodleProps) {
  return (
    <Svg viewBox="0 0 100 50" className={className} color={color}>
      <Draw d="M26 10 L6 25 L26 40" delay={delay} duration={0.5} />
      <Draw d="M42 42 L58 8" delay={(delay ?? 0) + 0.3} duration={0.4} />
      <Draw d="M74 10 L94 25 L74 40" delay={(delay ?? 0) + 0.5} duration={0.5} />
    </Svg>
  );
}

export function Peace({ className, color = "lime", delay }: DoodleProps) {
  return (
    <Svg viewBox="0 0 80 80" className={className} color={color}>
      <Draw d="M40 6 a34 34 0 1 0 0.01 0 Z" delay={delay} duration={1.1} />
      <Draw d="M40 6 L40 74" delay={(delay ?? 0) + 0.6} duration={0.4} />
      <Draw d="M40 42 L16 66" delay={(delay ?? 0) + 0.8} duration={0.4} />
      <Draw d="M40 42 L64 66" delay={(delay ?? 0) + 0.9} duration={0.4} />
    </Svg>
  );
}

/** Garis bawah spidol hijau limau yang memanjang (di tema terang diberi tepi gelap). Letakkan di dalam wadah `relative`. */
export function MarkerUnderline({ className = "" }: { className?: string }) {
  const calm = useReducedMotion();
  const d = "M6 14 C 60 4, 110 20, 160 10 S 260 6, 294 12";
  const anim = {
    initial: calm ? (false as const) : { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true },
  };
  return (
    <svg
      viewBox="0 0 300 24"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 -bottom-3 h-4 w-full ${className}`}
      fill="none"
      strokeLinecap="round"
      aria-hidden
      focusable="false"
    >
      <motion.path d={d} stroke="var(--underline-edge)" strokeWidth={13} vectorEffect="non-scaling-stroke" {...anim} transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }} />
      <motion.path d={d} stroke="#b6ff2e" strokeWidth={8} vectorEffect="non-scaling-stroke" {...anim} transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }} />
    </svg>
  );
}

/** Cat tumpah: bercak organik dengan tetesan. Satu bentuk, warna dan rotasi bebas. */
export function Splat({ className = "", color = "violet" }: { className?: string; color?: NeonColor }) {
  const calm = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 240 240"
      className={className}
      fill={`var(--splat-${color})`}
      aria-hidden
      focusable="false"
      initial={calm ? false : { scale: 0.6, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <g style={{ opacity: "var(--splat-opacity)" }}>
        <path d="M52 70 C 30 28, 100 0, 146 20 C 196 6, 236 62, 214 106 C 240 146, 204 214, 150 196 C 122 232, 58 222, 62 170 C 8 160, 6 104, 52 70 Z" />
        <path d="M112 196 C 108 214, 112 232, 124 232 C 136 232, 136 212, 130 196 Z" />
        <circle cx="206" cy="30" r="9" />
        <circle cx="226" cy="150" r="6" />
        <circle cx="22" cy="200" r="7" />
        <circle cx="40" cy="18" r="5" />
      </g>
    </motion.svg>
  );
}

/** Menggeser anak sedikit saat scroll (parallax tipis). `speed` dalam px per 1000px scroll; mati bila reduced motion. */
export function Float({ children, speed = 40, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const calm = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, -speed]);
  return (
    <motion.div style={calm ? undefined : { y }} className={className}>
      {children}
    </motion.div>
  );
}
