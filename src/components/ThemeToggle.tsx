"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

// Sumber kebenaran tema adalah class .dark di <html> (diterapkan lebih awal oleh skrip di layout.tsx).
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

/** Ganti tema terang/gelap. Pilihan disimpan di localStorage. */
export default function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Ganti ke tema terang" : "Ganti ke tema gelap"}
      className="grid size-11 place-items-center rounded-xl border-2 border-edge bg-panel transition hover:-translate-y-0.5 hover:shadow-hard"
    >
      {dark ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
    </button>
  );
}
