/**
 * ALBUMS — toute l'arborescence du site, en un seul endroit :
 *
 *   Albums → Club / Compétition → (sous-catégorie) → Match → Photos
 *
 * L'ordre des catégories ici = l'ordre du menu et des pages. Les matchs, eux,
 * peuvent être écrits dans n'importe quel ordre : le site les trie
 * automatiquement par date, du plus récent au plus ancien.
 *
 * ─── Ajouter un match ──────────────────────────────────────────────────────
 * 1. Déposez les photos dans « Dossier photos », un dossier par match, rangé comme
 *    le site : Club/Équipe/AAAA-MM-JJ Équipe A vs Équipe B
 *    (ex. « Daring/Messieurs 1/2026-10-18 Daring H1 vs Orée H1 »), photos directement
 *    dedans — un sous-dossier devient un chapitre (voir plus bas).
 * 2. Une entrée dans `albums` de la bonne catégorie, avec le chemin de ce dossier
 *    (`npm run photos` l'affiche toute prête pour chaque nouveau dossier) :
 *      { slug: "18-10-2026-daring-h1-oree-h1", date: "2026-10-18",
 *        match: { home: "Daring H1", away: "Orée H1" },
 *        source: "Daring/Messieurs 1/2026-10-18 Daring H1 vs Orée H1" },
 *    → titre « Daring H1 vs Orée H1 », adresse /albums/daring/messieurs-1/18-10-2026-daring-h1-oree-h1
 *      (le slug commence par la date JJ-MM-AAAA : une incohérence bloque le build).
 * 3. `npm run dev` / `npm run build` (ou `npm run photos`) : les versions web
 *    (AVIF, WebP, toutes tailles) et les fichiers à télécharger sont générés
 *    automatiquement. Un dossier de « Dossier photos » relié à aucun album est signalé.
 *
 * Noms de dossiers : la date en AAAA-MM-JJ en tête (tri par date dans le Finder), ni
 * « : » ni « / » (interdits sous Windows), pas d'espace en fin de nom.
 *
 * Facultatif : `location` (lieu), `description`, `cover` (fichier de couverture),
 * `featured: true` (album phare, sans effet visible : la une de l'accueil se règle dans
 * src/data/content.ts, `homeContent.featuredAlbums`), `match.score`, `match.competition`,
 * `match.round`, `downloadEnabled`. Rien n'est affiché tant que ce n'est pas renseigné.
 * Le logo de chaque équipe est reconnu automatiquement (voir src/data/clubs.ts).
 *
 * ─── Ajouter une catégorie ─────────────────────────────────────────────────
 * Un objet { slug, title, sport, club?, albums } ci-dessous. Des sous-catégories
 * (`children`) peuvent être imbriquées sur autant de niveaux que nécessaire —
 * ex. Club → Saison → Compétition → Match. Menu, pages, recherche, plan du site
 * et images de partage sont générés automatiquement.
 * `sport` : "hockey", "football", "rugby", "basketball", "other-sports", "concerts",
 * "events", "brands" ou "portraits" — une catégorie n'apparaît qu'avec des photos.
 *
 * ─── Hockey : Outdoor Season / Indoor Season ──────────────────────────────
 * Le hockey sur gazon est la saison par défaut. Hockey en salle : `season: "indoor"`
 * sur la catégorie (hérité par ses sous-catégories), ex. la catégorie « Indoor Season »
 * (slug hockey-indoor) → Saison 2026-2027 → albums. Photos rangées dans
 * « Dossier photos/Indoor Season/Saison 2026-2027/<date> <titre>/ ». La page /hockey,
 * le menu (« Hockey · Indoor ») et les textes alternatifs (« hockey en salle ») suivent.
 *
 * ─── Un match sous deux clubs ──────────────────────────────────────────────
 * Un album est rangé dans une seule catégorie (son adresse). Pour le montrer aussi
 * sous l'adversaire, sans doubler les photos : `include: ["<slug de l'album>"]`
 * dans la catégorie de l'adversaire, ex. `{ slug: "messieurs-1", title: "Messieurs 1",
 * include: ["18-10-2026-daring-h1-oree-h1"] }` sous Orée.
 *
 * ─── Reportage en chapitres ────────────────────────────────────────────────
 * Les sous-dossiers du dossier d'un match deviennent des chapitres, dans l'ordre
 * de leur nom (ex. « Belgique » puis « Pays-Bas », ou 01-avant-match/, 02-action/…).
 * Titre et texte facultatifs : `chapters: { "pays-bas": { title: "Pays-Bas", text: "…" } }`.
 *
 * ─── Téléchargement ────────────────────────────────────────────────────────
 * Réglage global dans src/config/site.ts (`downloads.photos`). Une catégorie ou un
 * album peut le changer : `downloadEnabled: false` (consultation seule) ou `true`.
 *
 * ─── Album privé (client) ──────────────────────────────────────────────────
 * `private: true` + `accessCode: "CODE"` (+ `downloadEnabled: true`). Voir le README.
 */
import type { CategoryInput } from "@/lib/types";

/** Titres des chapitres « équipe » des matchs internationaux. */
const NATIONS = { belgique: { title: "Belgique" }, "pays-bas": { title: "Pays-Bas" } };

export const albumTree: CategoryInput[] = [
  {
    // En tête du menu, des pages et de la grille des albums : l'album le plus prestigieux.
    slug: "fih-pro-league",
    title: "FIH Pro League",
    kicker: "Hockey · International",
    sport: "hockey",
    club: "fih-pro-league",
    children: [
      {
        slug: "hommes",
        title: "Hommes",
        albums: [
          {
            slug: "27-06-2026-belgique-pays-bas-men",
            date: "2026-06-27",
            match: { home: "Belgique", away: "Pays-Bas" },
            source: "FIH Pro League/Hommes/2026-06-27 Belgique vs Pays-Bas",
            cover: "belgique/IMG_3563.jpg",
            featured: true,
            chapters: NATIONS,
          },
        ],
      },
      {
        slug: "femmes",
        title: "Femmes",
        albums: [
          {
            slug: "28-06-2026-belgique-pays-bas-women",
            date: "2026-06-28",
            match: { home: "Belgique", away: "Pays-Bas" },
            source: "FIH Pro League/Femmes/2026-06-28 Belgique vs Pays-Bas",
            cover: "belgique/IMG_3851.jpg",
            featured: true,
            chapters: NATIONS,
          },
          {
            slug: "27-06-2026-pays-bas-australie-women",
            date: "2026-06-27",
            match: { home: "Pays-Bas", away: "Australie" },
            source: "FIH Pro League/Femmes/2026-06-27 Pays-Bas vs Australie",
            cover: "pays-bas/IMG_3202.jpg",
            featured: true,
            chapters: NATIONS,
          },
        ],
      },
    ],
  },
  {
    // Hockey en salle — Indoor Season. Une sous-catégorie par saison : la suivante s'ajoute
    // à côté (« Saison 2027-2028 »), chaque journée ou match indoor dans `albums`.
    // Dossiers : « Dossier photos/Indoor Season/Saison 2026-2027/AAAA-MM-JJ … ».
    // Un club peut aussi avoir sa propre équipe indoor : `season: "indoor"` sur sa sous-catégorie.
    slug: "hockey-indoor",
    title: "Indoor Season",
    kicker: "Hockey en salle",
    intro: "Le hockey en salle, l'hiver : un terrain plus petit, un jeu plus rapide, des actions qui s'enchaînent à quelques mètres de l'objectif.",
    sport: "hockey",
    season: "indoor",
    club: "indoor",
    children: [
      {
        slug: "2026-2027",
        title: "Saison 2026-2027",
        albums: [
          {
            // 33 photos (IMG_2711 → 2794), déposées le 23/12 dans « Daring uccle 201226 » à la racine : dernier match
            // de la journée. Daring en rouge, Uccle Sport en bleu ciel, noms lus aussi sur le tableau d'affichage.
            // Score final non fourni (2 – 2 affiché sur IMG_2775, match en cours) : ne pas l'inventer.
            // Originaux pleine résolution (370 Mo) ramenés à 2 048 px (24 Mo) ; copies sur le Bureau,
            // « Portofolio Photos - Originaux pleine résolution ». Couverture : IMG_2727, duel des deux équipes.
            slug: "20-12-2026-daring-uccle-sport",
            date: "2026-12-20",
            match: { home: "Daring", away: "Uccle Sport" },
            teams: ["Royal Uccle Sport", "indoor", "hockey en salle", "zaalhockey"],
            source: "Indoor Season/Saison 2026-2027/2026-12-20 Daring vs Uccle Sport",
            cover: "IMG_2727.jpg",
          },
          // Trois albums du même dimanche 20/12/2026, déposés le 22/12 (« Amical 201226 », « Leo 201226 »,
          // « Uccle sport 201226 » à la racine). Titres voulus par Rayane : le club et la date, SANS
          // l'adversaire (ne pas ajouter de `match`). Photos retouchées, 2 048 px, sans date EXIF.
          // Ordre de la carte mémoire : Léopold – Uccle Sport (IMG_2516 → 2613), puis l'Amicale (IMG_2654 → 2703).
          {
            // 7 photos (IMG_2654 → 2691) : l'Amicale en bleu marine. Couverture : IMG_2675, joueur balle au bâton.
            slug: "20-12-2026-amicale",
            date: "2026-12-20",
            title: "Amicale 20/12/2026",
            teams: ["Amicale Anderlecht", "Amicale Anderlecht Avia", "indoor", "hockey en salle", "zaalhockey"],
            source: "Indoor Season/Saison 2026-2027/2026-12-20 Amicale",
            cover: "IMG_2675.jpg",
          },
          {
            // 33 photos (IMG_2516 → 2703) : le Léopold en rayé rouge et blanc. IMG_2703-Dupliquer est la
            // version noir et blanc de IMG_2703 (retouche voulue, pas un doublon). Couverture : IMG_2528.
            slug: "20-12-2026-leopold",
            date: "2026-12-20",
            title: "Léopold 20/12/2026",
            teams: ["Léopold", "Leopold", "Royal Léopold Club", "indoor", "hockey en salle", "zaalhockey"],
            source: "Indoor Season/Saison 2026-2027/2026-12-20 Léopold",
            cover: "IMG_2528.jpg",
          },
          {
            // 22 photos (IMG_2522 → 2613) : Uccle Sport en bleu ciel. Couverture : IMG_2559, joueur n° 6 de face.
            slug: "20-12-2026-uccle-sport",
            date: "2026-12-20",
            title: "Uccle Sport 20/12/2026",
            teams: ["Uccle Sport", "Royal Uccle Sport", "indoor", "hockey en salle", "zaalhockey"],
            source: "Indoor Season/Saison 2026-2027/2026-12-20 Uccle Sport",
            cover: "IMG_2559.jpg",
          },
          {
            // Rapport de match n° 27592 (capture du 20/12/2026) : dimanche 20 décembre, 15 h 45,
            // Amicale Anderlecht H-1 3 – 2 Daring H-1. 38 photos déposées dans « Daring Indoor - Amicale 201226 »
            // à la racine, dont 2 doublons (IMG_2379-2, IMG_2381-2 : mêmes pixels) retirés → 36 photos
            // retouchées, 2 048 px, sans date EXIF. Surtout le Daring (en rouge) ; l'Amicale joue en bleu marine.
            // Couverture : IMG_2490, duel Daring – Amicale devant le but, balle au sol.
            slug: "20-12-2026-amicale-anderlecht-h1-daring-h1",
            date: "2026-12-20",
            match: { home: "Amicale Anderlecht H1", away: "Daring H1", score: [3, 2] },
            teams: ["Amicale Anderlecht Avia", "indoor", "hockey en salle", "zaalhockey"],
            source: "Indoor Season/Saison 2026-2027/2026-12-20 Amicale Anderlecht H1 vs Daring H1",
            cover: "IMG_2490.jpg",
          },
          {
            // Dossier déposé « Indoor 06-12-2026 » ; date confirmée par Rayane le 06/12/2026 :
            // samedi 5 décembre (EXIF 13 h 08 → 15 h 20). Chapitres : Royal Uccle Sport face au
            // Royal Racing Club de Bruxelles, puis Royal Léopold Club. Aucune autre équipe à nommer.
            slug: "05-12-2026-journee-indoor",
            date: "2026-12-05",
            title: "Journée indoor",
            event: "Journée indoor",
            description: "Hockey en salle féminin, le même après-midi : Uccle Sport face au Racing, puis Léopold. Deux chapitres.",
            teams: ["Uccle Sport", "Royal Uccle Sport", "Racing", "Royal Racing Club de Bruxelles", "Léopold", "Royal Léopold Club", "indoor", "hockey en salle", "zaalhockey"],
            source: "Indoor Season/Saison 2026-2027/2026-12-05 Journée indoor",
            cover: "IMG_0768.jpg",
            chapters: {
              "uccle-sport-vs-racing": { title: "Uccle Sport vs Racing" },
              leopold: { title: "Léopold" },
            },
          },
        ],
      },
    ],
  },
  {
    // Menu « Daring » → Dames 1 / Messieurs 1 / U19B1.
    // Anciennes adresses (/albums/daring-h1/…, /albums/daring/h1/…) redirigées : voir `legacyPaths` plus bas.
    slug: "daring",
    title: "Daring",
    sport: "hockey",
    club: "daring",
    children: [
      {
        slug: "dames-1",
        title: "Dames 1",
        albums: [
          {
            // Originaux pleine résolution (392 Mo) ramenés à 2 048 px (26,6 Mo) ; copies sur le Bureau,
            // « Portofolio Photos - Originaux pleine résolution ». EXIF : dimanche 15/11, 12 h 42 → 14 h 33.
            slug: "15-11-2026-daring-d1-namur-d1",
            date: "2026-11-15",
            match: { home: "Daring D1", away: "Namur D1" },
            source: "Daring/Dames 1/2026-11-15 Daring D1 vs Namur D1",
            cover: "IMG_8935.JPG",
          },
          {
            slug: "30-05-2026-daring-d1-lara-d1",
            date: "2026-05-30",
            match: { home: "Daring D1", away: "Lara D1" },
            source: "Daring/Dames 1/2026-05-30 Daring D1 vs Lara D1",
            cover: "IMG_2786.jpg",
          },
          {
            // Date lue dans les photos (EXIF) : le dossier d'origine n'en avait pas.
            slug: "17-05-2026-daring-d1-rapid-d1",
            date: "2026-05-17",
            match: { home: "Daring D1", away: "Rapid D1" },
            source: "Daring/Dames 1/2026-05-17 Daring D1 vs Rapid D1",
            cover: "IMG_2187.jpg",
          },
        ],
      },
      {
        slug: "messieurs-1",
        title: "Messieurs 1",
        // Matchs en salle du 20/12/2026 (photos surtout du Daring, mêmes joueurs) : rangés sous Indoor Season,
        // montrés aussi ici pour qu'on les trouve depuis la page du Daring — sans doubler les photos.
        include: ["20-12-2026-daring-uccle-sport", "20-12-2026-amicale-anderlecht-h1-daring-h1"],
        albums: [
          {
            slug: "20-09-2026-daring-h1-leo-h1",
            date: "2026-09-20",
            match: { home: "Daring H1", away: "Leo H1" },
            source: "Daring/Messieurs 1/2026-09-20 Daring H1 vs Leo H1",
            cover: "IMG_6725.jpg",
          },
          {
            slug: "23-05-2026-daring-h1-namur-h1",
            date: "2026-05-23",
            match: { home: "Daring H1", away: "Namur H1" },
            source: "Daring/Messieurs 1/2026-05-23 Daring H1 vs Namur H1",
            cover: "IMG_2582.jpg",
          },
          {
            slug: "17-05-2026-daring-h1-victory-h1",
            date: "2026-05-17",
            match: { home: "Daring H1", away: "Victory H1" },
            source: "Daring/Messieurs 1/2026-05-17 Daring H1 vs Victory H1",
            cover: "IMG_2489.jpg",
          },
        ],
      },
      {
        slug: "u19b1",
        title: "U19B1",
        albums: [
          {
            // Date lue dans les photos (EXIF) : le dossier d'origine n'en avait pas.
            slug: "19-09-2026-daring-u19b1-taxandria-h1",
            date: "2026-09-19",
            match: { home: "Daring U19B1", away: "Taxandria H1" },
            source: "Daring/U19B1/2026-09-19 Daring U19B1 vs Taxandria H1",
            cover: "IMG_6074.jpg",
          },
        ],
      },
    ],
  },
  {
    // Photos de La Gantoise seulement (match à l'extérieur, chez Léopold).
    slug: "gantoise",
    title: "La Gantoise",
    sport: "hockey",
    club: "gantoise",
    children: [
      {
        slug: "dames-1",
        title: "Dames 1",
        albums: [
          {
            slug: "25-10-2026-leopold-d1-gantoise-d1",
            date: "2026-10-25",
            match: { home: "Léopold D1", away: "Gantoise D1" },
            source: "La Gantoise/Dames 1/2026-10-25 Léopold D1 vs Gantoise D1",
            cover: "IMG_8539.jpg",
          },
        ],
      },
    ],
  },
  {
    slug: "leopold",
    title: "Léopold",
    sport: "hockey",
    club: "leopold",
    children: [
      {
        slug: "messieurs-1",
        title: "Messieurs 1",
        albums: [
          {
            slug: "11-10-2026-leopold-h1-racing-h1",
            date: "2026-10-11",
            match: { home: "Léopold H1", away: "Racing H1" },
            source: "Léopold/Messieurs 1/2026-10-11 Léopold H1 vs Racing H1",
            cover: "IMG_8099.jpg",
          },
          {
            slug: "20-09-2026-daring-h1-leopold-h1",
            date: "2026-09-20",
            match: { home: "Daring H1", away: "Léopold H1" },
            source: "Léopold/Messieurs 1/2026-09-20 Daring H1 vs Léopold H1",
            cover: "IMG_6544.jpg",
          },
        ],
      },
    ],
  },
  {
    slug: "louvain-la-neuve",
    title: "Louvain-la-Neuve",
    sport: "hockey",
    club: "louvain-la-neuve",
    children: [
      {
        slug: "dames-1",
        title: "Dames 1",
        albums: [
          {
            slug: "04-10-2026-white-star-d1-louvain-la-neuve-d1",
            date: "2026-10-04",
            match: { home: "White Star D1", away: "Louvain-la-Neuve D1" },
            source: "Louvain-la-Neuve/Dames 1/2026-10-04 White Star D1 vs Louvain-la-Neuve D1",
            cover: "IMG_7378.jpg",
          },
        ],
      },
    ],
  },
  {
    slug: "uccle-sport",
    title: "Uccle Sport",
    sport: "hockey",
    club: "uccle-sport",
    children: [
      {
        slug: "u19b1",
        title: "U19B1",
        albums: [
          {
            slug: "17-10-2026-uccle-sport-u19b1-pingouin-u19b1",
            date: "2026-10-17",
            match: { home: "Uccle Sport U19B1", away: "Pingouin U19B1" },
            source: "Uccle Sport/U19B1/2026-10-17 Uccle Sport U19B1 vs Pingouin U19B1",
            cover: "IMG_8349.jpg",
          },
        ],
      },
      {
        slug: "u19g1",
        title: "U19G1",
        albums: [
          {
            slug: "21-11-2026-uccle-sport-u19g1-victory-u19g1",
            date: "2026-11-21",
            match: { home: "Uccle Sport U19G1", away: "Victory U19G1" },
            source: "Uccle Sport/U19G1/2026-11-21 Uccle Sport U19G1 vs Victory U19G1",
            cover: "IMG_9520.jpg",
          },
        ],
      },
    ],
  },
  {
    // Photos de Waterloo seulement (match à l'extérieur, chez le Daring).
    slug: "waterloo-ducks",
    title: "Waterloo Ducks",
    sport: "hockey",
    club: "waterloo-ducks",
    children: [
      {
        slug: "messieurs-1",
        title: "Messieurs 1",
        albums: [
          {
            slug: "25-10-2026-daring-h1-waterloo-ducks-h1",
            date: "2026-10-25",
            match: { home: "Daring H1", away: "Waterloo Ducks H1" },
            source: "Waterloo Ducks/Messieurs 1/2026-10-25 Daring H1 vs Waterloo Ducks H1",
            cover: "IMG_8679.jpg",
          },
        ],
      },
    ],
  },
  {
    slug: "white-star",
    title: "White Star",
    sport: "hockey",
    club: "white-star",
    children: [
      {
        slug: "messieurs-1",
        title: "Messieurs 1",
        albums: [
          {
            slug: "04-10-2026-white-star-h1-louvain-la-neuve-h1",
            date: "2026-10-04",
            match: { home: "White Star H1", away: "Louvain-la-Neuve H1" },
            source: "White Star/Messieurs 1/2026-10-04 White Star H1 vs Louvain-la-Neuve H1",
            cover: "IMG_7579.jpg",
          },
        ],
      },
    ],
  },
  {
    slug: "woluwe",
    title: "Woluwe Hockey Club",
    sport: "hockey",
    club: "woluwe",
    children: [
      {
        slug: "messieurs-1",
        title: "Messieurs 1",
        albums: [
          {
            slug: "30-05-2026-woluwe-h1-langeveld-h1",
            date: "2026-05-30",
            match: { home: "Woluwe H1", away: "Langeveld H1" },
            source: "Woluwe Hockey Club/Messieurs 1/2026-05-30 Woluwe H1 vs Langeveld H1",
            cover: "IMG_2881.jpg",
          },
        ],
      },
    ],
  },
  {
    slug: "wolvendael",
    title: "Wolvendael",
    sport: "hockey",
    club: "wolvendael",
    children: [
      {
        slug: "messieurs-1",
        title: "Messieurs 1",
        albums: [
          {
            slug: "09-08-2026-wolvendael-h1-amical-h1",
            date: "2026-08-09",
            match: { home: "Wolvendael H1", away: "Amical H1", competition: "Match de préparation" },
            source: "Wolvendael/Messieurs 1/2026-08-09 Wolvendael H1 vs Amical H1 (préparation)",
            cover: "IMG_4511.jpg",
          },
          {
            slug: "06-08-2026-wolvendael-h1-la-louviere-h1",
            date: "2026-08-06",
            match: { home: "Wolvendael H1", away: "La Louvière H1", competition: "Match de préparation" },
            source: "Wolvendael/Messieurs 1/2026-08-06 Wolvendael H1 vs La Louvière H1 (préparation)",
            cover: "IMG_4276.jpg",
          },
        ],
      },
    ],
  },
  {
    slug: "rugby",
    title: "Rugby",
    sport: "rugby",
    club: "rugby",
    albums: [
      {
        slug: "16-05-2026-rugby-final-d1",
        date: "2026-05-16",
        title: "Rugby Final D1",
        description: "Finale féminine du championnat de Belgique.",
        source: "Rugby/2026-05-16 Rugby Final D1",
        cover: "IMG_2130.jpg",
        featured: true,
      },
    ],
  },
  {
    // Club → saisons : la saison suivante s'ajoute à côté (« Saison 2027-2028 »).
    slug: "rwdm",
    title: "RWDM",
    sport: "football",
    club: "rwdm",
    children: [
      {
        slug: "2026-2027",
        title: "Saison 2026-2027",
        albums: [
          {
            // Date lue dans les photos (EXIF : samedi 14/11, 20 h 28 → 23 h 02) ; dossier d'origine « RWDM Photo 15:11:26 ».
            slug: "14-11-2026-rwdm-habay-la-neuve",
            date: "2026-11-14",
            match: { home: "RWDM", away: "Habay-la-Neuve", score: [1, 1] },
            source: "RWDM/Saison 2026-2027/2026-11-14 RWDM vs Habay-la-Neuve",
            cover: "IMG_8790.jpg",
          },
          {
            slug: "03-10-2026-union-sg-b-rwdm",
            date: "2026-10-03",
            match: { home: "Union SG B", away: "RWDM" },
            source: "RWDM/Saison 2026-2027/2026-10-03 Union SG B vs RWDM",
            cover: "IMG_7016.jpg",
          },
          {
            slug: "12-09-2026-rwdm-charleroi-b",
            date: "2026-09-12",
            // Pas de logo : rien n'indique de quel club de Charleroi il s'agit (Sporting ou un autre).
            match: { home: "RWDM", away: "Charleroi B", awayClub: null },
            source: "RWDM/Saison 2026-2027/2026-09-12 RWDM vs Charleroi B",
            cover: "IMG_5957.jpg",
            featured: true,
          },
          {
            slug: "29-08-2026-rwdm-flenu",
            date: "2026-08-29",
            match: { home: "RWDM", away: "Flénu" },
            source: "RWDM/Saison 2026-2027/2026-08-29 RWDM vs Flénu",
            cover: "IMG_5093.jpg",
          },
        ],
      },
    ],
  },
  {
    // Football, après le RWDM : le Sporting de Charleroi, équipe féminine A.
    slug: "charleroi",
    title: "Charleroi",
    sport: "football",
    club: "charleroi",
    children: [
      {
        slug: "women-a",
        title: "Women A",
        albums: [
          {
            // Date donnée par le photographe (les photos exportées n'ont plus de date EXIF). Compteur de
            // l'appareil repassé de IMG_9999 à IMG_0001 pendant le match : IMG_0xxx renommées IMG_1xxxx.
            slug: "28-11-2026-charleroi-women-a-union-women-a",
            date: "2026-11-28",
            match: { home: "Charleroi Women A", away: "Union Women A" },
            source: "Charleroi/Women A/2026-11-28 Charleroi Women A vs Union Women A",
            cover: "IMG_9983.jpg",
          },
        ],
      },
    ],
  },
  {
    // Basket (page /basket), ajouté le 19/12/2026 : Royal IV Brussels puis Royal Canter Schaerbeek.
    // Club → Équipe → Match, comme le hockey : l'équipe A (« Royal IV Brussels A » sur la feuille de match).
    slug: "royal-iv-brussels",
    title: "Royal IV Brussels",
    sport: "basketball",
    club: "royal-iv-brussels",
    children: [
      {
        slug: "equipe-a",
        title: "Équipe A",
        albums: [
          {
            // Feuille de match n° NAHSE21AKF13, samedi 19/12/2026 : Royal IV Brussels A 60 – 72 Amon Jeugd Gentson A.
            // 84 photos retouchées (2 048 px, sans date EXIF : date de la feuille de match), déposées le 19/12 dans
            // « Basket - Royal 4 » à la racine puis rangées ici. Royal IV en noir, Gentson en rouge.
            // Couverture : IMG_1875, le n° 0 du Royal IV ballon en main entre deux défenseurs de Gentson.
            slug: "19-12-2026-royal-iv-brussels-a-amon-jeugd-gentson-a",
            date: "2026-12-19",
            match: { home: "Royal IV Brussels A", away: "Amon Jeugd Gentson A", score: [60, 72] },
            source: "Royal IV Brussels/Équipe A/2026-12-19 Royal IV Brussels A vs Amon Jeugd Gentson A",
            cover: "IMG_1875.jpg",
            // Album phare, comme la Pro League, la finale de rugby et RWDM – Charleroi B. Sa place
            // « À la une » sur l'accueil (demande du 20/12/2026) se règle dans src/data/content.ts.
            featured: true,
          },
        ],
      },
    ],
  },
  {
    // Pas encore de match photographié : la page du club affiche « Les albums de cette catégorie arrivent bientôt ».
    // Premier match : ajouter `children: [{ slug: "equipe-a", title: "Équipe A", albums: [ … ] }]` (ou l'équipe concernée).
    slug: "canter-schaerbeek",
    title: "Royal Canter Schaerbeek",
    sport: "basketball",
    club: "canter-schaerbeek",
  },
];

/**
 * Anciennes adresses → nouvelles, pour ne casser aucun lien déjà partagé :
 * - une catégorie déplacée, avec tous ses albums
 *   (/albums/white-star-h1/<match> → /albums/white-star/messieurs-1/<match>) ;
 * - un album renommé (adversaire ou date corrigés…).
 */
export const legacyPaths: Record<string, string> = {
  "daring-dames-1": "daring/dames-1",
  "daring-h1": "daring/messieurs-1",
  "daring-u19b1": "daring/u19b1",
  "leopold-h1": "leopold/messieurs-1",
  // Rangement du 27/10/2026 : chaque club découpé en équipes (Club → Équipe → Match).
  "daring/h1": "daring/messieurs-1",
  "leopold/messieurs": "leopold/messieurs-1",
  "louvain-la-neuve-d1": "louvain-la-neuve/dames-1",
  "rwdm-2026-2027": "rwdm/2026-2027",
  "waterloo-ducks/h1": "waterloo-ducks/messieurs-1",
  "white-star-h1": "white-star/messieurs-1",
  "woluwe-hockey-club-h1": "woluwe/messieurs-1",
  "wolvendael-h1": "wolvendael/messieurs-1",
  // Adversaire corrigé le 13/10/2026 : Langeveld (et non Sukel).
  "woluwe-hockey-club-h1/30-05-2026-woluwe-h1-sukel-h1": "woluwe/messieurs-1/30-05-2026-woluwe-h1-langeveld-h1",
  // Déplacés le 23/10/2026 : photos de Waterloo et de La Gantoise seulement.
  "daring/h1/25-10-2026-daring-h1-waterloo-ducks-h1": "waterloo-ducks/messieurs-1/25-10-2026-daring-h1-waterloo-ducks-h1",
  "leopold/dames-1/24-10-2026-leopold-d1-gantoise-d1": "gantoise/dames-1/25-10-2026-leopold-d1-gantoise-d1",
  // Date corrigée le 26/10/2026 : match joué le 25/10 (et non le 24).
  "gantoise/dames-1/24-10-2026-leopold-d1-gantoise-d1": "gantoise/dames-1/25-10-2026-leopold-d1-gantoise-d1",
};
