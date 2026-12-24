/**
 * Clubs et compétitions : déclarés une seule fois, réutilisés partout
 * (menu, pages d'albums, fiches de match, images de partage).
 *
 * Ajouter un club :
 *   1. une ligne ci-dessous, ex. `embourg: { name: "Embourg" }` ;
 *   2. son logo dans assets/logos/embourg.png (même identifiant) ;
 *   3. `npm run logos` (lancé automatiquement par `npm run dev` et `npm run build`).
 *
 * Le logo apparaît alors tout seul à côté de chaque équipe dont le nom commence
 * par `name` ou par l'un des `aliases` (« Embourg D1 », « Embourg H1 »…).
 * Sans fichier logo, le club s'affiche simplement sans logo — rien n'est inventé.
 */
import type { ClubInput } from "@/lib/types";

export const clubs = {
  // Hockey en salle, 20/12/2026 (Amicale Anderlecht H1 – Daring H1). Logo fourni le 20/12 (225 px,
  // fond bleu marine retiré autour de l'écusson par `npm run logos`). Pas d'alias « Amical » :
  // « Amical H1 » (Wolvendael, 09/08) est un match amical, pas ce club.
  "amicale-anderlecht": { name: "Amicale Anderlecht", aliases: ["Amicale Anderlecht Avia", "Amicale"] },
  daring: { name: "Daring" },
  gantoise: { name: "La Gantoise", aliases: ["Gantoise"] },
  leopold: { name: "Léopold", aliases: ["Leopold", "Leo"] },
  "louvain-la-neuve": { name: "Louvain-la-Neuve" },
  rwdm: { name: "RWDM" },
  // Logo détouré le 29/11/2026 depuis le fichier fourni (fond zébré retiré).
  charleroi: { name: "Charleroi", aliases: ["Sporting Charleroi", "Sporting de Charleroi", "RCSC"] },
  "uccle-sport": { name: "Uccle Sport", aliases: ["Royal Uccle Sport"] },
  "waterloo-ducks": { name: "Waterloo Ducks", aliases: ["Waterloo"] },
  "white-star": { name: "White Star" },
  woluwe: { name: "Woluwe Hockey Club", aliases: ["Woluwe"] },
  wolvendael: { name: "Wolvendael" },
  // Basket — logos fournis le 19/12/2026. Nom officiel tel qu'écrit sur chaque logo ;
  // les autres orthographes (« Royal 4 Brussels », « Cantor ») restent reconnues.
  "royal-iv-brussels": { name: "Royal IV Brussels", aliases: ["Royal 4 Brussels"] },
  "canter-schaerbeek": { name: "Royal Canter Schaerbeek", aliases: ["Canter Schaerbeek", "Royal Cantor Schaerbeek", "Cantor Schaerbeek"] },
  // Adversaire du Royal IV Brussels A le 19/12/2026. Logo officiel fourni le 19/12 (400 × 398 px,
  // « 2595-amon-jeugd-gentson.jpg ») : le fond rouge autour du cercle est retiré par `npm run logos`.
  gentson: { name: "Amon Jeugd Gentson", aliases: ["Jeugd Gentson", "Gentson"] },
  "fih-pro-league": { name: "FIH Pro League", kind: "competition" },
  // Logo de la catégorie Rugby (menu, pages) : jamais reconnu dans un nom d'équipe.
  rugby: { name: "Rugby", kind: "competition" },
  // Icône de la catégorie Indoor Season (salle, crosse et balle) : jamais reconnue dans un nom d'équipe.
  indoor: { name: "Indoor Season", kind: "competition" },
} satisfies Record<string, ClubInput>;

export type ClubId = keyof typeof clubs;
