export const SITE = {
  name: "Tsitoniaina Rianala",
  firstName: "Tsitoniaina",
  lastName: "Rianala",
  role: "Développeur web",
  city: "Antananarivo, Madagascar",
  email: "contact@exemple.com",
  phone: "+261 34 00 000 00",
  phoneHref: "tel:+261340000000",
  available: true,
  socials: {
    facebook: "#",
    whatsapp: "#",
    instagram: "#",
    youtube: "#",
  },
  cvUrl: "#",
  quote: "Je transforme vos idées|en sites web rapides et soignés.",
} as const;

export type Site = typeof SITE;
