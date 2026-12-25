export type ProjectScreen = {
  title: string;
  desc: string;
  img: string;
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  bg: string;
  fg: string;
  tags: string[];
  desc: string;
  url?: string;
  screens: ProjectScreen[];
};

export const PROJECTS: Project[] = [
  {
    slug: "iakama",
    title: "IAkama",
    type: "Assistant intelligent",
    bg: "#FFD60A",
    fg: "#000000",
    tags: ["React", "Node.js", "IA"],
    desc: "Bienvenue sur votre espace de gestion. Retrouvez ici l’ensemble de vos dossiers en cours, suivez l’avancement de vos démarches en temps réel et téléchargez vos justificatifs en un clic.",
    url: "https://example.com",
    screens: [
      {
        title: "Accueil",
        desc: "Vue d’ensemble de vos dossiers en cours",
        img: "/projects/iakama-1.webp",
      },
      {
        title: "Dossiers",
        desc: "Liste et recherche de toutes vos démarches",
        img: "/projects/iakama-2.webp",
      },
      {
        title: "Suivi",
        desc: "Avancement de chaque démarche en temps réel",
        img: "/projects/iakama-3.webp",
      },
      {
        title: "Documents",
        desc: "Téléchargement des justificatifs en un clic",
        img: "/projects/iakama-4.webp",
      },
      {
        title: "Assistant",
        desc: "Questions et réponses avec l’assistant IA",
        img: "/projects/iakama-5.webp",
      },
    ],
  },
  {
    slug: "vitrine",
    title: "Vitrine",
    type: "Site vitrine",
    bg: "#111111",
    fg: "#FFFFFF",
    tags: ["HTML", "CSS", "JavaScript"],
    desc: "Présentation des services, galerie et formulaire de contact. Léger, lisible sur mobile et facile à mettre à jour.",
    screens: [
      {
        title: "Accueil",
        desc: "Présentation de l’activité et appel à l’action",
        img: "/projects/vitrine-1.webp",
      },
      {
        title: "Services",
        desc: "Détail de chaque service proposé",
        img: "/projects/vitrine-2.webp",
      },
      {
        title: "Galerie",
        desc: "Photos des réalisations",
        img: "/projects/vitrine-3.webp",
      },
      {
        title: "À propos",
        desc: "Histoire et valeurs de l’entreprise",
        img: "/projects/vitrine-4.webp",
      },
      {
        title: "Contact",
        desc: "Formulaire de contact et plan d’accès",
        img: "/projects/vitrine-5.webp",
      },
    ],
  },
  {
    slug: "gestock",
    title: "Gestock",
    type: "Suivi de stock",
    bg: "#2E5BFF",
    fg: "#FFFFFF",
    tags: ["React", "Node.js"],
    desc: "Enregistrement des entrées et des sorties, avec une alerte quand un produit vient à manquer.",
    screens: [
      {
        title: "Tableau de bord",
        desc: "Niveaux de stock et alertes du jour",
        img: "/projects/gestock-1.webp",
      },
      {
        title: "Produits",
        desc: "Liste des produits et recherche",
        img: "/projects/gestock-2.webp",
      },
      {
        title: "Entrées",
        desc: "Enregistrer les produits reçus",
        img: "/projects/gestock-3.webp",
      },
      {
        title: "Sorties",
        desc: "Enregistrer les ventes et les sorties",
        img: "/projects/gestock-4.webp",
      },
      {
        title: "Alertes",
        desc: "Produits proches de la rupture",
        img: "/projects/gestock-5.webp",
      },
    ],
  },
  {
    slug: "mada-shop",
    title: "Mada Shop",
    type: "Boutique en ligne",
    bg: "#FF6B1A",
    fg: "#000000",
    tags: ["HTML", "CSS", "API REST"],
    desc: "Catalogue, panier et récapitulatif de commande. Les produits sont chargés depuis une API REST.",
    screens: [
      {
        title: "Accueil",
        desc: "Produits à la une et catégories",
        img: "/projects/mada-shop-1.webp",
      },
      {
        title: "Catalogue",
        desc: "Filtres et liste des produits",
        img: "/projects/mada-shop-2.webp",
      },
      {
        title: "Produit",
        desc: "Photos, prix et description",
        img: "/projects/mada-shop-3.webp",
      },
      {
        title: "Panier",
        desc: "Quantités et total de la commande",
        img: "/projects/mada-shop-4.webp",
      },
      {
        title: "Récapitulatif",
        desc: "Vérification avant validation",
        img: "/projects/mada-shop-5.webp",
      },
    ],
  },
  {
    slug: "dashboard",
    title: "Dashboard",
    type: "Tableau de bord",
    bg: "#7C3AED",
    fg: "#FFFFFF",
    tags: ["React", "SQL"],
    desc: "Des graphiques clairs rassemblent les chiffres d’une activité, avec des filtres par période.",
    screens: [
      {
        title: "Accueil",
        desc: "Les chiffres clés en un coup d’œil",
        img: "/projects/dashboard-1.webp",
      },
      {
        title: "Ventes",
        desc: "Évolution sur la période choisie",
        img: "/projects/dashboard-2.webp",
      },
      {
        title: "Clients",
        desc: "Répartition et nouveaux clients",
        img: "/projects/dashboard-3.webp",
      },
      {
        title: "Filtres",
        desc: "Choix de la période et des critères",
        img: "/projects/dashboard-4.webp",
      },
      {
        title: "Export",
        desc: "Téléchargement des rapports",
        img: "/projects/dashboard-5.webp",
      },
    ],
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    type: "Ce site",
    bg: "#FFFFFF",
    fg: "#000000",
    tags: ["HTML", "CSS", "JavaScript"],
    desc: "Une scène animée au défilement pour présenter mon travail simplement.",
    url: "#top",
    screens: [
      {
        title: "Accueil",
        desc: "Présentation animée au défilement",
        img: "/projects/portfolio-1.webp",
      },
      {
        title: "Profil",
        desc: "Photo et coordonnées en cartes",
        img: "/projects/portfolio-2.webp",
      },
      {
        title: "Compétences",
        desc: "Bandes défilantes manipulables",
        img: "/projects/portfolio-3.webp",
      },
      {
        title: "Services",
        desc: "Accordéon des prestations",
        img: "/projects/portfolio-4.webp",
      },
      {
        title: "Projets",
        desc: "Écrans empilés aux couleurs de chaque logo",
        img: "/projects/portfolio-5.webp",
      },
    ],
  },
];

export const PROJECT_CTA = {
  title: "Nouveau projet",
  type: "Et le prochain ?",
  bg: "#FF0000",
  fg: "#000000",
  desc: "Une idée, un site à créer, une application à lancer ? Parlons-en : votre projet pourrait être le prochain de cette liste.",
  ctaHref: "#contact",
  ctaLabel: "Me contacter",
} as const;
