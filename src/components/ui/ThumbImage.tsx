/* eslint-disable @next/next/no-img-element -- versions déjà déclinées par npm run photos */
import { isLocalPhoto, unsplashUrl, variantUrl } from "@/lib/photo-sources";

/** Versions AVIF produites pour toutes les photos (scripts/photos.mjs). */
const THUMB_AVIF = [320, 640];

/**
 * Vignette décorative qui remplit son cadre (recherche, « Retrouver mes photos ») :
 * AVIF 320 / 640 px, nette même sur écran Retina, et repli WebP 320 px pour les
 * navigateurs sans AVIF (~3 %). Le parent doit être positionné (`relative`).
 *
 * Remplace next/image ici : la WebP 640 n'est plus produite pour les galeries
 * téléchargeables (−52 Mo sur le site, 29/11/2026).
 */
export function ThumbImage({ src, sizes, className = "" }: { src: string; sizes: string; className?: string }) {
  const img = { sizes, loading: "lazy" as const, decoding: "async" as const, className: `absolute inset-0 size-full ${className}` };
  if (!isLocalPhoto(src)) {
    // Photo temporaire (Unsplash) : leur CDN redimensionne et choisit le format.
    return <img alt="" {...img} src={unsplashUrl(src, 640)} srcSet={THUMB_AVIF.map((w) => `${unsplashUrl(src, w)} ${w}w`).join(", ")} />;
  }
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={THUMB_AVIF.map((w) => `${variantUrl(src, w, "avif")} ${w}w`).join(", ")} sizes={sizes} />
      <img alt="" {...img} src={variantUrl(src, 320, "webp")} />
    </picture>
  );
}
