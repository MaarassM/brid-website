import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("hero");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <p className="text-sm font-light text-brand-turquoise tracking-widest uppercase">{t("eyebrow")}</p>
      <h1 className="text-5xl font-semibold tracking-tight">
        {t("title1")} <span className="text-brand-turquoise">{t("title2")}</span>
      </h1>
      <p className="text-lg font-light text-zinc-400">{t("subtitle")}</p>
    </div>
  );
}
