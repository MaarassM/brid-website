export type Reference = {
  name: string;
  description: string;
  initials: string;
};

export type ReferenceCategory = {
  labelKey: string;
  items: Reference[];
};

export const referenceCategories: ReferenceCategory[] = [
  {
    labelKey: "cat_public",
    items: [
      { name: "Grad Pula", description: "Montažni sanitarni čvorovi na Hidrobazi", initials: "GP" },
      { name: "Grad Pula", description: "Sanacija vodovodnih instalacija na Gradskom bazenu", initials: "GP" },
      { name: "Grad Rovinj", description: "Organizacija dočeka Nove godine (6 uzastopnih godina)", initials: "GR" },
      { name: "Nacionalni park Brijuni", description: "Izgradnja kompostane i obnova sanitarnih objekata", initials: "NP" },
      { name: "Aglomeracija Pula sjever", description: "Magistralni vodovodni radovi (projekt u tijeku)", initials: "AP" },
    ],
  },
  {
    labelKey: "cat_hospitality",
    items: [
      { name: "Beach Bar Pleme, Rakalj", description: "Montažni objekt dostupan samo pješačkom stazom", initials: "BP" },
      { name: "Pula City Mall — restoran", description: "Kompletna izgradnja od praznog prostora do opremljene kuhinje", initials: "PC" },
      { name: "Beach Bar Zeppelin, Pula", description: "Vlastita investicija", initials: "BZ" },
      { name: "Monvi Entertainment Centar, Rovinj", description: "Vlastita investicija (2003–2012)", initials: "MC" },
    ],
  },
  {
    labelKey: "cat_commercial",
    items: [
      { name: "Studentski centar Pula", description: "Ventilirana fasada", initials: "SC" },
      { name: "Conti Plus", description: "Sanitarni čvorovi", initials: "CP" },
      { name: "Kinema Pub Pula", description: "Sanitarni čvorovi", initials: "KP" },
      { name: "Pekaboo Pula", description: "Sanitarni čvor", initials: "PK" },
      { name: "10 poslovnih prostora, Šijana", description: "Pula", initials: "PP" },
      { name: "Višestambena zgrada, Umag", description: "Sustav centralnog grijanja (~90 stanova)", initials: "VZ" },
    ],
  },
];
