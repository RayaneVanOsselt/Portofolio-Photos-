import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { AlbumTimeline } from "@/components/albums/AlbumRow";
import { CategoryCard } from "@/components/albums/CategoryCard";
import { LatestAlbum } from "@/components/albums/LatestAlbum";
import { CourtLines } from "@/components/basket/CourtLines";
import { GalleryFinder } from "@/components/galleries/GalleryFinder";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { SectionLabel, SectionStamp } from "@/components/ui/SectionLabel";
import { siteConfig } from "@/config/site";
import { getCategories, getSportAlbums, teamShort } from "@/lib/albums";
import { getGalleryEntries } from "@/lib/gallery-index";
import { inArea, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `Photographe basket${inArea} — matchs, clubs, saisons`,
  description: `Reportages de basket : matchs, équipes, ambiance de salle. Chaque match en images — retrouvez vos photos par équipe ou par date.`,
  path: "/basket",
});

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;
const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? "s" : ""}`;

/**
 * L'archive basket, sur le modèle de la page Football : le dernier match, les clubs,
 * la recherche, puis tous les matchs par mois. Générée depuis src/data/albums.ts
 * (catégories `sport: "basketball"`) : un nouveau club de basket apparaît tout seul.
 */
export default function BasketPage() {
  const albums = getSportAlbums("basketball");
  const clubs = getCategories().filter((c) => c.sport === "basketball");
  const latest = albums[0];
  const roots = new Set(clubs.map((c) => c.slug));
  const entries = getGalleryEntries().filter((e) => e.roots.some((root) => roots.has(root)));
  const filters = clubs.map((c) => ({ slug: c.slug, title: c.title, count: entries.filter((e) => e.roots.includes(c.slug)).length }));
  const suggestions = [...new Set(albums.flatMap((a) => (a.match ? [teamShort(a, "home"), teamShort(a, "away")] : (a.teams ?? []))))].slice(0, 6);

  return (
    <>
      <header className="relative isolate overflow-hidden">
        <CourtLines className="pointer-events-none absolute top-[var(--header-height)] right-[-18%] -z-10 hidden h-[90%] w-[70%] text-linen/[0.06] md:block" />
        <div className="container-wide page-top pb-[clamp(2rem,4vw,3.5rem)]">
          <Breadcrumbs items={[{ name: "Basket", path: "/basket" }]} />
          <div className="anim-rise mt-8 md:mt-10" style={delay(120)}>
            <SectionLabel>Photographie de basket</SectionLabel>
          </div>
          <h1 className="t-display mt-6 text-linen">
            <span className="line-mask">
              <span style={delay(180)}>Basket</span>
            </span>
          </h1>
          <p className="anim-rise mt-8 max-w-2xl t-lead text-taupe" style={delay(380)}>
            Matchs, équipes et ambiance de salle, à Bruxelles. Chaque rencontre racontée en images — de l&apos;échauffement au buzzer final, en ligne sous {siteConfig.turnaround}.
          </p>
        </div>
      </header>

      {latest ? (
        <section aria-label="Dernier match" className="container-wide">
          <LatestAlbum album={latest} priority />
        </section>
      ) : null}

      {/* Les albums basket, club par club (Royal IV Brussels → saisons → matchs) */}
      {clubs.length ? (
        <section aria-labelledby="clubs-title" className="container-wide section-sm">
          <SectionStamp id="clubs-title" meta={`${plural(clubs.length, "club")} · ${plural(albums.length, "match")}`} className="mb-10 md:mb-14">
            Albums basket
          </SectionStamp>
          {/* Deux colonnes : tuiles de même hauteur, même quand un nom passe sur deux lignes (« Royal Canter Schaerbeek »). */}
          <ul className={`grid gap-4 ${clubs.length > 1 ? "md:grid-cols-2" : ""}`}>
            {clubs.map((club) => (
              <li key={club.href}>
                <CategoryCard category={club} layout="full" headingLevel="h3" className={clubs.length > 1 ? "md:aspect-auto md:h-full md:min-h-[clamp(15rem,24vw,22rem)]" : ""} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="find-title" className="container-wide section-sm">
        <SectionStamp id="find-title" meta={plural(entries.length, "album")} className="mb-10 md:mb-14">
          Votre match
        </SectionStamp>
        <GalleryFinder entries={entries} filters={filters} suggestions={suggestions} />
      </section>

      <section aria-labelledby="archive-title" className="container-wide pb-[var(--section-space)]">
        <SectionStamp id="archive-title" meta="Du plus récent au plus ancien">
          Archive
        </SectionStamp>
        <div className="mt-10 md:mt-14">
          <AlbumTimeline albums={albums} />
        </div>
      </section>

      <ClosingCta stamp="Clubs & équipes" title="Votre prochain *matchday* ?" body="Couverture de match, contenus pour le club, portraits d'équipe : parlons de votre saison." />
    </>
  );
}
