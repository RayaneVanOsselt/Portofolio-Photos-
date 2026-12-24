import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Poppins } from "next/font/google";
import localFont from "next/font/local";
import { INTRO_SCRIPT, IntroCurtain } from "@/components/effects/IntroCurtain";
import { FIT_HEADINGS_SCRIPT } from "@/components/effects/FitHeadings";
import { RevealObserver } from "@/components/effects/RevealObserver";
import { ScrollTop } from "@/components/effects/ScrollTop";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { isDev, siteConfig } from "@/config/site";
import { getAlbumsNav } from "@/lib/navigation";
import { businessJsonLd, homeTitle, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

/** Texte, navigation, boutons (police secondaire de la charte). */
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  // 600 n'est utilisé nulle part : une police de moins à télécharger.
  weight: ["300", "400", "500"],
  display: "swap",
});

/**
 * Grands titres : Archivo étendu, proche de la police principale de la charte.
 * Le site ne l'emploie qu'en une seule version — graisse 800, largeur 125 % (vérifié page
 * par page le 20/12/2026) : ce fichier est exactement cette version, figée par Google Fonts
 * (Archivo:wdth,wght@125,800, jeu « latin », licence SIL OFL 1.1). 15 Ko au lieu des 90 Ko
 * de la police variable complète, téléchargés sur chaque page avant l'affichage des titres.
 * Autre graisse ou largeur un jour : revenir à `Archivo({ subsets: ["latin"], axes: ["wdth"] })`
 * de next/font/google.
 */
const archivo = localFont({
  src: "./fonts/archivo-expanded-extrabold-latin.woff2",
  variable: "--font-archivo",
  weight: "800",
  style: "normal",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "125%" }],
});

/** Tampons de section et métadonnées « billet ». */
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Politique de sécurité du contenu (CSP) : le navigateur refuse tout script, envoi ou cadre
 * vers un service non listé ici. GitHub Pages ne permet pas d'en-têtes HTTP : elle passe par une balise <meta>.
 * Nouveau service externe (statistiques, carte, lecteur intégré…) : ajouter son adresse ici, sinon il sera bloqué.
 * « unsafe-inline » est nécessaire aux scripts que Next.js écrit dans chaque page statique.
 */
const videoHost = siteConfig.videoHost ? ` ${new URL(siteConfig.videoHost).origin}` : "";
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  `media-src 'self' blob:${videoHost}`,
  `connect-src 'self' https://api.emailjs.com https://api.web3forms.com${videoHost}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const { googleSiteVerification, bingSiteVerification } = siteConfig.seo;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${homeTitle} | ${siteConfig.name}`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "photography",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: "/",
    title: `${homeTitle} | ${siteConfig.name}`,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, email: false, address: false },
  verification: {
    ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
    ...(bingSiteVerification ? { other: { "msvalidate.01": bingSiteVerification } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#1d1e1c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.language}
      id="top"
      className={`${poppins.variable} ${archivo.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* En production seulement : le serveur de développement a besoin d'eval et de WebSocket. */}
        {isDev ? null : <meta httpEquiv="Content-Security-Policy" content={CONTENT_SECURITY_POLICY} />}
        {/* Active les animations d'apparition uniquement si JavaScript tourne. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Animation d'entrée : décidée avant le premier affichage (une fois par visite). */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body>
        <IntroCurtain />
        <a
          href="#main"
          className="sr-only z-[400] rounded-full bg-flamingo px-5 py-3 t-label text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Aller au contenu
        </a>

        <Header albumsNav={getAlbumsNav()} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        {/* Grands titres : aucun mot coupé en deux (voir FitHeadings.ts). Après le contenu, avant l'affichage. */}
        <script dangerouslySetInnerHTML={{ __html: FIT_HEADINGS_SCRIPT }} />

        <ScrollTop />
        <RevealObserver />
        <JsonLd data={websiteJsonLd()} />
        <JsonLd data={businessJsonLd()} />
      </body>
    </html>
  );
}
