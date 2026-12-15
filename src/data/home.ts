export const HERO_TAGS = ["TypeScript", "Next.js", "NestJS", "Flutter", "PostgreSQL"];

/** Empat proyek pilihan. `id` merujuk ke PROJECTS / MORE_PROJECTS; teks diambil dari data tersebut. */
export const FEATURED = [
  { id: "lms", category: "Web App · Sistem Sekolah", line: "Presensi, nilai, rapor, dan SPP untuk ±600 siswa.", href: "/proyek" },
  { id: "osis", category: "Web App · E-Voting", line: "Pemilihan ketua OSIS dengan kode pemilih sekali pakai.", href: "https://voting.smpialfakhir.sch.id" },
  { id: "miuh1", category: "Dashboard · Pembayaran", line: "SPP, PPDB, cicilan, kuitansi, dan laporan Excel.", href: "https://miuh1.vercel.app" },
  { id: "samaqu", category: "Android · Keyboard CS", line: "Keyboard berisi template chat dan cek ongkir untuk admin CS.", href: "/proyek" },
] as const;

export const TOOLS = ["TypeScript", "Next.js", "NestJS", "Flutter", "PostgreSQL", "Docker", "Proxmox", "MikroTik", "n8n", "Git"];

/** Hanya tiga angka ini: ±600 siswa dan 22 container dari experience.ts, freelance sejak 2020 dari pengalaman. */
export const STATS = [
  { value: "±600", label: "siswa pengguna", icon: "users" },
  { value: "22", label: "container Docker", icon: "container" },
  { value: "2020", label: "freelance sejak", icon: "briefcase" },
] as const;

export const TAGLINE = "Desain. Bangun. Cipta. Tumbuh.";
