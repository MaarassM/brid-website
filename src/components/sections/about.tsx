"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Counter } from "@/components/ui/counter";

export function About() {
  const t = useTranslations("about");

  const stats = [
    { num: 25, suffix: "+", label: t("stat1_label") },
    { num: 200, suffix: "+", label: t("stat2_label") },
    { num: 50, suffix: "+", label: t("stat3_label") },
    { num: 15, suffix: "+", label: t("stat4_label") },
  ];

  return (
    <section id="o-nama" className="bg-brand-gray">
      {/* Split layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
        <div className="px-6 py-16 lg:py-24 flex flex-col justify-center">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-medium text-brand-dark tracking-tight mb-6">
              {t("title")}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="text-sm font-light text-brand-muted leading-relaxed">
              {t("text")}
            </p>
          </ScrollReveal>
        </div>

        <div className="relative min-h-[300px] lg:min-h-0">
          <Image
            src="/images/about.jpg"
            alt="BRID team"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-[1px] bg-brand-border-light border-t border-brand-border-light">
        {stats.map((stat, i) => (
          <div key={i} className="bg-brand-gray px-6 py-8 text-center">
            <p className="text-3xl md:text-4xl font-semibold text-brand-dark tracking-tight">
              <Counter target={stat.num} suffix={stat.suffix} />
            </p>
            <p className="text-xs font-light text-brand-muted mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
