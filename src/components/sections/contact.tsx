"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function Contact() {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      service: formData.get("service") as string,
      message: formData.get("message") as string,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full px-3 py-2 border border-zinc-300 rounded-[4px] bg-white text-sm text-brand-dark font-light focus:outline-none focus:border-brand-turquoise transition-colors";

  return (
    <section id="kontakt" className="bg-brand-gray">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
        {/* Left — info + map */}
        <div className="px-6 py-16 lg:py-24 flex flex-col justify-center">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-medium text-brand-dark tracking-tight mb-3">
              {t("title")}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="text-sm font-light text-brand-muted mb-8">{t("intro")}</p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="space-y-3 mb-8">
              {[
                { icon: "◎", text: t("address") },
                { icon: "☎", text: t("phone") },
                { icon: "✉", text: t("email") },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm font-light text-brand-muted">
                  <span className="w-7 h-7 rounded-[4px] border border-brand-border-light flex items-center justify-center text-brand-turquoise text-xs flex-shrink-0">
                    {item.icon}
                  </span>
                  {item.text}
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Google Maps embed */}
          <ScrollReveal delay={0.3}>
            <div className="rounded-[4px] overflow-hidden border border-brand-border-light h-48">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2838.5!2d13.85!3d44.87!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDUyJzEyLjAiTiAxM8KwNTEnMDAuMCJF!5e0!3m2!1sen!2shr!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="BRID d.o.o. location"
              />
            </div>
          </ScrollReveal>
        </div>

        {/* Right — form */}
        <div className="px-6 py-16 lg:py-24 bg-zinc-100">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-normal text-brand-muted mb-1">{t("form_name")} *</label>
                <input name="name" required className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-normal text-brand-muted mb-1">{t("form_email")} *</label>
                <input name="email" type="email" required className={inputClass} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-normal text-brand-muted mb-1">{t("form_phone")}</label>
                <input name="phone" type="tel" className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-normal text-brand-muted mb-1">{t("form_service")}</label>
                <select name="service" className={inputClass + " appearance-none"}>
                  <option value="">{t("form_service_placeholder")}</option>
                  <option value="construction">{t("form_service_construction")}</option>
                  <option value="plumbing">{t("form_service_plumbing")}</option>
                  <option value="prefab">{t("form_service_prefab")}</option>
                  <option value="accounting">{t("form_service_accounting")}</option>
                  <option value="other">{t("form_service_other")}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-normal text-brand-muted mb-1">{t("form_message")} *</label>
              <textarea
                name="message"
                required
                rows={4}
                placeholder={t("form_message_placeholder")}
                className={inputClass + " resize-none"}
              />
            </div>

            {/* Honeypot — hidden from humans */}
            <input name="website" type="text" className="hidden" tabIndex={-1} autoComplete="off" />

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-brand-turquoise text-brand-dark py-2.5 rounded-[4px] text-sm font-medium hover:bg-brand-turquoise/90 transition-colors disabled:opacity-50"
            >
              {status === "loading" ? "..." : `${t("form_submit")} →`}
            </button>

            <label className="flex items-start gap-2 text-[11px] font-light text-zinc-500 cursor-pointer">
              <input type="checkbox" required className="mt-0.5" />
              <span>{t("form_gdpr")}</span>
            </label>

            {status === "success" && (
              <p className="text-xs font-light text-green-600">{t("form_success")}</p>
            )}
            {status === "error" && (
              <p className="text-xs font-light text-red-500">{t("form_error")}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
