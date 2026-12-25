import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_SC } from "next/font/google";
import Intro from "@/components/ui/Intro";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const noto = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tsitoniaina Rianala – Développeur web à Antananarivo",
  description:
    "Portfolio animé d’un développeur web d’Antananarivo : portrait en polaroïd au fil du scroll, compétences en bandes défilantes, services en accordéon, projets empilés et contact.",
  authors: [{ name: "Tsitoniaina Rianala" }],
  openGraph: {
    title: "Tsitoniaina Rianala – Développeur web",
    description: "Portfolio animé d’un développeur web à Antananarivo.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tsitoniaina Rianala – Développeur web",
    description: "Portfolio animé d’un développeur web à Antananarivo.",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbfaff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} ${noto.variable}`}>
      <body>
        <Intro />
        {children}
      </body>
    </html>
  );
}
