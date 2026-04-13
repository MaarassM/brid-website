import { useTranslations } from "next-intl";

export default function PrivacyPage() {
  const t = useTranslations("privacy");

  return (
    <div className="min-h-screen bg-brand-gray pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-2xl md:text-3xl font-medium text-brand-dark tracking-tight mb-8">
          {t("title")}
        </h1>
        <div className="text-sm font-light text-brand-muted leading-relaxed whitespace-pre-line">
          {t("content")}
        </div>
      </div>
    </div>
  );
}
