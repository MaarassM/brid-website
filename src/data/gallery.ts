export type GalleryCategory = "all" | "construction" | "plumbing" | "prefab" | "investments";

export type GalleryItem = {
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "all">;
  featured?: boolean;
  title?: string;
  description?: string;
};

export const galleryItems: GalleryItem[] = [
  // Investments (featured)
  { src: "/images/gallery/zeppelin.jpg", alt: "Beach Bar Zeppelin", category: "investments", featured: true, title: "Beach Bar Zeppelin", description: "Pula — vlastita investicija" },
  { src: "/images/gallery/monvi.jpg", alt: "Monvi Entertainment Centar", category: "investments", featured: true, title: "Monvi Entertainment Centar", description: "Rovinj — vlastita investicija (2003–2012)" },
  { src: "/images/gallery/mtv.jpg", alt: "MTV Summercamp", category: "investments", featured: true, title: "MTV Summercamp", description: "Organizacija — vlastita investicija" },
  // Construction
  { src: "/images/gallery/construction-1.jpg", alt: "Građevinski radovi 1", category: "construction" },
  { src: "/images/gallery/construction-2.jpg", alt: "Građevinski radovi 2", category: "construction" },
  { src: "/images/gallery/construction-3.jpg", alt: "Građevinski radovi 3", category: "construction" },
  { src: "/images/gallery/construction-4.jpg", alt: "Građevinski radovi 4", category: "construction" },
  { src: "/images/gallery/construction-5.jpg", alt: "Građevinski radovi 5", category: "construction" },
  { src: "/images/gallery/construction-6.jpg", alt: "Građevinski radovi 6", category: "construction" },
  // Plumbing
  { src: "/images/gallery/plumbing-1.jpg", alt: "Vodoinstalacije 1", category: "plumbing" },
  { src: "/images/gallery/plumbing-2.jpg", alt: "Vodoinstalacije 2", category: "plumbing" },
  { src: "/images/gallery/plumbing-3.jpg", alt: "Vodoinstalacije 3", category: "plumbing" },
  { src: "/images/gallery/plumbing-4.jpg", alt: "Vodoinstalacije 4", category: "plumbing" },
  { src: "/images/gallery/plumbing-5.jpg", alt: "Vodoinstalacije 5", category: "plumbing" },
  // Prefab
  { src: "/images/gallery/prefab-1.jpg", alt: "Montažni objekti 1", category: "prefab" },
  { src: "/images/gallery/prefab-2.jpg", alt: "Montažni objekti 2", category: "prefab" },
  { src: "/images/gallery/prefab-3.jpg", alt: "Montažni objekti 3", category: "prefab" },
  { src: "/images/gallery/prefab-4.jpg", alt: "Montažni objekti 4", category: "prefab" },
  { src: "/images/gallery/prefab-5.jpg", alt: "Montažni objekti 5", category: "prefab" },
];
