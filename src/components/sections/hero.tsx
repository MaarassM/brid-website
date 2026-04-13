"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { scrollToSection } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const serviceCards = [
  {
    id: "gradevinski-radovi",
    titleKey: "card1_title",
    descKey: "card1_desc",
    icon: "⬡",
  },
  {
    id: "vodoinstalacije",
    titleKey: "card2_title",
    descKey: "card2_desc",
    icon: "◇",
  },
  {
    id: "montazni-objekti",
    titleKey: "card3_title",
    descKey: "card3_desc",
    icon: "△",
  },
  {
    id: "racunovodstvo",
    titleKey: "card4_title",
    descKey: "card4_desc",
    icon: "○",
  },
];

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center"
    >
      {/* Background image + overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero.jpg"
          alt="BRID construction project"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brand-dark/80" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-16 flex-1 flex flex-col justify-center items-center text-center">
        <ScrollReveal>
          <Image
            src="/logo_cyan.png"
            alt="BRID"
            width={180}
            height={72}
            className="h-24 w-auto object-contain mb-8"
            priority
          />
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <p className="text-xs font-medium tracking-[3px] uppercase text-brand-turquoise mb-6">
            {t("eyebrow")}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-4">
            {t("title1")}
            <br />
            <span className="text-brand-turquoise">{t("title2")}</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-base md:text-lg font-light text-zinc-400 max-w-xl mb-8 text-center">
            {t("subtitle")}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <button
            onClick={() => scrollToSection("kontakt")}
            className="inline-flex items-center gap-2 bg-brand-turquoise text-brand-dark px-6 py-3 rounded-[4px] text-sm font-medium hover:bg-brand-turquoise/90 transition-colors w-fit"
          >
            {t("cta")} <span>→</span>
          </button>
        </ScrollReveal>
      </div>

      {/* Service cards at bottom */}
      <div className="max-w-7xl mx-auto px-6 pb-12 w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[1px] bg-brand-border-dark rounded-md overflow-hidden border border-brand-border-dark">
          {serviceCards.map((card, i) => (
            <ScrollReveal key={card.id} delay={0.1 * i}>
              <button
                onClick={() => scrollToSection(card.id)}
                className="bg-brand-anthracite hover:bg-brand-dark transition-colors p-5 text-center w-full h-full"
              >
                <span className="text-xl text-brand-turquoise font-light block mb-2">
                  {card.icon}
                </span>
                <p className="text-sm font-normal text-white">
                  {t(card.titleKey as Parameters<typeof t>[0])}
                </p>
                <p className="text-xs font-light text-zinc-500 mt-1">
                  {t(card.descKey as Parameters<typeof t>[0])}
                </p>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
