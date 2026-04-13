"use client";

import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { scrollToSection } from "@/lib/utils";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const pathname = usePathname();
  const locale = pathname.startsWith("/en") ? "en" : "hr";
  const privacyPath = locale === "hr" ? "/hr/privatnost" : "/en/privacy";

  const serviceLinks = [
    { id: "gradevinski-radovi", label: tNav("construction") },
    { id: "vodoinstalacije", label: tNav("plumbing") },
    { id: "montazni-objekti", label: tNav("prefab") },
    { id: "racunovodstvo", label: tNav("accounting") },
  ];

  const companyLinks = [
    { id: "o-nama", label: t("about") },
    { id: "nasi-radovi", label: t("gallery") },
    { id: "reference", label: t("references") },
    { id: "kontakt", label: t("contact") },
  ];

  return (
    <footer className="bg-brand-dark border-t border-brand-border-dark">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <p className="text-sm font-semibold text-white tracking-wider mb-2">BRID</p>
          <p className="text-xs font-light text-zinc-500 mb-4">{t("tagline")}</p>
          <p className="text-xs font-light text-zinc-500 leading-relaxed">
            Proštinske bune 41, 52100 Pula<br />
            052 545 197<br />
            info@brid.hr
          </p>
        </div>

        {/* Services */}
        <div>
          <p className="text-xs font-medium text-white mb-4">{t("services_title")}</p>
          <div className="flex flex-col gap-2">
            {serviceLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-left text-xs font-light text-zinc-500 hover:text-white transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Company */}
        <div>
          <p className="text-xs font-medium text-white mb-4">{t("company_title")}</p>
          <div className="flex flex-col gap-2">
            {companyLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-left text-xs font-light text-zinc-500 hover:text-white transition-colors"
              >
                {link.label}
              </button>
            ))}
            <a
              href={locale === "hr" ? "/hr/karijere" : "/en/careers"}
              className="text-xs font-light text-zinc-500 hover:text-white transition-colors"
            >
              {t("careers")}
            </a>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-brand-border-dark px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-[11px] font-light text-zinc-600">{t("copyright")}</p>
          <a
            href={privacyPath}
            className="text-[11px] font-light text-zinc-600 hover:text-white transition-colors"
          >
            {t("privacy")}
          </a>
        </div>
      </div>
    </footer>
  );
}
