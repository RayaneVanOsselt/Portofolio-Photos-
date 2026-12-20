import brand from "@/data/brand-manifest.json";
import { siteConfig } from "@/config/site";
import { publicPath } from "@/lib/utils";

/**
 * Animation d'entrée : rideau à l'identité de la marque, joué une seule fois
 * par visite, en CSS pur — voir `.intro` dans globals.css.
 *
 * Le script de <head> (layout) pose `data-intro` sur <html> avant le premier
 * affichage, seulement si la visite commence par l'ACCUEIL, si l'animation n'a
 * pas encore été vue et si le visiteur n'a pas demandé à réduire les animations.
 * Arrivé directement sur un album (lien Instagram, Google), on voit les photos
 * tout de suite : le rideau retardait l'affichage de ~2 s (mesuré le 21/11/2026).
 * Sans cet attribut (ou sans JavaScript), le rideau n'est jamais affiché.
 */
export function IntroCurtain() {
  return (
    <div className="intro" aria-hidden>
      <div className="intro-content">
        <div className="intro-brand">
          {/*
            loading="lazy" : le rideau est présent (masqué) sur toutes les pages ; une image différée
            dans un élément masqué n'est jamais téléchargée — 44 Ko économisés sur chaque page où
            l'intro ne joue pas (mesuré le 20/12/2026). Quand elle joue, INTRO_SCRIPT précharge
            les deux fichiers dès le <head> : rien n'est retardé.
          */}
          {/* eslint-disable-next-line @next/next/no-img-element -- fichiers de marque déjà optimisés (npm run brand) */}
          <img className="intro-mark" src={publicPath(brand.mark.src)} width={brand.mark.width} height={brand.mark.height} alt="" loading="lazy" fetchPriority="high" />
          <span className="intro-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="intro-name" src={publicPath(brand.wordmark.src)} width={brand.wordmark.width} height={brand.wordmark.height} alt="" loading="lazy" />
          </span>
        </div>
        <p className="intro-meta">{siteConfig.tagline}</p>
      </div>
      <span className="intro-bar" />
    </div>
  );
}

/** Adresse de l'accueil (sous-dossier de publication compris) : seule page où le rideau est joué. */
const HOME = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`;

/** Logos du rideau, préchargés seulement quand il joue (voir les images ci-dessus). */
const INTRO_IMAGES = JSON.stringify([publicPath(brand.mark.src), publicPath(brand.wordmark.src)]);

/** Script de <head> : décide, avant le premier affichage, si le rideau est joué (et précharge alors ses logos). */
export const INTRO_SCRIPT = `try{var d=document.documentElement,p=location.pathname;if((p===${JSON.stringify(HOME)}||p===${JSON.stringify(`${HOME}index.html`)})&&!sessionStorage.getItem("rayvo:intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.setAttribute("data-intro","");sessionStorage.setItem("rayvo:intro","1");${INTRO_IMAGES}.forEach(function(h){var l=document.createElement("link");l.rel="preload";l.as="image";l.href=h;l.setAttribute("fetchpriority","high");document.head.appendChild(l)});setTimeout(function(){d.removeAttribute("data-intro")},3000)}}catch(e){}`;
