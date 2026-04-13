"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { cn, scrollToSection } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import type { ServiceConfig } from "@/data/services";

type Props = {
  config: ServiceConfig;
};

export function ServiceSection({ config }: Props) {
  const t = useTranslations(`services.${config.translationKey}` as "services.construction");
  const [activeTab, setActiveTab] = useState(0);

  const isDark = config.variant === "dark";
  const items = t.raw("items") as string[];

  return (
    <section
      id={config.id}
      className={cn(
        "py-16 lg:py-24",
        isDark ? "bg-brand-dark" : "bg-brand-gray"
      )}
    >
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <h2
            className={cn(
              "text-2xl md:text-3xl font-medium tracking-tight mb-4",
              isDark ? "text-white" : "text-brand-dark"
            )}
          >
            {t("title")}
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p
            className={cn(
              "text-sm font-light leading-relaxed max-w-2xl mb-8",
              isDark ? "text-zinc-400" : "text-brand-muted"
            )}
          >
            {t("intro")}
          </p>
        </ScrollReveal>

        {/* Tabs (only for prefab) */}
        {config.hasTabs && (
          <ScrollReveal delay={0.15}>
            <div className="flex gap-2 mb-6">
              {([t("tab1"), t("tab2")] as string[]).map((label, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={cn(
                    "text-xs font-medium px-4 py-2 rounded-[4px] transition-colors border",
                    activeTab === i
                      ? "bg-brand-turquoise text-brand-dark border-brand-turquoise"
                      : isDark
                        ? "text-zinc-400 border-brand-border-dark hover:border-zinc-500"
                        : "text-brand-muted border-brand-border-light hover:border-zinc-400"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Service list */}
        <div className="flex flex-col gap-2 mb-8">
          {items.map((item, i) => (
            <ScrollReveal key={i} delay={0.05 * i}>
              <div
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-[4px] border text-sm font-light",
                  isDark
                    ? "text-zinc-300 bg-white/[0.02] border-brand-border-dark"
                    : "text-brand-muted bg-black/[0.02] border-brand-border-light"
                )}
              >
                <span className="w-[5px] h-[5px] rounded-full bg-brand-turquoise flex-shrink-0" />
                {item}
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Why BRID box */}
        <ScrollReveal>
          <div
            className={cn(
              "p-5 rounded-[4px] border mb-8",
              isDark
                ? "bg-brand-turquoise/[0.04] border-brand-turquoise/10"
                : "bg-brand-turquoise/[0.06] border-brand-turquoise/15"
            )}
          >
            <h3 className="text-sm font-medium text-brand-turquoise mb-2">{t("why_title")}</h3>
            <p
              className={cn(
                "text-xs font-light leading-relaxed",
                isDark ? "text-zinc-400" : "text-brand-muted"
              )}
            >
              {t("why_text")}
            </p>
          </div>
        </ScrollReveal>

        {/* CTA */}
        <ScrollReveal>
          <button
            onClick={() => scrollToSection("kontakt")}
            className="inline-flex items-center gap-2 bg-brand-turquoise text-brand-dark px-5 py-2.5 rounded-[4px] text-sm font-medium hover:bg-brand-turquoise/90 transition-colors"
          >
            {t("cta")} <span>→</span>
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}
