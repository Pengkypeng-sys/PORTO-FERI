"use client";

import { MotionConfig } from "framer-motion";

/** Semua animasi transform/layout mati otomatis bila OS meminta prefers-reduced-motion. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
