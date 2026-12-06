import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowLink } from "@/components/ui/Button";
import { PhotoImage } from "@/components/ui/PhotoImage";
import { SectionStamp } from "@/components/ui/SectionLabel";
import type { Album, Photo } from "@/lib/types";

type Pick = { photo: Photo; album: Album; index: number };

/**
 * Accueil — « Sélection » : les meilleures photos du site (src/data/selection.ts),
 * ENTIÈRES, dans leur format d'origine. Mise en page « justifiée » sans JavaScript :
 * chaque photo grandit en proportion de son ratio, toutes les photos d'une rangée ont
 * la même hauteur, aucune n'est recadrée. Un clic ouvre la photo en plein écran sur
 * la page Sélection (#photo-selection-<n>).
 */
export function SelectionStrip({ picks, total }: { picks: Pick[]; total: number }) {
  if (picks.length < 4) return null;
  return (
    <section aria-labelledby="selection-title" className="container-wide section">
      <SectionStamp id="selection-title" meta={`${total} photos choisies · format d'origine`}>
        Sélection
      </SectionStamp>
      <div className="mt-8 mb-10 flex flex-col gap-6 md:mt-10 md:mb-14 md:flex-row md:items-end md:justify-between">
        <p className="max-w-lg t-lead text-taupe" data-reveal>
          L&apos;effort, le duel, la joie, le détail : les images qui résument ma façon de voir le sport.
        </p>
        <ArrowLink href="/selection">Toute la sélection</ArrowLink>
      </div>
      <ul className="flex flex-wrap gap-2 [--row-h:30vw] sm:[--row-h:24vw] md:gap-3 lg:[--row-h:clamp(12rem,17vw,21rem)]">
        {picks.map(({ photo, album, index }) => {
          const ratio = photo.width / photo.height;
          return (
            <li key={photo.id} style={{ flexGrow: ratio, flexBasis: `calc(${ratio.toFixed(4)} * var(--row-h))` } as CSSProperties}>
              <Link href={`/selection/#photo-selection-${index + 1}`} className="photo-hover group relative block overflow-hidden rounded-[var(--radius-xs)]" aria-label={`${album.title} — ouvrir en plein écran`}>
                <PhotoImage photo={photo} sizes="(min-width: 1024px) 26vw, (min-width: 640px) 40vw, 60vw" className="w-full" />
              </Link>
            </li>
          );
        })}
        {/* Dernière rangée : cet élément absorbe la place restante, les photos gardent leur hauteur. */}
        <li aria-hidden className="h-0 grow-[1000]" />
      </ul>
    </section>
  );
}
