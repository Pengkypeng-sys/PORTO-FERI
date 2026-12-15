import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { CORE_SKILLS, SUPPORT_SKILLS } from "@/data/skills";

const CHIP = "rounded-full border-2 border-edge bg-panel px-3 py-1 text-sm font-medium";
const TOP_CHIP = ["bg-lime", "bg-violet", "bg-sky"];

export default function Skills() {
  return (
    <>
      <PageHeader label="Keahlian" title="Yang paling saya" accent="kuasai." decor="b">
        <p>
          Tiga bidang yang <mark className="hl">paling sering saya kerjakan</mark>, dari web dan sistem sampai server dan jaringan.
        </p>
      </PageHeader>

      <div>
        <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16">
          <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-3">
            {CORE_SKILLS.map((sk, i) => (
              <Reveal key={sk.name} delay={i * 0.08} className="h-full">
                <article className="card flex h-full flex-col p-6 md:p-8">
                  <h2 className={`self-start rounded-full border-2 border-edge px-4 py-1.5 font-marker text-xl text-on-accent ${TOP_CHIP[i % TOP_CHIP.length]}`}>
                    {sk.name}
                  </h2>
                  <p className="mt-5 leading-relaxed text-ink">{sk.desc}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                    {sk.tags.map((t) => (
                      <li key={t} className={CHIP}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <h2 className="mb-8 mt-20 font-marker text-3xl md:text-4xl">Keahlian pendukung</h2>
          </Reveal>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {SUPPORT_SKILLS.map((sk, i) => (
              <li key={sk.name}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <article className="card flex h-full flex-col p-6">
                    <h3 className="font-marker text-xl leading-[1.15]">{sk.name}</h3>
                    <p className="mt-2 leading-relaxed text-ink">{sk.desc}</p>
                    <ul className="mt-auto flex flex-wrap gap-2 pt-4">
                      {sk.tags.map((t) => (
                        <li key={t} className={CHIP}>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
