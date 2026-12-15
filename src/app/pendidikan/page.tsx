import Button from "@/components/Button";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { CERTIFICATES } from "@/data/education";

const FACTS = [
  { label: "Periode", value: "2020 – Jan 2025", tone: "text-lime-ink" },
  { label: "IPK", value: "3.29", unit: "/ 4.00", tone: "text-violet-ink" },
  { label: "Proyek Akhir", value: "A", unit: "nilai sempurna", tone: "text-sky-ink" },
];

export default function Pendidikan() {
  return (
    <>
      <PageHeader label="Latar belakang" title="Pendidikan" decor="b">
        Lulusan S1 Teknik Komputer <mark className="hl">Universitas Amikom Yogyakarta</mark>, dengan publikasi ilmiah dan sertifikat pelatihan.
      </PageHeader>

      <section id="pendidikan" className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-14 md:px-10 md:py-16">
        <Reveal>
          <p className="mb-1 -rotate-2 font-hand text-2xl font-bold text-violet-ink">Pendidikan &amp; Publikasi</p>
          <h2 className="font-marker text-[clamp(2rem,4vw,3rem)] leading-tight">
            Studi <span className="text-lime-ink">formal</span>
          </h2>
        </Reveal>

        <Reveal>
          <article className="card">
            <div className="border-b-2 border-edge p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="font-marker text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight">Universitas Amikom Yogyakarta</h3>
                <span className="flex items-center gap-2 rounded-full border-2 border-edge bg-lime px-3 py-1 text-sm font-semibold text-on-accent">
                  <span aria-hidden className="size-2 rounded-full bg-on-accent" />
                  Lulus
                </span>
              </div>
              <p className="mt-2 font-medium text-ink">S1 Teknik Komputer</p>
            </div>
            <dl className="grid grid-cols-1 divide-y-2 divide-edge sm:grid-cols-3 sm:divide-x-2 sm:divide-y-0">
              {FACTS.map((f) => (
                <div key={f.label} className="p-6">
                  <dt className="mb-2 text-sm font-medium text-mute">{f.label}</dt>
                  <dd className={`font-marker text-4xl leading-none ${f.tone}`}>
                    {f.value}
                    {f.unit && <span className="ml-2 font-sans text-sm font-medium text-mute">{f.unit}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal className="h-full">
            <article className="card flex h-full flex-col p-6">
              <span className="w-fit -rotate-1 rounded-full border-2 border-edge bg-sun px-3 py-1 text-sm font-semibold text-on-accent">
                Publikasi Ilmiah · SINTA 3
              </span>
              <h3 className="mt-4 font-marker text-xl leading-snug md:text-2xl">
                Sistem Kontrol Elektronik pada Rumah Pintar dengan Input Suara pada Module Pengenalan Suara V3 Berbasis IoT
              </h3>
              <p className="mt-4 leading-relaxed">
                Rumah pintar yang dikontrol lewat perintah suara dan bot Telegram dari jarak jauh. Pada pengujian dengan suara pemilik, modul berhasil mengenali
                perintah dengan rata-rata <mark className="hl">96,2%</mark>.
              </p>
              <p className="mt-4 text-sm font-medium text-mute">
                Feriman &amp; Banu Santoso · The Indonesian Journal of Computer Science, Vol. 13 No. 5, Okt 2024
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <Button href="https://doi.org/10.33022/ijcs.v13i5.4398">Baca artikel ↗</Button>
                <Button variant="outline" href="http://sinta.kemdiktisaintek.go.id/journals/profile/4997">
                  Jurnal di SINTA ↗
                </Button>
              </div>
            </article>
          </Reveal>

          <Reveal className="h-full">
            <article className="card h-full p-6">
              <h3 className="font-marker text-xl md:text-2xl">Sertifikat Pelatihan</h3>
              <ul className="mt-4 divide-y-2 divide-line">
                {CERTIFICATES.map((c) => (
                  <li key={c.name} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="font-semibold text-title">{c.name}</span>
                      <span className="rounded-full border-2 border-edge px-3 py-0.5 text-sm font-medium text-mute">{c.period}</span>
                    </div>
                    <div className="mt-1 text-sm font-medium text-mute">{c.issuer}</div>
                    {c.detail && <p className="mt-2 leading-relaxed">{c.detail}</p>}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
