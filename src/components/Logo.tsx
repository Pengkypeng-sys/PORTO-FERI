import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  /** Tampilkan teks "FULL STACK DEVELOPER" di sebelah logo (header). */
  subtitle?: boolean;
  /** md: 30px (mobile) / 36px (desktop), untuk header. lg: 40px, untuk footer. */
  size?: "md" | "lg";
  /** Logo di header dimuat lebih awal. */
  priority?: boolean;
  onClick?: () => void;
}

/**
 * Logo "F" bergradasi oranye-biru. Seluruh area logo adalah tautan ke "/".
 * Ukuran kotak logo tetap di kedua tema (padding 4px selalu ada); lencana putih hanya terlihat di mode gelap
 * supaya biru tuanya terbaca di latar #0b0b12.
 */
export default function Logo({ subtitle = false, size = "md", priority = false, onClick }: LogoProps) {
  const box = size === "lg" ? "size-10" : "size-[30px] md:size-9";
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Feriman, Full Stack Developer, beranda"
      className="group inline-flex min-h-11 items-center gap-3 text-title"
    >
      <span
        className="rounded-xl p-1 transition-transform duration-150 group-hover:-rotate-[4deg] group-focus-visible:-rotate-[4deg] motion-reduce:transition-none motion-reduce:group-hover:rotate-0 dark:bg-white"
      >
        <Image src="/brand/feri-mark-192.png" alt="Logo Feriman" width={36} height={36} priority={priority} className={`block ${box}`} />
      </span>
      {subtitle && (
        <span className="text-sm font-medium uppercase leading-tight tracking-[0.1em] text-mute sm:whitespace-nowrap sm:tracking-[0.12em]">
          Full Stack Developer
        </span>
      )}
    </Link>
  );
}
