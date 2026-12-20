import type { ClubId } from "@/data/clubs";

export type Photo = {
  /** Identifiant stable (utilisé pour la lightbox et les clés React). */
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Couleur dominante, affichée pendant le chargement. */
  color?: string;
  /** Mini-aperçu flou (généré par `npm run photos`). */
  blurDataURL?: string;
  /** Réglages de prise de vue (lus par `npm run photos`), sans aucune donnée GPS ; boîtier et objectif retirés avant publication. */
  exif?: { camera?: string; lens?: string; focal?: string; aperture?: string; shutter?: string; iso?: string; date?: string };
  /** Crédit — uniquement pour les photos temporaires. */
  credit?: { name: string; url: string };
  /**
   * Fichier haute qualité à télécharger (JPEG, nom propre), présent seulement
   * si la galerie autorise le téléchargement. `url` sans le sous-dossier de publication.
   */
  download?: { url: string; filename: string; bytes: number; width: number; height: number };
};

/**
 * Discipline d'une catégorie (le champ s'appelle `sport` pour l'historique).
 * Les sports couverts aujourd'hui, puis les univers prévus pour la suite : une
 * discipline sans catégorie n'apparaît nulle part (ni menu, ni page, ni recherche).
 * Pour ouvrir un univers, il suffit d'une catégorie avec `sport: "concerts"`, etc.
 */
export type Sport = "hockey" | "football" | "rugby" | "basketball" | "other-sports" | "concerts" | "events" | "brands" | "portraits";

/** Saison du hockey : sur gazon (`outdoor`, par défaut) ou en salle (`indoor`). */
export type Season = "outdoor" | "indoor";

/* ------------------------------------------------------------------ clubs */

/** Un club ou une compétition (src/data/clubs.ts). */
export type ClubInput = {
  name: string;
  /** Autres façons d'écrire le club dans un nom d'équipe (« Leopold » pour « Léopold »). */
  aliases?: string[];
  kind?: "club" | "competition";
};

/** Logo d'un club ou d'une compétition, optimisé par `npm run logos`. */
export type Crest = {
  id: ClubId;
  name: string;
  /** WebP pour le site. */
  src: string;
  /** PNG pour les images de partage. */
  png: string;
  width: number;
  height: number;
  /** Petite version (96 px) pour les petites pastilles, choisie par le navigateur (srcset). */
  small?: { src: string; width: number; height: number };
};

/* ------------------------------------------------------------- catégories */

/**
 * Une catégorie d'albums : un club, une équipe, une compétition, une saison…
 * Elle contient des albums (matchs) et/ou des sous-catégories, sur autant de
 * niveaux que nécessaire (Club → Saison → Compétition → Match).
 */
export type CategoryInput = {
  /** Segment d'URL et nom du dossier photos : « daring-h1 ». */
  slug: string;
  /** Titre affiché : « Daring H1 ». */
  title: string;
  /** Petite ligne au-dessus du titre. Par défaut : le sport, ou la catégorie parente. */
  kicker?: string;
  /** Texte court facultatif affiché en tête de page. */
  intro?: string;
  /** Sport — hérité de la catégorie parente s'il n'est pas précisé. */
  sport?: Sport;
  /**
   * Hockey : `indoor` pour le hockey en salle (Indoor Season) — hérité par les
   * sous-catégories. Par défaut `outdoor` (hockey sur gazon).
   */
  season?: Season;
  /** Club ou compétition dont le logo illustre la catégorie — hérité de la catégorie parente. */
  club?: ClubId;
  /** Les albums (matchs) de la catégorie, dans n'importe quel ordre : le site les trie par date. */
  albums?: AlbumInput[];
  /**
   * Albums rangés dans une autre catégorie, montrés aussi ici (leur slug) : le match
   * « Daring H1 vs Waterloo Ducks H1 » apparaît aussi sous Waterloo Ducks, sans doubler les photos.
   */
  include?: string[];
  /** Sous-catégories (FIH Pro League → Hommes / Femmes ; plus tard : saisons, compétitions…). */
  children?: CategoryInput[];
  /** Téléchargement des photos pour toute la catégorie (et ses sous-catégories). Voir src/lib/downloads.ts. */
  downloadEnabled?: boolean;
};

/** Catégorie résolue : chemin complet, parent, logo, couverture. */
export type Category = {
  slug: string;
  title: string;
  /** Titre complet, parents compris : « FIH Pro League Femmes ». */
  fullTitle: string;
  kicker: string;
  intro?: string;
  sport: Sport;
  /** Outdoor (gazon) ou indoor (salle) — résolu, hérité de la catégorie parente. */
  season: Season;
  /** Chemin depuis /albums, ex. ["fih-pro-league", "femmes"]. */
  path: string[];
  href: string;
  parent?: Category;
  children: Category[];
  /** Logo du club ou de la compétition (null si aucun). */
  crest: Crest | null;
  /** Réglage de téléchargement propre à la catégorie (non résolu ; hérité par les albums). */
  downloadEnabled?: boolean;
  /** Photo de couverture : celle de l'album le plus récent qui a des photos. */
  cover: Photo | null;
  /** Albums publics, sous-catégories comprises. */
  albumCount: number;
  photoCount: number;
  /** Date du match le plus récent (AAAA-MM-JJ). */
  latestDate: string | null;
};

/* ----------------------------------------------------------------- albums */

/** Les deux équipes d'un match, telles qu'elles doivent s'afficher. */
export type MatchInput = {
  /** Première équipe du titre : « Daring H1 ». */
  home: string;
  /** Seconde équipe : « Leo H1 ». */
  away: string;
  /** Versions courtes pour les grands titres (facultatif). */
  homeShort?: string;
  awayShort?: string;
  /** Score final [première équipe, seconde équipe] — à laisser vide s'il n'est pas connu. */
  score?: [number, number];
  /** Compétition : « Championnat », « Coupe de Belgique »… (facultatif). */
  competition?: string;
  /** Journée / tour : « J8 », « Quart de finale »… (facultatif). */
  round?: string;
  /**
   * Club de chaque équipe, pour afficher son logo. Facultatif : il est reconnu
   * automatiquement d'après le nom de l'équipe (voir src/data/clubs.ts).
   * `null` pour n'afficher aucun logo.
   */
  homeClub?: ClubId | null;
  awayClub?: ClubId | null;
};

/** Fiche de match résolue (logos compris). Un champ vide n'est jamais affiché. */
export type MatchInfo = Omit<MatchInput, "homeClub" | "awayClub"> & {
  /** Équipe commune aux deux camps, en toutes lettres (« Messieurs 1 », « Dames 1 »), retirée des noms. */
  level?: string;
  /** Noms tels qu'écrits dans src/data/albums.ts (« Daring H1 », « Leo H1 ») : mots-clés de recherche. */
  original: [string, string];
  homeCrest: Crest | null;
  awayCrest: Crest | null;
};

/** Textes facultatifs d'un chapitre (clé = nom du sous-dossier sans numéro, ex. « avant-match »). */
export type ChapterNote = { title?: string; text?: string };

export type Chapter = {
  /** « avant-match » */
  slug: string;
  /** « Avant-match » */
  title: string;
  text?: string;
  /** Position de la première photo du chapitre dans l'album. */
  start: number;
  photos: Photo[];
};

/** Un album = un match (ou un événement) et sa galerie de photos. */
export type AlbumInput = {
  /**
   * Nom du dossier photos et fin de l'adresse : « 20-09-2026-daring-h1-leo-h1 ».
   * Commence par la date du match (JJ-MM-AAAA), en minuscules, sans accents.
   */
  slug: string;
  /** Date du match, AAAA-MM-JJ : sert au tri (plus récents d'abord) et à l'affichage (« 20 septembre 2026 »). */
  date: string;
  /** Les deux équipes : le titre « Daring H1 vs Leo H1 » en est déduit. */
  match?: MatchInput;
  /** Titre, si l'album n'oppose pas deux équipes nommées (« Rugby Final D1 »). Prioritaire sur le titre déduit. */
  title?: string;
  /** Lieu (stade, club) — affiché seulement s'il est renseigné. */
  location?: string;
  /** Texte facultatif sous le titre (contexte, enjeu, moment fort). */
  description?: string;
  /** Type d'événement (« Match » par défaut ; « Tournoi », « Portraits »…). */
  event?: string;
  /** Mots-clés de recherche supplémentaires (surnoms, catégories d'âge…). */
  teams?: string[];
  /** Fichier de la photo de couverture (« 12-but.jpg ») ; par défaut la première photo. */
  cover?: string;
  /**
   * Album phare. Sans effet visible depuis la refonte de l'accueil (06/12/2026 : la
   * FIH Pro League est mise en avant par `homeContent.spotlight`, les autres albums à la
   * une par `homeContent.featuredAlbums`) ; gardé pour une future mise en avant
   * (page d'événement, newsletter…).
   */
  featured?: boolean;
  /**
   * Album privé : absent des listes, de la recherche et du plan du site.
   * Il s'ouvre avec son code d'accès (page Galeries) ou son lien direct.
   * ⚠️ Discrétion, pas sécurité : les photos restent publiques pour qui connaît l'adresse.
   */
  private?: boolean;
  /** Code à communiquer au client (insensible à la casse et aux espaces). */
  accessCode?: string;
  /**
   * Dossier des photos dans « Dossier photos/ » (chemin relatif, tel quel) :
   * « DARING /Messieurs 1 /Daring - Namur 23:05:2026 ». Les sous-dossiers deviennent
   * des chapitres. Sans `source`, les photos sont lues dans public/images/albums/<chemin>/.
   */
  source?: string;
  /**
   * Téléchargement des photos (bouton « Télécharger », sélection en ZIP, galerie complète).
   * Par défaut : réglage de la catégorie, sinon `siteConfig.downloads.photos`.
   */
  downloadEnabled?: boolean;
  /** Ancien nom de `downloadEnabled` (toujours accepté). */
  allowDownload?: boolean;
  /** Textes des chapitres (sous-dossiers 01-avant-match/, 02-action/…). */
  chapters?: Record<string, ChapterNote>;
  /** Photographe crédité (par défaut : le nom du site). */
  photographer?: string;
};

export type Album = Omit<AlbumInput, "match" | "chapters" | "cover" | "title" | "location" | "event" | "source" | "downloadEnabled" | "allowDownload"> & {
  title: string;
  href: string;
  /** Chemin complet depuis /albums : catégories puis slug de l'album. */
  path: string[];
  /** Dossier des photos dans public/images/. */
  folder: string;
  category: Category;
  match?: MatchInfo;
  location: string | null;
  event: string;
  /** Toutes les photos, dans l'ordre des chapitres. */
  photos: Photo[];
  /** Chapitres du reportage (vide si les photos ne sont pas réparties en sous-dossiers). */
  chapters: Chapter[];
  /** Photo de couverture, ou null tant que l'album n'a pas de photos. */
  cover: Photo | null;
  /** Téléchargement autorisé (règle résolue : album → catégorie → réglage global). */
  downloadEnabled: boolean;
};

export type Service = {
  slug: string;
  title: string;
  /** Type de prestation affiché en libellé. */
  format: string;
  description: string;
  deliverables: string[];
  photoId: string;
};

/* ----------------------------------------------------------------- vidéos */

/** Une vidéo telle que déclarée dans src/data/videos.ts. */
export type VideoInput = {
  /** Fin de l'adresse (/videos/#<slug>), commence par la date : « 11-10-2026-leo-racing ». */
  slug: string;
  /** Titre affiché, tel qu'écrit dans le nom du fichier : « Léo – Racing ». */
  title: string;
  /** AAAA-MM-JJ */
  date: string;
  /** Nom du fichier dans le dossier « Vidéo à rajouter » (lu par `npm run videos`). */
  source: string;
  /** Album photo du même match (son slug) : logos, sport et lien « Photos du match ». */
  album?: string;
  description?: string;
  /** Seconde de la vidéo utilisée comme image d'aperçu (par défaut : au premier tiers). */
  posterAt?: number;
  /** Début, en secondes, des 4 courts extraits de l'aperçu animé (par défaut : répartis sur la vidéo). */
  teaser?: number[];
  /** Vidéo « À la une » en tête de la page Vidéos (par défaut : la plus récente). */
  featured?: boolean;
  /** Sans album : club (logo) et sport de la vidéo. */
  club?: ClubId;
  sport?: Sport;
  downloadEnabled?: boolean;
};

/**
 * Vidéo annoncée : sa fiche existe, mais pas encore ses fichiers (vidéo pas encore
 * déposée ou `npm run videos` pas encore lancé). Affichée « Vidéo à venir ».
 */
export type UpcomingVideo = Pick<Video, "slug" | "title" | "date" | "description" | "sport" | "crests" | "album">;

/** Un fichier vidéo publié. */
export type VideoFile = { src: string; width: number; height: number; bytes: number };

/** Une vidéo prête à afficher (fiche + fichiers préparés par `npm run videos`). */
export type Video = {
  slug: string;
  title: string;
  date: string;
  description?: string;
  /** /videos/#<slug> */
  href: string;
  /** Sport affiché : « Hockey ». */
  sport: string | null;
  /** Logos des équipes (ou du club, de la compétition). */
  crests: Crest[];
  /** Album photo du même match. */
  album: { title: string; href: string; context: string; photoCount: number } | null;
  width: number;
  height: number;
  vertical: boolean;
  /** Durée en secondes. */
  duration: number;
  color: string;
  blurDataURL: string;
  poster: { avif: string; webp: string; src: string; width: number; height: number };
  /** Le fichier vidéo (720p), lu sur place et téléchargé. */
  file: VideoFile;
  /** Aperçu muet de quelques secondes, joué au survol. */
  teaser: string;
  /** Planche de vignettes (survol de la barre de lecture). */
  storyboard: { src: string; interval: number; columns: number; count: number; width: number; height: number };
  /** Fichier à télécharger (le même, au nom propre), ou null si le téléchargement est désactivé. */
  download: { src: string; filename: string; bytes: number } | null;
  featured: boolean;
};
