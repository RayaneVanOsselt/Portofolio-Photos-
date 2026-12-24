#!/usr/bin/env node
/**
 * Exécuté automatiquement après `next build` (voir package.json).
 *
 * Next.js génère les images de partage (Open Graph / Twitter) et les icônes
 * sans extension de fichier. GitHub Pages déduit le type d'un fichier de son
 * extension : on leur en donne une et on met à jour les références dans les
 * pages, pour que navigateurs et réseaux sociaux les reconnaissent comme des images.
 * Les images de partage (PNG de 1,3 Mo) sont converties en JPEG (~150 Ko) :
 * WhatsApp n'affiche plus d'aperçu au-delà d'environ 300 Ko.
 *
 * Les liens des icônes (<link rel="icon">, apple-touch-icon) sont écrits par
 * Next.js sans le sous-dossier de publication (NEXT_PUBLIC_BASE_PATH) : il est
 * ajouté ici, sinon le favicon est introuvable sur GitHub Pages.
 */
import { existsSync } from "node:fs";
import { readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { deflateRawSync } from "node:zlib";
import sharp from "sharp";

const OUT = join(process.cwd(), "out");
const SHARE_ROUTES = ["opengraph-image", "twitter-image"];
const ICON_ROUTES = ["apple-icon", "icon"];
/** Type déclaré des images de partage (balises og:image:type / twitter:image:type), en HTML et dans les données des pages. */
const SHARE_TYPE = /((?:og|twitter):image:type"(?: content="|,"content":"))image\/png/g;
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** Lien relatif d'une icône (« "/icon.png?…" »), sans le sous-dossier de publication. */
const ICON_LINK = /"\/(icon|apple-icon)\.png(?=\?)/g;

if (!existsSync(OUT)) {
  console.error("Dossier out/ introuvable : lancez d'abord `next build`.");
  process.exit(1);
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])))).flat();
}

const files = await walk(OUT);
let renamed = 0;
for (const file of files) {
  if (SHARE_ROUTES.some((name) => file.endsWith(`${sep}${name}`))) {
    await sharp(file).jpeg({ quality: 84, mozjpeg: true }).toFile(`${file}.jpg`);
    await rm(file);
    renamed += 1;
  } else if (ICON_ROUTES.some((name) => file.endsWith(`${sep}${name}`))) {
    await rename(file, `${file}.png`);
    renamed += 1;
  }
}

const sharePattern = new RegExp(`/(${SHARE_ROUTES.join("|")})(?=\\?|")`, "g");
const iconPattern = new RegExp(`/(${ICON_ROUTES.join("|")})(?=\\?|")`, "g");
let updated = 0;
for (const file of files) {
  if (!/\.(html|txt|xml)$/.test(file)) continue;
  const content = await readFile(file, "utf8");
  let next = content.replace(sharePattern, "/$1.jpg").replace(iconPattern, "/$1.png").replace(SHARE_TYPE, "$1image/jpeg");
  if (BASE_PATH) next = next.replace(ICON_LINK, `"${BASE_PATH}/$1.png`);
  if (next !== content) {
    await writeFile(file, next);
    updated += 1;
  }
}

// Fichier interne du pipeline photo (réglages d'encodage) : inutile en ligne.
await rm(join(OUT, "_photos", ".pipeline.json"), { force: true });

/*
 * Fichiers jamais lus en ligne (29/11/2026, ≈ −9 Mo) :
 *   - __next._full.txt : copie identique de index.txt que Next.js écrit pour chaque page ;
 *     le navigateur lit index.txt (navigation) et les autres __next.*.txt (préchargement),
 *     jamais celle-ci (vérifié dans le code de Next.js 16.3) ;
 *   - .pipeline.json des vidéos, .DS_Store, Icon, .gitkeep : fichiers techniques ;
 *   - public/images/** : photos sources des pages (portrait…), recopiées par Next.js mais
 *     jamais affichées — les pages n'utilisent que leurs versions AVIF / WebP (_photos/).
 */
const UNUSED = /(^|\/)(__next\._full\.txt|\.pipeline\.json|\.DS_Store|Icon\r?|\.gitkeep)$/;
const SOURCE_IMAGE = /^images\/.+\.(jpe?g|png|webp|avif|tiff?)$/i;
let pruned = 0;
for (const file of await walk(OUT)) {
  const path = relative(OUT, file).split(sep).join("/");
  if (UNUSED.test(path) || SOURCE_IMAGE.test(path)) {
    await rm(file);
    pruned += 1;
  }
}

// Le site est déjà compilé : GitHub Pages ne doit pas le retraiter avec Jekyll.
await writeFile(join(OUT, ".nojekyll"), "");

/*
 * Poids publié, tel que GitHub le compte : GitHub Pages limite un site à 1 Go, mesuré sur
 * l'archive envoyée par la publication, où les pages et scripts (texte) sont compressés —
 * photos et vidéos, déjà compressées, comptent pour leur taille. Estimation vérifiée le
 * 20/12/2026 à 3 Mo près (archive réelle 917,1 Mo). En Go décimaux, par prudence.
 */
const LIMIT = 1_000_000_000;
const TEXT = /\.(html|txt|js|css|json|xml|svg|webmanifest|map)$/;
let raw = 0;
let counted = 0;
for (const file of await walk(OUT)) {
  const { size } = await stat(file);
  raw += size;
  counted += TEXT.test(file) ? deflateRawSync(await readFile(file), { level: 6 }).length : size;
}
const mb = (bytes) => `${(bytes / 1e6).toFixed(0)} Mo`;

console.log(
  `✓ Export finalisé : ${renamed} image(s) de partage et icône(s) nommées, ${updated} fichier(s) mis à jour, ${pruned} fichier(s) inutiles retirés — site publié : ≈ ${mb(counted)} sur 1 000 Mo comptés par GitHub (${mb(raw)} décompressé), place ≈ ${mb(Math.max(0, LIMIT - counted))}.`,
);
if (counted > LIMIT) console.warn(`⚠ Le site dépasse la limite de 1 Go de GitHub Pages (≈ ${mb(counted)}) : la publication risque d'échouer. Voir README, « Poids du site ».`);
else if (LIMIT - counted < 100_000_000) console.warn(`⚠ Moins de 100 Mo de place sur GitHub Pages (≈ ${mb(LIMIT - counted)}, environ ${Math.floor((LIMIT - counted) / 450_000)} photos) : voir README, « Poids du site ».`);
