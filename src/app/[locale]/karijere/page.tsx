"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { CareerModal } from "@/components/ui/career-modal";

const positions = [
  { key: "position1", id: "gradevinski-radnik" },
  { key: "position2", id: "vodoinstalater" },
  { key: "position3", id: "monter" },
  { key: "position4", id: "racunovodstvo" },
];

export default function CareersPage() {
  const t = useTranslations("careers");
  const [activePosition, setActivePosition] = useState<{ id: string; title: string } | null>(null);

  return (
    <div className="min-h-screen bg-brand-dark pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <h1 className="text-3xl md:text-4xl font-medium text-white tracking-tight mb-4">
            {t("title")}
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-sm font-light text-zinc-400 mb-12 max-w-2xl">{t("intro")}</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-brand-border-dark rounded-md overflow-hidden">
          {positions.map((pos, i) => {
            const title = t(`${pos.key}_title` as Parameters<typeof t>[0]);
            const desc = t(`${pos.key}_desc` as Parameters<typeof t>[0]);
            const tag = t(`${pos.key}_tag` as Parameters<typeof t>[0]);

            return (
              <ScrollReveal key={pos.id} delay={0.1 * i}>
                <div className="bg-brand-dark p-6 h-full flex flex-col">
                  <span className="text-[10px] font-medium text-brand-turquoise bg-brand-turquoise/[0.06] border border-brand-turquoise/10 px-2 py-0.5 rounded-sm w-fit mb-3">
                    {tag}
                  </span>
                  <h3 className="text-sm font-medium text-white mb-2">{title}</h3>
                  <p className="text-xs font-light text-zinc-500 leading-relaxed mb-4 flex-1">{desc}</p>
                  <button
                    onClick={() => setActivePosition({ id: pos.id, title })}
                    className="text-xs font-normal text-brand-turquoise border-b border-brand-turquoise/30 w-fit hover:border-brand-turquoise transition-colors"
                  >
                    {t("apply")} →
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {activePosition && (
        <CareerModal
          position={activePosition.id}
          positionTitle={activePosition.title}
          onClose={() => setActivePosition(null)}
        />
      )}
    </div>
  );
}
