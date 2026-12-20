import { siteConfig } from "@/config/site";
import brand from "@/data/brand-manifest.json";
import { publicPath } from "@/lib/utils";

type Props = {
  /**
   * horizontal : emblème + nom sur une ligne (en-tête) ;
   * full : logo complet avec la signature (pied de page) ;
   * mark : emblème seul.
   */
  variant?: "horizontal" | "full" | "mark";
  /** Logo visible dès l'arrivée sur la page (en-tête) : chargé sans attendre. */
  eager?: boolean;
  /** horizontal : emblème seul entre lg et xl (en-tête, à côté de la navigation centrée). */
  compactOnLaptop?: boolean;
  className?: string;
};

type Asset = { src: string; width: number; height: number; small?: { src: string; width: number; height: number } };

/**
 * `sizes` : largeur affichée (en-tête). Avec une petite version (`small`, npm run brand), le
 * navigateur la prend quand elle suffit à la densité de l'écran — 8 + 10 Ko au lieu de 23 + 20 Ko
 * sur chaque page.
 */
function BrandImage({ asset, alt, eager, className, sizes }: { asset: Asset; alt: string; eager: boolean; className: string; sizes?: string }) {
  const small = sizes ? asset.small : undefined;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- logo déjà optimisé (npm run brand), servi tel quel avec son srcset
    <img
      src={publicPath(asset.src)}
      srcSet={small ? `${publicPath(small.src)} ${small.width}w, ${publicPath(asset.src)} ${asset.width}w` : undefined}
      sizes={small ? sizes : undefined}
      alt={alt}
      width={asset.width}
      height={asset.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`w-auto select-none ${className}`}
      draggable={false}
    />
  );
}

/** Largeurs affichées dans l'en-tête (hauteurs h-8 / sm:h-9 / lg:max-xl:h-10 × proportions du fichier). */
const MARK_SIZES = "(min-width: 640px) 48px, 42px";
const MARK_SIZES_COMPACT = "(min-width: 1024px) and (max-width: 1279px) 53px, (min-width: 640px) 48px, 42px";
const WORDMARK_SIZES = "(min-width: 640px) 197px, (min-width: 400px) 164px, 148px";

/**
 * Logo du site, décliné par `npm run brand` à partir de
 * assets/brand/logo-rayvo-captures0808.png (voir scripts/brand.mjs).
 * Logo clair, conçu pour les fonds sombres du site.
 */
export function Logo({ variant = "horizontal", eager = false, compactOnLaptop = false, className = "" }: Props) {
  if (variant === "mark") {
    return <BrandImage asset={brand.mark} alt={siteConfig.name} eager={eager} className={`h-9 ${className}`} />;
  }

  if (variant === "full") {
    return <BrandImage asset={brand.logo} alt={siteConfig.name} eager={eager} className={`h-auto w-full max-w-[17rem] ${className}`} />;
  }

  // Entre lg et xl, la navigation centrée occupe la place : l'emblème seul (`compactOnLaptop`).
  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <BrandImage
        asset={brand.mark}
        alt={compactOnLaptop ? siteConfig.name : ""}
        eager={eager}
        sizes={compactOnLaptop ? MARK_SIZES_COMPACT : MARK_SIZES}
        className={`h-8 shrink-0 sm:h-9 ${compactOnLaptop ? "lg:max-xl:h-10" : ""}`}
      />
      <BrandImage
        asset={brand.wordmark}
        alt={compactOnLaptop ? "" : siteConfig.name}
        eager={eager}
        sizes={WORDMARK_SIZES}
        className={`h-[9px] min-[400px]:h-[10px] sm:h-3 ${compactOnLaptop ? "lg:max-xl:hidden" : ""}`}
      />
    </span>
  );
}
