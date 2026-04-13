export type ServiceConfig = {
  id: string;
  translationKey: string;
  variant: "dark" | "light";
  hasTabs?: boolean;
};

export const services: ServiceConfig[] = [
  {
    id: "gradevinski-radovi",
    translationKey: "construction",
    variant: "dark",
  },
  {
    id: "vodoinstalacije",
    translationKey: "plumbing",
    variant: "light",
  },
  {
    id: "montazni-objekti",
    translationKey: "prefab",
    variant: "dark",
    hasTabs: true,
  },
  {
    id: "racunovodstvo",
    translationKey: "accounting",
    variant: "light",
  },
];
