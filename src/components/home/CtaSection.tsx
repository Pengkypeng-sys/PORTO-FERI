"use client";

import { Mail, MessageCircle } from "lucide-react";
import Button from "@/components/Button";
import { MarkerUnderline, Peace, Splat } from "@/components/doodles";
import { SITE } from "@/data/site";

export default function CtaSection() {
  return (
    <section id="kerja-bareng" aria-labelledby="cta-title" className="relative isolate overflow-hidden">
      <Splat color="violet" className="absolute -bottom-20 -left-16 -z-10 w-52 md:w-72" />
      <Peace color="violet" className="absolute right-[6%] top-1/2 -z-10 hidden w-28 -translate-y-1/2 -rotate-6 md:block lg:w-40" delay={0.4} />
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <h2 id="cta-title" className="font-marker text-[clamp(2.75rem,8vw,6.5rem)] leading-[1.05]">
          <span className="relative inline-block">
            AYO KERJA BARENG!
            <MarkerUnderline />
          </span>
        </h2>
        <p className="mt-10 max-w-xl text-lg text-ink">
          Punya lowongan IT atau proyek? Ceritakan saja, saya balas lewat <mark className="hl">WhatsApp</mark> atau email.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href={SITE.whatsapp.url}>
            <MessageCircle className="size-4" aria-hidden />
            Hubungi Saya
          </Button>
          <Button href={`mailto:${SITE.email}`} variant="outline">
            <Mail className="size-4" aria-hidden />
            {SITE.email}
          </Button>
        </div>
      </div>
    </section>
  );
}
