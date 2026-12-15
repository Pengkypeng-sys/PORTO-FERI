<div align="center">

<img src="public/brand/feri-mark-192.png" alt="Logo Feriman" width="96" height="96" />

# Feriman — Portofolio

**Full Stack Developer yang membangun sistem sekolah dari database sampai aplikasi Android.**

Situs portofolio bergaya doodle neon, dengan tema gelap dan terang, serta dua versi CV (PDF) yang dibuat dari data yang sama.

[**porto-feri.vercel.app**](https://porto-feri.vercel.app) · [Unduh CV](public/CV_Feriman_FullStack_Developer.pdf)

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-black?logo=framer)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)

</div>

<p align="center">
  <img src="docs/screenshots/hero-gelap.webp" alt="Beranda dalam tema gelap" width="100%" />
</p>

## Tampilan

| Tema terang | Mobile (390px) |
|---|---|
| <img src="docs/screenshots/hero-terang.webp" alt="Beranda dalam tema terang" /> | <img src="docs/screenshots/mobile.webp" alt="Beranda di layar ponsel" width="240" /> |

<p align="center">
  <img src="docs/screenshots/proyek.webp" alt="Halaman Proyek" width="100%" />
</p>

## Fitur

- **Beranda satu halaman:** hero dengan foto stiker, proyek pilihan, keahlian, tentang saya, ajakan kerja bareng, dan footer.
- **Lima halaman dalam:** Profil, Proyek, Keahlian, Pendidikan, dan Kontak, dengan kepala halaman, kartu, dan dekorasi yang seragam.
- **Tema gelap (bawaan) dan terang** lewat tombol di header. Pilihan disimpan di `localStorage` dan diterapkan sebelum cat pertama, jadi tidak berkedip.
- **Gaya doodle:** cat tumpah, doodle SVG yang tergambar saat muncul, garis bawah spidol, dan sorotan kata kunci. Semua dekorasi `aria-hidden` dan mati saat `prefers-reduced-motion`.
- **Dua CV A4 satu halaman** (Full Stack dan IT Infrastructure) yang dirender dari data situs lalu dicetak ke PDF.
- **Open Graph image, favicon, dan apple-touch-icon** memakai logo "F".
- **Aksesibel:** kontras teks minimal 4,5:1 di kedua tema, tombol dan tautan berupa elemen asli, target sentuh minimal 44px, dan alt text pada gambar penting.

## Teknologi

| Bagian | Yang dipakai |
|---|---|
| Framework | Next.js (App Router), React 19, TypeScript |
| Gaya | Tailwind CSS 4 dengan token warna di `src/app/globals.css` |
| Animasi | Framer Motion (`MotionConfig reducedMotion="user"`) |
| Font | Permanent Marker, Kalam, Outfit lewat `next/font` |
| Ikon | lucide-react dan simple-icons (`react-icons/si`) |
| PDF CV | Chrome headless (`--print-to-pdf`) |
| Deploy | Vercel |

## Mulai cepat

Butuh Node 20.9 atau lebih baru.

```bash
git clone https://github.com/Pengkypeng-sys/PORTO-FERI.git
cd PORTO-FERI
npm install
npm run dev        # http://localhost:3000
```

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm run build` | Build produksi |
| `npm start` | Menjalankan hasil build |
| `npm run lint` | ESLint |
| `npm run cv` | Membuat ulang kedua PDF CV (lihat bagian CV) |

## Struktur

```text
src/
├─ app/
│  ├─ page.tsx               beranda
│  ├─ profil/ proyek/ skills/ pendidikan/ kontak/
│  ├─ cv/                    CV Full Stack (/cv) dan CV Infrastruktur (/cv/infra, noindex)
│  ├─ opengraph-image.tsx    gambar Open Graph 1200×630
│  ├─ favicon.ico icon.png apple-icon.png
│  ├─ globals.css            token tema, tombol, kartu, sorotan
│  └─ layout.tsx             font, skrip tema, header, footer
├─ components/
│  ├─ Navbar Footer Logo ThemeToggle
│  ├─ Hero HeroCharacter     hero dan karakter (mudah diganti ilustrasi)
│  ├─ PageHeader Button Reveal MotionProvider
│  ├─ doodles.tsx            Splat, MarkerUnderline, Star, Bolt, Crown, ...
│  └─ home/                  seksi beranda
└─ data/                     semua teks situs dan CV
public/
├─ brand/                    logo "F" (512, 192, 64, 32 px)
├─ foto/                     feri-hero.png, feri-berdiri.png (tanpa latar)
├─ projects/                 tangkapan layar proyek
└─ *.pdf                     hasil CV
docs/screenshots/            gambar untuk README
scripts/build-cv.mjs         pembuat PDF CV
```

## Mengubah isi

Hampir semua teks ada di `src/data/`, tanpa perlu menyentuh komponen:

| File | Isi |
|---|---|
| `site.ts` | Email, lokasi, status, akun sosial, tombol WhatsApp, dan URL CV (`cvUrl`) |
| `nav.ts` | Menu navigasi |
| `home.ts` | Tag hero, empat proyek pilihan, daftar alat, tiga angka statistik, dan tagline footer |
| `projects.ts` | Daftar proyek, stack, badge, dan catatan untuk proyek tanpa tautan publik |
| `skills.ts` | Keahlian inti dan pendukung |
| `experience.ts` | Riwayat pengalaman (halaman Profil dan CV Full Stack) |
| `education.ts` | Organisasi dan sertifikat pelatihan |
| `cv.ts` | Isi dua varian CV |

Teks halaman Profil, Pendidikan, dan Kontak ada langsung di `src/app/<halaman>/page.tsx`.

## Tema dan desain

- **Token** ada di `src/app/globals.css`: variabel di `:root` untuk tema terang, di `.dark` untuk tema gelap. Tema gelap dipasang sejak HTML dari server; skrip kecil di `layout.tsx` menghapusnya bila pengunjung memilih terang.
- **Warna teks:** judul memakai `text-title`, isi `text-ink`, pendukung `text-mute`. Warna aksen untuk teks lewat `text-lime-ink`, `text-violet-ink`, dan `text-sky-ink`. Warna isi `bg-lime`, `bg-violet`, `bg-sky`, dan `bg-sun` selalu diberi teks `text-on-accent`.
- **Jangan pakai `text-base` untuk ukuran font.** Token `base` adalah warna latar, jadi `text-base` di sini menjadi warna teks. Pakai `text-[1rem]`.
- **Komponen bersama:** `PageHeader` (judul spidol + cat tumpah + doodle), `Button` (`primary`, `violet`, `outline`), kelas `card` dan `card-lift`, serta `.hl` untuk menyorot satu atau dua kata kunci.
- **Mengganti karakter hero:** ubah konstanta `CHARACTER` di `src/components/HeroCharacter.tsx`.

## CV (PDF)

Dua varian dirender dari halaman `/cv` dan `/cv/infra`, lalu dicetak menjadi PDF A4 satu halaman:

| Varian | Halaman | File PDF |
|---|---|---|
| Full Stack Developer | `/cv` | `public/CV_Feriman_FullStack_Developer.pdf` |
| IT Infrastructure & Network | `/cv/infra` | `public/CV_Feriman_IT_Infrastructure.pdf` |

`public/cv-feriman.pdf` adalah salinan versi Full Stack agar tautan lama tetap berfungsi. Tombol "Unduh CV" di situs menunjuk ke versi Full Stack. Versi Infrastruktur sengaja tidak ditautkan dan dikirim manual untuk lowongan yang relevan.

> **Catatan:** per 15 Desember 2026 ketiga PDF di `public/` memakai desain CV baru (foto, QR portofolio, bagian "Sekilas Angka"), bukan hasil `npm run cv`. Halaman `/cv` dan `/cv/infra` masih berdesain lama, jadi menjalankan `npm run cv` akan menimpa PDF baru dengan tampilan lama. Simpan salinan PDF baru sebelum menjalankannya, atau samakan dulu desain halaman `/cv`.

### Membuat ulang PDF

```bash
npm run cv
```

Script akan build, menjalankan server sementara, mencetak kedua PDF, lalu selalu mematikan servernya, termasuk saat terjadi error. Script berhenti dengan pesan jelas jika port 4173 sudah terpakai (ubah dengan `CV_PORT`). Butuh Google Chrome, atau set `CHROME_BIN`. Setelah mencetak, cek bahwa kedua PDF tetap satu halaman.

### Data pribadi

Nomor HP, tanggal lahir, dan status pernikahan hanya boleh muncul di PDF, tidak di halaman situs mana pun. Ketiganya tidak disimpan di data situs, tetapi dibaca script dari `scripts/cv-private.json` (sudah di-`.gitignore`) lalu diteruskan lewat query saat dicetak.

```bash
cp scripts/cv-private.example.json scripts/cv-private.json
# isi tel, dob, dan status, lalu jalankan npm run cv
```

Alternatifnya, set environment variable `CV_PHONE`, `CV_DOB`, dan `CV_STATUS`. Tanpa salah satunya script berhenti dengan pesan error.

## Deploy

Cocok untuk Vercel: hubungkan repositori, tanpa konfigurasi tambahan. Vercel menyuntikkan `VERCEL_PROJECT_PRODUCTION_URL`, yang dipakai untuk `metadataBase` dan Open Graph. File PDF di `public/` ikut ter-deploy, jadi jalankan `npm run cv` dan commit hasilnya sebelum push jika isi CV berubah.

## Hak cipta

Teks, foto, dan logo di repositori ini milik Feriman.
