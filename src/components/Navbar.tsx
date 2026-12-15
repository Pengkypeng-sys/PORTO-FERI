"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Button from "@/components/Button";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { NAV } from "@/data/nav";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-edge bg-base/90 backdrop-blur-md">
      <nav aria-label="Utama" className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
        <Logo subtitle priority onClick={() => setOpen(false)} />

        <ul className="hidden list-none gap-7 lg:flex">
          {NAV.map(({ label, href }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex min-h-11 items-center text-sm font-medium transition-colors hover:text-title ${active ? "text-title" : "text-mute"}`}
                >
                  {label}
                  {active && <span className="absolute inset-x-0 bottom-0 h-[6px] rounded-full border-2 border-edge bg-lime" aria-hidden />}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button href="/kontak" variant="violet" className="!hidden !px-4 !py-2 sm:!inline-flex">
            Ayo Ngobrol
          </Button>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-xl border-2 border-edge bg-panel transition hover:-translate-y-0.5 hover:shadow-hard lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-16 border-b-2 border-edge bg-base px-5 pb-6 lg:hidden"
          >
            <ul className="list-none">
              {NAV.map(({ label, href }) => (
                <li key={href} className="border-b border-line">
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === href ? "page" : undefined}
                    className={`block py-3.5 font-marker text-2xl ${pathname === href ? "text-lime-ink" : "text-ink"}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <Button href="/kontak" variant="violet" className="mt-5 w-full">
              Ayo Ngobrol
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
