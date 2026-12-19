import { clubs } from "@/data/clubs";
import { services } from "@/data/services";
import { albumCrests, categoryContext, disciplineLabel, getAlbums, getAllCategories, getCategories } from "@/lib/albums";
import type { SearchItem } from "@/lib/search";
import type { Album, Category, Crest } from "@/lib/types";
import { dateKeywords, formatDate } from "@/lib/utils";

/**
 * Mots qu'un visiteur tape à la place de ceux du site (« Charleroi femmes » pour
 * « Charleroi Women A », « foot » pour « football »). Ajoutés aux mots-clés quand
 * le mot de gauche y figure (mot entier, accents et majuscules indifférents).
 */
const SYNONYMS: [RegExp, string][] = [
  [/\b(women|dames|feminines?)\b/i, "femmes féminines dames women filles"],
  [/\b(men|messieurs|hommes)\b/i, "hommes messieurs men garçons"],
  [/\bu\d{2}/i, "jeunes jeunesse youth"],
  [/\bfootball\b/i, "foot soccer"],
  [/\bbasket-ball\b/i, "basket basketball"],
  [/\bhockey sur gazon\b/i, "field hockey outdoor"],
  [/\b(hockey en salle|indoor)\b/i, "hockey en salle indoor zaalhockey salle"],
];
const plain = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function withSynonyms(text: string) {
  const extra = SYNONYMS.filter(([pattern]) => pattern.test(plain(text))).map(([, words]) => words);
  return extra.length ? `${text} ${extra.join(" ")}` : text;
}

/** Autres noms d'un club (src/data/clubs.ts) : « Sporting Charleroi », « RCSC »… */
const clubNames = (crest: Crest | null | undefined) => {
  if (!crest) return [];
  const club: { name: string; aliases?: string[] } = clubs[crest.id];
  return [club.name, ...(club.aliases ?? [])];
};

/** Tout ce qu'un visiteur peut taper pour retrouver un album. */
export function albumKeywords(album: Album) {
  const { category } = album;
  const words = [
    disciplineLabel(category),
    categoryContext(category),
    category.fullTitle,
    category.kicker,
    category.crest?.name,
    album.event,
    ...(album.teams ?? []),
    ...(album.match
      ? [album.match.home, album.match.away, album.match.homeShort, album.match.awayShort, album.match.level, ...album.match.original, album.match.competition, album.match.round, "match", album.match.score?.join("-")]
      : []),
    ...albumCrests(album).flatMap(clubNames),
    ...clubNames(category.crest),
    album.location,
    dateKeywords(album.date),
  ]
    .filter(Boolean)
    .join(" ");
  return withSynonyms(words);
}

/** Vignette : la couverture, sinon le logo du club ou de la compétition. */
function thumbOf(cover: Album["cover"], crest: Category["crest"]): SearchItem["thumb"] {
  if (cover) return { src: cover.src, color: cover.color };
  return crest ? { src: crest.src, logo: true } : undefined;
}

/** Index construit au build à partir des données (quelques Ko). Les albums privés en sont exclus. */
export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];

  for (const album of getAlbums()) {
    items.push({
      type: "Album",
      title: album.title,
      href: album.href,
      context: categoryContext(album.category),
      keywords: albumKeywords(album),
      thumb: thumbOf(album.cover, albumCrests(album)[0] ?? null),
      date: formatDate(album.date),
      count: album.photos.length,
    });
  }

  for (const category of getAllCategories()) {
    items.push({
      type: "Catégorie",
      title: category.fullTitle,
      href: category.href,
      context: category.parent ? category.parent.title : category.kicker,
      keywords: withSynonyms(`${disciplineLabel(category)} ${clubNames(category.crest).join(" ")} ${category.children.map((c) => c.title).join(" ")} albums matchs`),
      thumb: thumbOf(category.cover, category.crest),
      count: category.photoCount,
    });
  }

  for (const service of services) {
    items.push({
      type: "Service",
      title: service.title,
      href: `/services#${service.slug}`,
      context: service.format,
      keywords: `${service.description} ${service.deliverables.join(" ")} prestation devis tarif`,
    });
  }

  items.push(
    { type: "Page", title: "Albums", href: "/albums", context: "Tous les clubs, compétitions et matchs", keywords: "albums galeries photos matchs clubs compétitions portfolio" },
    { type: "Page", title: "Retrouver mes photos", href: "/galeries", context: "Recherche par équipe, match ou date", keywords: "mes photos match récupérer télécharger code accès client galeries" },
    {
      type: "Page",
      title: "Football — archive des matchs",
      href: "/football",
      context: "Matchs, clubs, saisons",
      // Les clubs de foot du site (RWDM, Charleroi…), tenus à jour depuis src/data/albums.ts.
      keywords: `football foot soccer matchday archive matchs ${getCategories()
        .filter((c) => c.sport === "football")
        .flatMap((c) => [c.title, ...clubNames(c.crest), ...c.children.map((child) => child.title)])
        .join(" ")}`,
    },
    {
      type: "Page",
      title: "Basket — archive des matchs",
      href: "/basket",
      context: "Matchs, clubs, saisons",
      // Les clubs de basket du site (Royal IV Brussels, Royal Canter Schaerbeek…), tenus à jour depuis src/data/albums.ts.
      keywords: `basket basketball basket-ball matchday archive matchs ${getCategories()
        .filter((c) => c.sport === "basketball")
        .flatMap((c) => [c.title, ...clubNames(c.crest), ...c.children.map((child) => child.title)])
        .join(" ")}`,
    },
    {
      type: "Page",
      title: "Hockey — Outdoor & Indoor",
      href: "/hockey",
      context: "Gazon et salle, tous les clubs",
      keywords: `hockey sur gazon hockey en salle indoor outdoor zaalhockey field hockey ${getCategories()
        .filter((c) => c.sport === "hockey")
        .flatMap((c) => [c.title, ...clubNames(c.crest)])
        .join(" ")}`,
    },
    { type: "Page", title: "Sélection", href: "/selection", context: "Les meilleures photos", keywords: "sélection best of meilleures photos portfolio coups de cœur" },
    { type: "Page", title: "À propos", href: "/about", context: "Rayane, le photographe", keywords: "about biographie rayane van osselt photographe approche valeurs" },
    { type: "Page", title: "Services", href: "/services", context: "Prestations", keywords: "offres prestations devis" },
    { type: "Page", title: "Contact", href: "/contact", context: "Demande de devis", keywords: "email message devis réserver disponibilité" },
  );

  return items;
}
