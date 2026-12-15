import Link from "next/link";
import type { ReactNode } from "react";

/** Gaya tombol ada di globals.css (.btn, .btn-primary, .btn-violet, .btn-outline). */
const VARIANT = {
  /** Aksi utama: hijau limau, teks hitam tebal, glow hijau tipis. */
  primary: "btn-primary",
  /** CTA header: isi ungu, teks hitam. */
  violet: "btn-violet",
  /** Aksi sekunder: outline ungu terang 2px, teks putih. */
  outline: "btn-outline",
};

type Common = { children: ReactNode; variant?: keyof typeof VARIANT; className?: string };
type AsLink = Common & { href: string; download?: string };
type AsButton = Common & { href?: undefined; onClick?: () => void };

/** Tombol/tautan rounded. Tautan internal ("/") memakai next/link; tautan luar dibuka di tab baru. */
export default function Button(props: AsLink | AsButton) {
  const { children, variant = "primary", className = "" } = props;
  const cls = `btn ${VARIANT[variant]} ${className}`;

  if (props.href === undefined) {
    return (
      <button type="button" onClick={props.onClick} className={cls}>
        {children}
      </button>
    );
  }
  if (props.href.startsWith("/")) {
    return (
      <Link href={props.href} download={props.download} className={cls}>
        {children}
      </Link>
    );
  }
  const external = props.href.startsWith("http");
  return (
    <a
      href={props.href}
      download={props.download}
      className={cls}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
