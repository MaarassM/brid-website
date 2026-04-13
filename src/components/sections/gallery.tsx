"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Lightbox } from "@/components/ui/lightbox";
import { galleryItems, type GalleryCategory } from "@/data/gallery";

const filterKeys: { category: GalleryCategory; labelKey: string }[] = [
  { category: "all", labelKey: "filter_all" },
  { category: "construction", labelKey: "filter_construction" },
  { category: "plumbing", labelKey: "filter_plumbing" },
  { category: "prefab", labelKey: "filter_prefab" },
  { category: "investments", labelKey: "filter_investments" },
];

export function Gallery() {
  const t = useTranslations("gallery");
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeFilter === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="nasi-radovi" className="bg-brand-dark py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="text-2xl md:text-3xl font-medium text-white tracking-tight mb-3">
            {t("title")}
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-sm font-light text-zinc-400 mb-8 max-w-2xl">{t("intro")}</p>
        </ScrollReveal>

        {/* Filter pills */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {filterKeys.map((f) => (
            <button
              key={f.category}
              onClick={() => setActiveFilter(f.category)}
              className={cn(
                "px-4 py-1.5 rounded-[4px] text-xs font-normal border transition-colors",
                activeFilter === f.category
                  ? "bg-brand-turquoise text-brand-dark border-brand-turquoise font-medium"
                  : "text-zinc-400 border-brand-border-dark hover:border-zinc-500"
              )}
            >
              {t(f.labelKey as Parameters<typeof t>[0])}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[2px]">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.src}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "relative cursor-pointer group overflow-hidden",
                  item.featured ? "aspect-[4/3] sm:col-span-2" : "aspect-[4/3]"
                )}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />

                {/* Featured overlay */}
                {item.featured && (
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-[10px] font-medium text-brand-turquoise bg-brand-turquoise/10 border border-brand-turquoise/20 px-2 py-0.5 rounded-sm">
                      {t("investment_label")}
                    </span>
                    <h4 className="text-sm font-medium text-white mt-2">{item.title}</h4>
                    <p className="text-xs font-light text-zinc-400">{item.description}</p>
                  </div>
                )}

                <button
                  onClick={() => setLightboxIndex(i)}
                  className="absolute inset-0"
                  aria-label={`View ${item.alt}`}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)}
          onNext={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
        />
      )}
    </section>
  );
}
