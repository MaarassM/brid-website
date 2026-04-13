import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["hr", "en"],
  defaultLocale: "hr",
  pathnames: {
    "/": "/",
    "/karijere": {
      hr: "/karijere",
      en: "/careers",
    },
    "/privatnost": {
      hr: "/privatnost",
      en: "/privacy",
    },
  },
});
