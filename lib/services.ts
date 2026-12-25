export type Service = {
  number: string;
  title: string;
  bullets: string[];
  description: string;
};

export const SERVICES: Service[] = [
  {
    number: "01",
    title: "DÉVELOPPEMENT WEB",
    bullets: [
      "HTML et CSS",
      "JavaScript",
      "React",
      "Mises en page responsive",
      "Accessibilité",
      "Performance",
    ],
    description:
      "Je crée des sites et des applications web rapides et accessibles : un code propre, une mise en page réfléchie et une base facile à maintenir.",
  },
  {
    number: "02",
    title: "UI MOBILE ET ANIMATION",
    bullets: [
      "Reanimated",
      "Gesture Handler",
      "Expo Router",
      "React Navigation",
      "Mode hors ligne (AsyncStorage)",
      "Mises en page responsives",
    ],
    description:
      "Je conçois des interfaces qui se sentent natives : des gestes fluides à 60 images par seconde, des animations utiles et un mode hors ligne pour que l’application reste réactive sans connexion.",
  },
  {
    number: "03",
    title: "BACKEND ET API",
    bullets: [
      "Node.js",
      "API REST",
      "Bases de données",
      "Authentification",
      "Déploiement",
      "Git et GitHub",
    ],
    description:
      "Je construis la partie serveur qui alimente l’interface : des API claires, des données fiables et une mise en ligne simple à faire évoluer.",
  },
  {
    number: "04",
    title: "INTÉGRATION D’IA",
    bullets: [
      "Fonctions assistées par IA",
      "Conception de prompts",
      "Chatbots et assistants",
      "Automatisation",
      "Recherche intelligente",
      "Intégration d’outils",
    ],
    description:
      "J’intègre l’IA là où elle apporte une vraie valeur : assistants, automatisations et fonctions intelligentes qui paraissent naturelles à utiliser.",
  },
];
