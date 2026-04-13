"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { cn, scrollToSection } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";

export function Navbar() {
  const t = useTranslations("nav");
  const tLang = useTranslations("lang");
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const locale = pathname.startsWith("/en") ? "en" : "hr";
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    if (isHome) {
      scrollToSection(sectionId);
    } else {
      router.push(`/${locale}/#${sectionId}`);
    }
    setServicesOpen(false);
  };

  const switchLocale = () => {
    const newLocale = locale === "hr" ? "en" : "hr";
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
  };

  const careersPath = locale === "hr" ? "/hr/karijere" : "/en/careers";

  const services = [
    { id: "gradevinski-radovi", label: t("construction") },
    { id: "vodoinstalacije", label: t("plumbing") },
    { id: "montazni-objekti", label: t("prefab") },
    { id: "racunovodstvo", label: t("accounting") },
  ];

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-brand-dark/90 backdrop-blur-md border-b border-brand-border-dark"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href={`/${locale}`} className="flex items-center gap-2">
            <div className="w-8 h-8 border-[1.5px] border-brand-turquoise rounded-full flex items-center justify-center">
              <span className="text-brand-turquoise text-sm font-semibold">B</span>
            </div>
            <span className="text-white text-sm font-semibold tracking-wider">BRID</span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-6">
            <button
              onClick={() => handleNavClick("o-nama")}
              className="text-sm font-light text-zinc-400 hover:text-white transition-colors"
            >
              {t("about")}
            </button>

            {/* Services dropdown */}
            <div className="relative">
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                onBlur={() => setTimeout(() => setServicesOpen(false), 150)}
                className="text-sm font-light text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
              >
                {t("services")}
                <svg
                  className={cn("w-3 h-3 transition-transform", servicesOpen && "rotate-180")}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-brand-dark border border-brand-border-dark rounded-[4px] py-1 shadow-lg">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => handleNavClick(service.id)}
                      className="block w-full text-left px-4 py-2 text-sm font-light text-zinc-400 hover:text-white hover:bg-brand-anthracite transition-colors"
                    >
                      {service.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick("nasi-radovi")}
              className="text-sm font-light text-zinc-400 hover:text-white transition-colors"
            >
              {t("gallery")}
            </button>
            <button
              onClick={() => handleNavClick("reference")}
              className="text-sm font-light text-zinc-400 hover:text-white transition-colors"
            >
              {t("references")}
            </button>
            <button
              onClick={() => handleNavClick("kontakt")}
              className="text-sm font-light text-zinc-400 hover:text-white transition-colors"
            >
              {t("contact")}
            </button>

            {/* Careers CTA */}
            <a
              href={careersPath}
              className="text-xs font-medium bg-brand-turquoise text-brand-dark px-4 py-2 rounded-[4px] hover:bg-brand-turquoise/90 transition-colors"
            >
              {t("careers")}
            </a>

            {/* Language toggle */}
            <button
              onClick={switchLocale}
              className="text-xs font-normal text-zinc-500 border border-brand-border-dark px-3 py-1.5 rounded-[4px] hover:border-zinc-500 transition-colors"
            >
              {tLang("hr")} | {tLang("en")}
            </button>
          </div>

          {/* Mobile hamburger */}
          <button className="lg:hidden text-white" onClick={() => setMobileOpen(true)}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onNavClick={handleNavClick}
        onSwitchLocale={switchLocale}
        locale={locale}
        careersPath={careersPath}
      />
    </>
  );
}
