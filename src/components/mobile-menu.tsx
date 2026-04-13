"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

type Props = {
  open: boolean;
  onClose: () => void;
  onNavClick: (id: string) => void;
  onSwitchLocale: () => void;
  locale: string;
  careersPath: string;
};

export function MobileMenu({ open, onClose, onNavClick, onSwitchLocale, locale, careersPath }: Props) {
  const t = useTranslations("nav");

  const handleClick = (id: string) => {
    onNavClick(id);
    onClose();
  };

  const links = [
    { id: "o-nama", label: t("about") },
    { id: "gradevinski-radovi", label: t("construction") },
    { id: "vodoinstalacije", label: t("plumbing") },
    { id: "montazni-objekti", label: t("prefab") },
    { id: "racunovodstvo", label: t("accounting") },
    { id: "nasi-radovi", label: t("gallery") },
    { id: "reference", label: t("references") },
    { id: "kontakt", label: t("contact") },
  ];

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 bg-brand-dark transition-opacity duration-300 lg:hidden",
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}
    >
      <div className="flex items-center justify-between px-6 h-16 border-b border-brand-border-dark">
        <Image src="/logo_cyan.png" alt="BRID" width={100} height={40} className="h-8 w-auto object-contain" />
        <button onClick={onClose} className="text-white">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="flex flex-col px-6 py-8 gap-1">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => handleClick(link.id)}
            className="text-left text-lg font-light text-zinc-400 hover:text-white py-3 border-b border-brand-border-dark transition-colors"
          >
            {link.label}
          </button>
        ))}

        <a
          href={careersPath}
          className="mt-6 text-center text-sm font-medium bg-brand-turquoise text-brand-dark px-4 py-3 rounded-[4px]"
        >
          {t("careers")}
        </a>

        <button
          onClick={() => { onSwitchLocale(); onClose(); }}
          className="mt-3 text-center text-sm font-normal text-zinc-500 border border-brand-border-dark px-4 py-3 rounded-[4px]"
        >
          {locale === "hr" ? "English" : "Hrvatski"}
        </button>
      </div>
    </div>
  );
}
