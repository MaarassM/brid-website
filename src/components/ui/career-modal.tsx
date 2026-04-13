"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";

type Props = {
  position: string;
  positionTitle: string;
  onClose: () => void;
};

export function CareerModal({ position, positionTitle, onClose }: Props) {
  const t = useTranslations("careers");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    formData.append("position", position);

    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full px-3 py-2 border border-brand-border-dark rounded-[4px] bg-brand-anthracite text-sm text-white font-light focus:outline-none focus:border-brand-turquoise transition-colors";

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-brand-dark border border-brand-border-dark rounded-md w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-medium text-white">{t("modal_title")}</h3>
            <p className="text-xs font-light text-zinc-500">{positionTitle}</p>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {status === "success" ? (
          <p className="text-sm font-light text-brand-turquoise py-8 text-center">{t("modal_success")}</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-normal text-zinc-400 mb-1">{t("modal_name")} *</label>
              <input name="name" required className={inputClass} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-normal text-zinc-400 mb-1">{t("modal_email")} *</label>
                <input name="email" type="email" required className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-normal text-zinc-400 mb-1">{t("modal_phone")}</label>
                <input name="phone" type="tel" className={inputClass} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-normal text-zinc-400 mb-1">{t("modal_message")}</label>
              <textarea name="message" rows={3} className={inputClass + " resize-none"} />
            </div>
            <div>
              <label className="block text-xs font-normal text-zinc-400 mb-1">{t("modal_cv")}</label>
              <input
                name="cv"
                type="file"
                accept=".pdf,.doc,.docx"
                className="w-full text-xs text-zinc-400 file:mr-3 file:py-2 file:px-3 file:rounded-[4px] file:border file:border-brand-border-dark file:bg-brand-anthracite file:text-xs file:font-normal file:text-zinc-400 file:cursor-pointer"
              />
            </div>

            <label className="flex items-start gap-2 text-[11px] font-light text-zinc-500 pt-1 cursor-pointer">
              <input type="checkbox" required className="mt-0.5" />
              <span>{t("modal_gdpr")}</span>
            </label>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-brand-turquoise text-brand-dark py-2.5 rounded-[4px] text-sm font-medium hover:bg-brand-turquoise/90 transition-colors disabled:opacity-50"
            >
              {status === "loading" ? "..." : `${t("modal_submit")} →`}
            </button>

            {status === "error" && (
              <p className="text-xs font-light text-red-400 text-center">{t("modal_error")}</p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
