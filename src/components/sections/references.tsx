"use client";

import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { referenceCategories } from "@/data/references";

export function References() {
  const t = useTranslations("references");

  return (
    <section id="reference" className="bg-[#0f0f12] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="text-2xl md:text-3xl font-medium text-white tracking-tight mb-3">
            {t("title")}
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-sm font-light text-zinc-400 mb-10 max-w-2xl">{t("intro")}</p>
        </ScrollReveal>

        <div className="space-y-10">
          {referenceCategories.map((category, ci) => (
            <ScrollReveal key={ci} delay={0.1 * ci}>
              <div>
                <p className="text-[11px] font-medium tracking-wider uppercase text-brand-turquoise mb-4 pb-3 border-b border-brand-border-dark">
                  {t(category.labelKey as Parameters<typeof t>[0])}
                </p>
                <div className="flex flex-col gap-2">
                  {category.items.map((ref, ri) => (
                    <div
                      key={ri}
                      className="flex items-center gap-3 px-4 py-3 bg-brand-dark border border-brand-border-dark rounded-[4px]"
                    >
                      <div className="w-8 h-8 rounded-[4px] bg-brand-anthracite flex items-center justify-center text-[10px] font-medium text-zinc-500 flex-shrink-0">
                        {ref.initials}
                      </div>
                      <div>
                        <p className="text-sm font-normal text-white">{ref.name}</p>
                        <p className="text-xs font-light text-zinc-500">{ref.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
