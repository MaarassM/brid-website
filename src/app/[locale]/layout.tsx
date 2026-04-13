import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isHr = locale === "hr";

  return {
    title: isHr
      ? "BRID d.o.o. — Građevina, vodoinstalacije, montažni objekti | Pula"
      : "BRID d.o.o. — Construction, Plumbing, Prefab Buildings | Pula",
    description: isHr
      ? "Više od 25 godina iskustva u građevini, vodoinstalacijama i montažnim objektima. Pula, Istra."
      : "Over 25 years of experience in construction, plumbing, and prefab buildings. Pula, Istria.",
    openGraph: {
      title: "BRID d.o.o.",
      description: "We can build it for you.",
      type: "website",
      locale: isHr ? "hr_HR" : "en_US",
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "hr" | "en")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </NextIntlClientProvider>
  );
}
