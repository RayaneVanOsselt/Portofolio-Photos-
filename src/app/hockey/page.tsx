import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { AlbumTimeline } from "@/components/albums/AlbumRow";
import { CategoryCard } from "@/components/albums/CategoryCard";
import { LatestAlbum } from "@/components/albums/LatestAlbum";
import { GalleryFinder } from "@/components/galleries/GalleryFinder";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionLabel, SectionStamp } from "@/components/ui/SectionLabel";
import { siteConfig } from "@/config/site";
import { getCategories, getSportAlbums, SEASON_ANCHOR, SEASON_NAME, teamShort } from "@/lib/albums";
import { getGalleryEntries } from "@/lib/gallery-index";
import { absoluteUrl, inArea, pageMetadata } from "@/lib/seo";
import type { Category, Season } from "@/lib/types";

export const metadata: Metadata = pageMetadata({
  title: `Photographe hockey en Belgique — gazon & salle${inArea ? `, ${siteConfig.seo.area}` : ""}`,
  description: `Hockey sur gazon (Outdoor Season) et hockey en salle (Indoor Season) : FIH Pro League, clubs du championnat de Belgique, matchs et journées indoor. Tous les albums, par club et par date.`,
  path: "/hockey",
});

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/** Texte de chaque saison — uniquement ce que montrent les albums. */
const SEASON_TEXT: Record<Season, string> = {
  outdoor: "Le hockey sur gazon, de la reprise d'août aux matchs de printemps : clubs du championnat de Belgique et hockey international.",
  indoor: "Le hockey en salle, l'hiver : un terrain plus petit, un jeu plus rapide, des actions à quelques mètres de l'objectif.",
};

/**
 * Hockey : la discipline phare du site, en deux saisons.
 * Outdoor Season (gazon : FIH Pro League, clubs) et Indoor Season (salle), puis la
 * recherche et l'archive de tous les matchs. Générée depuis src/data/albums.ts :
 * une nouvelle catégorie indoor (`season: "indoor"`) apparaît toute seule.
 */
export default function HockeyPage() {
  const albums = getSportAlbums("hockey");
  const roots = getCategories().filter((c) => c.sport === "hockey" && c.albumCount > 0);
  const seasons = (["outdoor", "indoor"] as const)
    .map((season) => ({ season, categories: roots.filter((c) => c.season === season), albums: albums.filter((a) => a.category.season === season) }))
    .filter((s) => s.categories.length);
  const latest = albums.find((a) => a.cover);
  const rootSlugs = new Set(roots.map((c) => c.slug));
  const entries = getGalleryEntries().filter((e) => e.roots.some((root) => rootSlugs.has(root)));
  const filters = roots.map((c) => ({ slug: c.slug, title: c.title, count: entries.filter((e) => e.roots.includes(c.slug)).length }));
  const suggestions = [...new Set(albums.flatMap((a) => (a.match ? [teamShort(a, "home"), teamShort(a, "away")] : [])))].slice(0, 6);
  const photos = albums.reduce((n, a) => n + a.photos.length, 0);

  return (
    <>
      <header className="relative isolate overflow-hidden">
        <div className="container-wide page-top pb-[clamp(2rem,4vw,3.5rem)]">
          <Breadcrumbs items={[{ name: "Hockey", path: "/hockey" }]} />
          <div className="mt-8 md:mt-10">
            <SectionLabel>Photographie de hockey</SectionLabel>
          </div>
          <h1 className="t-display mt-6 text-linen">Hockey</h1>
          <p className="anim-rise mt-8 max-w-2xl t-lead text-taupe" style={delay(200)}>
            Sur gazon l&apos;été, en salle l&apos;hiver : du championnat de Belgique à la FIH Pro League, chaque match devient un album, en ligne sous {siteConfig.turnaround}.
          </p>
          <nav aria-label="Saisons" className="anim-rise mt-8 flex flex-wrap gap-2" style={delay(300)}>
            {seasons.map((s) => (
              <a key={s.season} href={`#${SEASON_ANCHOR[s.season]}`} className="flex h-10 items-center gap-2.5 rounded-full border border-line-strong px-4 text-[0.875rem] text-linen transition-colors hover:border-linen">
                {SEASON_NAME[s.season]}
                <span className="font-mono text-[0.6875rem] text-taupe">{s.albums.length}</span>
              </a>
            ))}
          </nav>
          <p className="mt-6 t-mono text-taupe">
            {albums.length} matchs · {photos} photos
          </p>
        </div>
      </header>

      {latest ? (
        <section aria-label="Dernier album de hockey" className="container-wide">
          <LatestAlbum album={latest} priority label="Dernier album" />
        </section>
      ) : null}

      {seasons.map(({ season, categories, albums: list }) => (
        <section key={season} id={SEASON_ANCHOR[season]} aria-labelledby={`${season}-title`} className="container-wide section-sm scroll-mt-[calc(var(--header-height)+1.5rem)]">
          <SectionStamp id={`${season}-title`} meta={`${categories.length} catégorie${categories.length > 1 ? "s" : ""} · ${list.length} album${list.length > 1 ? "s" : ""}`} className="mb-6 md:mb-8">
            {SEASON_NAME[season]}
          </SectionStamp>
          <p className="mb-10 max-w-xl t-lead text-taupe md:mb-14">{SEASON_TEXT[season]}</p>
          <SeasonGrid categories={categories} />
        </section>
      ))}

      <section aria-labelledby="find-title" className="container-wide section-sm">
        <SectionStamp id="find-title" meta={`${entries.length} album${entries.length > 1 ? "s" : ""}`} className="mb-10 md:mb-14">
          Votre match
        </SectionStamp>
        <GalleryFinder entries={entries} filters={filters} suggestions={suggestions} />
      </section>

      <section aria-labelledby="archive-title" className="container-wide pb-[var(--section-space)]">
        <SectionStamp id="archive-title" meta="Du plus récent au plus ancien">
          Archive hockey
        </SectionStamp>
        <div className="mt-10 md:mt-14">
          <AlbumTimeline albums={albums} />
        </div>
      </section>

      <ClosingCta stamp="Clubs & fédérations" title="Votre saison, *gazon ou salle* ?" body="Couverture de match, journée indoor, tournoi, portraits d'équipe : parlons de votre projet." />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Hockey — ${siteConfig.name}`,
          url: absoluteUrl("/hockey"),
          inLanguage: siteConfig.language,
          about: [{ "@type": "Thing", name: "Hockey sur gazon" }, ...(seasons.some((s) => s.season === "indoor") ? [{ "@type": "Thing", name: "Hockey en salle" }] : [])],
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: roots.length,
            itemListElement: roots.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: absoluteUrl(c.href) })),
          },
        }}
      />
    </>
  );
}

/** Les catégories d'une saison : une seule s'affiche en bandeau, plusieurs en grille. */
function SeasonGrid({ categories }: { categories: Category[] }) {
  if (categories.length === 1) return <CategoryCard category={categories[0]} layout="full" headingLevel="h3" />;
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {categories.map((category) => (
        <li key={category.href}>
          <CategoryCard category={category} layout="std" headingLevel="h3" />
        </li>
      ))}
    </ul>
  );
}
