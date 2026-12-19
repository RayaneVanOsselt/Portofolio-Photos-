import Link from "next/link";
import type { CSSProperties } from "react";
import { MatchTicket } from "@/components/albums/MatchTicket";
import { ButtonLink } from "@/components/ui/Button";
import { Emphasis } from "@/components/ui/Emphasis";
import { ArrowUpRight } from "@/components/ui/Icons";
import { PhotoPicture } from "@/components/ui/PhotoPicture";
import { siteConfig } from "@/config/site";
import { categoryContext } from "@/lib/albums";
import { fallbackUrl, isLocalPhoto } from "@/lib/photo-sources";
import { inArea } from "@/lib/seo";
import type { Album, Photo } from "@/lib/types";

type Props = {
  /** Photo du hero (null : fond uni, en attendant une photo). */
  photo: Photo | null;
  /** Album mis en avant dans le billet (le plus récent). */
  latest?: Album;
  eyebrow: string;
  /** L'accroche, une ligne par élément (« *mot* » en ton secondaire). */
  title: string[];
  lead: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  /** Lien discret sous les boutons (parcours « je cherche mes photos »). */
  photosLink?: { label: string; href: string };
  /** Légende de la photo (galerie dont elle provient). */
  caption?: { label: string; href: string };
};

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/**
 * Photo plein écran recadrée (object-cover) : sur un écran plus étroit que la
 * photo (téléphone), elle est affichée plus large que l'écran — sa largeur
 * suit alors la hauteur. Le navigateur choisit ainsi un fichier assez net.
 */
const coverSizes = (photo: Photo) => `(max-aspect-ratio: ${photo.width}/${photo.height}) ${Math.ceil((photo.width / photo.height) * 100)}vh, 100vw`;

/**
 * Hero plein écran : une photo forte, le texte posé directement dessus,
 * et à droite le « billet » en verre de la dernière galerie.
 * Chorégraphie d'entrée en CSS (aucune attente de JavaScript).
 */
export function Hero({ photo, latest, eyebrow, title, lead, primaryCta, secondaryCta, photosLink, caption }: Props) {
  const video = siteConfig.heroVideo;
  // Fichiers de /public : le sous-dossier de publication doit être ajouté à la main.
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const withBase = (src: string) => (src.startsWith("/") ? `${base}${src}` : src);

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night">
      <div className="absolute inset-0 -z-10" style={{ backgroundColor: photo?.color }}>
        <div className="anim-hero-image absolute inset-0">
          {video ? (
            <video className="h-full w-full object-cover" autoPlay muted loop playsInline poster={photo ? (isLocalPhoto(photo.src) ? fallbackUrl(photo) : withBase(photo.src)) : undefined} aria-hidden>
              <source src={withBase(video.src)} type={video.type} />
            </video>
          ) : photo ? (
            <PhotoPicture photo={photo} sizes={coverSizes(photo)} priority className="absolute inset-0 h-full w-full object-cover" />
          ) : null}
        </div>
      </div>
      {/* Voiles de lisibilité : le texte se pose sur la photo sans l'éteindre */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(19_20_18/0.82)_0%,rgb(19_20_18/0.45)_45%,rgb(19_20_18/0.1)_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(19_20_18/0.55)_0%,transparent_22%,transparent_60%,rgb(19_20_18/0.9)_100%)]" />
      {/* Téléphone et tablette : le texte occupe toute la largeur, y compris la partie
          droite de la photo que le voile horizontal laisse claire. Voile plus dense sous
          le texte (bas de l'écran), retiré sur grand écran où le texte reste à gauche. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(19_20_18/0.2)_0%,rgb(19_20_18/0.45)_35%,rgb(19_20_18/0.78)_70%,rgb(19_20_18/0.9)_100%)] lg:hidden" />

      <div className="container-wide flex flex-1 flex-col justify-end pt-[calc(var(--header-height)+3rem)] pb-[clamp(1.5rem,4vh,3rem)]">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          {/* Conteneur de référence : la taille du titre suit la largeur de cette colonne. */}
          <div className="@container lg:col-span-7 xl:col-span-8">
            <p className="anim-rise flex items-center gap-2.5 t-mono text-linen" style={delay(250)}>
              <span aria-hidden className="text-sm leading-none text-flamingo">
                +
              </span>
              {eyebrow}
            </p>
            <h1 id="hero-title" className="t-display t-hero mt-6 text-linen">
              {title.map((line, i) => (
                <span key={line} className="line-mask">
                  <span style={delay(120 + i * 70)}>
                    <Emphasis text={line} />{" "}
                  </span>
                </span>
              ))}
              <span className="sr-only"> — Photographe sportif{inArea} : hockey, football, rugby et basket</span>
            </h1>
            <p className="anim-rise mt-7 max-w-xl text-[clamp(1.0625rem,0.95rem+0.55vw,1.375rem)] leading-[1.5] font-light text-linen/90 [text-shadow:0_1px_12px_rgb(19_20_18/0.6)]" style={delay(380)}>
              {lead}
            </p>
            <div className="anim-rise mt-9 flex flex-wrap gap-3" style={delay(460)}>
              <ButtonLink href={primaryCta.href} variant="signal" size="lg">
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href={secondaryCta.href} variant="ghost" size="lg" icon={false} className="border border-linen/35 bg-night/55! backdrop-blur-md hover:border-linen/60 hover:bg-night/75!">
                {secondaryCta.label}
              </ButtonLink>
            </div>
            {photosLink ? (
              <p className="anim-rise mt-6" style={delay(540)}>
                <Link href={photosLink.href} className="link-underline t-mono text-linen/75 hover:text-linen">
                  {photosLink.label} →
                </Link>
              </p>
            ) : null}
          </div>

          {latest ? (
            <div className="anim-rise hidden lg:col-span-5 lg:block xl:col-span-4" style={delay(560)}>
              <MatchTicket
                album={latest}
                label="Dernier album"
                glass
                actions={
                  <Link href={latest.href} className="group flex h-9 items-center gap-2 rounded-full bg-wash-strong px-4 text-[0.8125rem] font-medium text-linen transition-colors hover:bg-[rgb(231_231_216/0.18)]">
                    Ouvrir l&apos;album
                    <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" />
                  </Link>
                }
              />
              <p className="mt-3 text-right t-mono text-linen/60">{categoryContext(latest.category)}</p>
            </div>
          ) : null}
        </div>

        <div className="anim-fade mt-[clamp(2.5rem,6vh,4.5rem)] flex items-center justify-between gap-6 border-t border-line pt-4 t-mono text-linen/70" style={delay(700)}>
          <span className="flex items-center gap-3">
            <span aria-hidden className="relative h-6 w-px overflow-hidden bg-line-strong">
              <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-flamingo" />
            </span>
            Défiler
          </span>
          {caption ? (
            <Link href={caption.href} className="link-underline truncate hover:text-linen">
              Photo — {caption.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
