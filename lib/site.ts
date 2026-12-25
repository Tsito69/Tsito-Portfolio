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
  quote:
    " Étudiant en L3 et développeur full stack, je transforme des idées en applications web complètes et fiables avec [Ta Stack, ex: Next.js, TypeScript et Supabase]. Du design de l'interface jusqu'au déploiement, j'aime construire des produits rapides, utiles et bien architecturés.",
} as const;

export type Site = typeof SITE;
