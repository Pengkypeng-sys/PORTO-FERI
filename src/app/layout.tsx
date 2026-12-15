import type { Metadata } from "next";
import { Permanent_Marker, Kalam, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";

const fontMarker = Permanent_Marker({ variable: "--nf-marker", subsets: ["latin"], weight: "400" });
const fontKalam = Kalam({ variable: "--nf-kalam", subsets: ["latin"], weight: ["400", "700"] });
const fontOutfit = Outfit({ variable: "--nf-outfit", subsets: ["latin"] });

// Bawaan: tema gelap (class "dark" sudah ada di SSR). Skrip ini menghapusnya sebelum cat pertama bila pengguna memilih terang.
const THEME_INIT = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}`;
// Vercel menyuntikkan domain produksi; di lokal jatuh ke localhost.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Feriman | Full Stack Developer",
  description: "Portofolio Feriman, Full Stack Developer (TypeScript, Next.js, NestJS, Flutter) yang membangun sistem informasi sekolah dari kode sampai server. Terbuka untuk peluang baru.",
  openGraph: {
    title: "Feriman | Full Stack Developer",
    description: "Portofolio Feriman: Full Stack Developer yang membangun sistem dari kode sampai server.",
    url: "/",
    siteName: "Feriman Portfolio",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Feriman | Full Stack Developer",
    description: "Portofolio Feriman: Full Stack Developer yang membangun sistem dari kode sampai server.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`dark ${fontMarker.variable} ${fontKalam.variable} ${fontOutfit.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className="font-sans bg-base text-ink min-h-screen overflow-x-hidden flex flex-col">
        <MotionProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
