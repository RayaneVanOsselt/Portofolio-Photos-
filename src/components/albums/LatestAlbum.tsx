import Link from "next/link";
import { CrestPair } from "@/components/clubs/ClubCrest";
import { ArrowUpRight } from "@/components/ui/Icons";
import { PhotoImage } from "@/components/ui/PhotoImage";
import { albumCrests, categoryContext, teamShort } from "@/lib/albums";
import type { Album } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { matchContext, scoreLine } from "./match-format";

/**
 * Le dernier album, en grand : sa photo de couverture plein cadre — ou, tant
 * qu'il n'a pas de photos, une affiche typographique avec les logos des équipes.
 * L'affiche est mise en page dans le flux (et non superposée) : des noms d'équipe
 * longs (« Royal Canter Schaerbeek ») agrandissent la carte au lieu de passer sur les logos.
 */
export function LatestAlbum({ album, label = "Dernier match", priority = false }: { album: Album; label?: string; priority?: boolean }) {
  const details = [scoreLine(album), categoryContext(album.category), matchContext(album)].filter(Boolean).join("  ·  ");
  const cover = album.cover;

  return (
    <Link href={album.href} className={`photo-hover group relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-ink-soft ${cover ? "block" : "grid grid-cols-1"}`}>
      {cover ? (
        <>
          <PhotoImage photo={cover} fill priority={priority} sizes="(min-width: 1776px) 1680px, 100vw" className="aspect-[4/5] w-full sm:aspect-[16/9] md:max-h-[80vh]" />
          {/* Sur téléphone (format 4/5), les noms d'équipe occupent la moitié basse : l'ombre y commence plus haut. */}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(19_20_18/0.55)_0%,transparent_25%,rgb(19_20_18/0.5)_45%,rgb(19_20_18/0.92)_72%)] sm:bg-[linear-gradient(180deg,rgb(19_20_18/0.55)_0%,transparent_35%,transparent_50%,rgb(19_20_18/0.9)_100%)]" />
        </>
      ) : (
        <div aria-hidden className="col-start-1 row-start-1 aspect-[4/5] w-full self-start sm:aspect-[21/9]" />
      )}

      {/* Avec photo : bandeaux posés sur l'image. Sans photo : colonne haut / logos / titre, même cellule que le cadre. */}
      <div className={cover ? "contents" : "col-start-1 row-start-1 flex flex-col"}>
        <div className={`${cover ? "absolute inset-x-0 top-0" : ""} flex items-center justify-between gap-4 p-[clamp(1.25rem,3vw,2.5rem)]`}>
          <p className="flex items-center gap-3 t-mono text-linen">
            <span aria-hidden className="matchday-pulse size-2 rounded-full bg-flamingo" />
            {label}
          </p>
          <p className="font-mono text-[0.8125rem] tracking-[0.14em] text-linen uppercase">
            <time dateTime={album.date}>{formatDate(album.date)}</time>
          </p>
        </div>

        {!cover ? (
          <div aria-hidden className="grid flex-1 place-items-center px-[clamp(1.25rem,3vw,2.5rem)] py-4">
            <CrestPair crests={albumCrests(album)} size={72} className="sm:[--crest:104px]" />
          </div>
        ) : null}

        <div className={`${cover ? "absolute inset-x-0 bottom-0" : ""} flex flex-col gap-5 p-[clamp(1.25rem,3vw,2.5rem)] md:flex-row md:items-end md:justify-between`}>
          <div className="min-w-0">
            {album.match ? (
              <p className="font-display text-[clamp(1.625rem,0.8rem+3.4vw,4.5rem)] leading-[0.92] font-extrabold break-words text-linen uppercase [font-stretch:125%]">
                {teamShort(album, "home")}
                <span className="mx-3 align-middle font-mono text-[0.3em] font-normal tracking-[0.2em] text-flamingo">vs</span>
                <br className="md:hidden" />
                {teamShort(album, "away")}
              </p>
            ) : (
              <p className="t-h1 text-linen">{album.title}</p>
            )}
            <p className="mt-3 t-mono text-taupe">{details}</p>
          </div>
          <span className="flex shrink-0 items-center gap-3 text-[0.9375rem] font-medium text-linen">
            {cover ? "Voir l'album" : "Photos à venir"}
            <span className="grid size-12 place-items-center rounded-full bg-flamingo text-ink transition-colors group-hover:bg-tango">
              <ArrowUpRight size={18} className="transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
