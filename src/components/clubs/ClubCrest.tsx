import type { CSSProperties } from "react";
import type { Crest } from "@/lib/types";
import { publicPath } from "@/lib/utils";

type Props = {
  crest: Crest;
  /** Diamètre de la pastille en px. Modifiable par point de rupture : `className="md:[--crest:96px]"`. */
  size?: number;
  /**
   * Texte alternatif. Vide par défaut : le nom du club est presque toujours écrit
   * juste à côté (un lecteur d'écran l'annoncerait deux fois).
   */
  alt?: string;
  /** Logo visible dès l'arrivée sur la page (en-tête) : chargé sans attendre. */
  eager?: boolean;
  /**
   * Plus grand diamètre affiché, si un parent agrandit la pastille (`md:[--crest:64px]` posé
   * sur un parent) : sert au choix du fichier. Un `--crest` de `className` est lu tout seul.
   */
  largest?: number;
  className?: string;
};

/** La pastille réserve 68 % de son diamètre au logo (voir la classe de l'image). */
const LOGO_RATIO = 0.68;

/** Plus grand diamètre affiché : `size`, `largest` et les `[--crest:NNpx]` de `className`. */
export function crestDisplaySize(size: number, className = "", largest = 0) {
  return Math.max(size, largest, ...[...className.matchAll(/--crest:(\d+)px/g)].map((m) => Number(m[1])));
}

/**
 * Logo d'un club ou d'une compétition sur une pastille blanche : lisible sur le
 * fond sombre quelles que soient ses couleurs, même taille pour tous les clubs,
 * proportions préservées (le logo est contenu, jamais déformé ni rogné).
 * Fichier WebP de quelques Ko, chargé en différé hors de l'écran.
 */
export function ClubCrest({ crest, size = 40, alt = "", eager = false, largest, className = "" }: Props) {
  // Largeur réellement occupée par le logo (contenu dans un carré de 68 %) à sa plus grande
  // taille : le navigateur prend la petite version (96 px) si elle suffit à la densité de l'écran.
  const shown = Math.ceil(crestDisplaySize(size, className, largest) * LOGO_RATIO * Math.min(1, crest.width / crest.height));
  return (
    <span
      className={`inline-grid size-[var(--crest-size)] shrink-0 place-items-center rounded-full bg-white ${className}`}
      // `--crest` (posé sur l'élément ou un parent, ex. `md:[--crest:96px]`) l'emporte sur `size`.
      style={{ "--crest-size": `var(--crest, ${size}px)` } as CSSProperties}
    >
      {/* Deux fichiers de quelques Ko (npm run logos) : 96 px pour les petites pastilles, 256 px sinon. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- logos déjà optimisés, servis tels quels avec leur srcset */}
      <img
        src={publicPath(crest.src)}
        srcSet={crest.small ? `${publicPath(crest.small.src)} ${crest.small.width}w, ${publicPath(crest.src)} ${crest.width}w` : undefined}
        sizes={crest.small ? `${shown}px` : undefined}
        alt={alt}
        width={crest.width}
        height={crest.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        // min-h-0 : un logo très haut (Royal IV Brussels, 131 × 256) reste dans la pastille au lieu d'en dépasser.
        className="h-[68%] min-h-0 w-[68%] object-contain"
      />
    </span>
  );
}

/** Logos de deux équipes face à face (« Daring · vs · Léopold ») ; un seul si l'autre est inconnu. */
export function CrestPair({ crests, size = 40, eager, className = "" }: { crests: Crest[]; size?: number; eager?: boolean; className?: string }) {
  if (!crests.length) return null;
  // Un `[--crest:NNpx]` posé sur la paire agrandit ses deux pastilles.
  const largest = crestDisplaySize(size, className);
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {crests.map((crest, i) => (
        <span key={crest.id} className="contents">
          {i ? (
            <span aria-hidden className="font-mono text-[0.625rem] tracking-[0.18em] text-ash uppercase">
              vs
            </span>
          ) : null}
          <ClubCrest crest={crest} size={size} eager={eager} largest={largest} />
        </span>
      ))}
    </span>
  );
}
