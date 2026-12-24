# rayvo.captures0808 — Portfolio photographique

Portfolio de photographie sportive (hockey, rugby, football, basket), publié comme **site statique sur GitHub Pages**. Le code est écrit avec Next.js 16, React 19, TypeScript et Tailwind CSS v4 ; une GitHub Action le compile et ne met en ligne que le site final (HTML, CSS, images).
Direction artistique « billet de match à minuit » : la charte de la marque (Heavy Metal, Satin Linen, Taupe Gray, orange Flamingo · Tango · Jaffa) appliquée au style de la référence *dope.security* — canevas presque noir, **une seule couleur signal** (l'orange) rationnée, titres de section « tamponnés » en monospace très espacé, carte « billet » en verre sur le hero, filets fins au lieu des ombres, boutons pilule.

> ⚠️ **Photo temporaire.** L'accueil, les Services et la grande photo de la page À propos utilisent vos photos de match. Seul le **portrait** de la page À propos est encore une photo libre de droits (Unsplash, signalée « Photo temporaire ») : remplacez-le par votre portrait via `public/images/site/about/` (voir §4 ter). Les albums de matchs n'utilisent jamais de photo temporaire.

---

## 1. Installation

Prérequis : **Node.js 20.9 ou plus récent**.

```bash
npm install
cp .env.example .env.local
```

## 2. Lancement local

```bash
npm run dev
```

Le site est disponible sur <http://localhost:3000>.

| Commande            | Rôle                                                          |
| ------------------- | ------------------------------------------------------------- |
| `npm run dev`       | Serveur de développement                                      |
| `npm run build`     | Compile le site statique dans `out/` (indexe aussi les photos) |
| `npm run lint`      | ESLint                                                        |
| `npm run typecheck` | Vérification TypeScript                                       |
| `npm run photos`    | Pipeline photo : versions AVIF/WebP, fichiers à télécharger, manifest |
| `npm run logos`     | Optimise les logos de `assets/logos/` (WebP + PNG de partage) |
| `npm run brand`     | Décline le logo du site (`assets/brand/`) → `public/brand/` |

## 3. Variables d'environnement

En ligne, tout est fourni automatiquement par la GitHub Action. En local, dans `.env.local` (jamais commité) :

| Variable                           | Rôle                                                                              |
| ---------------------------------- | --------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`             | URL publique, sans `/` final — canonical, sitemap, partages                       |
| `NEXT_PUBLIC_BASE_PATH`            | Sous-dossier de publication (ex. `/Portofolio-Photos-`) — vide en local           |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID`   | EmailJS — identifiant du service e-mail (voir §8)                                 |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`  | EmailJS — identifiant du modèle d'e-mail (voir §8)                                |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`   | EmailJS — clé publique du compte (voir §8)                                        |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Ancien réglage (Web3Forms), utilisé seulement si EmailJS n'est pas renseigné      |

Sans clés EmailJS **en local**, le formulaire fonctionne mais le message est affiché dans la console du navigateur. **En ligne**, le visiteur voit un message l'invitant à vous écrire directement.

## 4. Albums : Club / Compétition → Match → Photos

Toute la section Albums est décrite dans **un seul fichier : `src/data/albums.ts`**. Menu, pages, adresses, recherche, plan du site, images de partage et données Google en sont générés automatiquement.

```
Albums                                   /albums
├── Daring H1                            /albums/daring-h1
│   ├── 20/09/2026 — Daring H1 vs Leo H1 /albums/daring-h1/20-09-2026-daring-h1-leo-h1
│   └── …
├── FIH Pro League                       /albums/fih-pro-league
│   ├── Hommes                           /albums/fih-pro-league/hommes
│   └── Femmes                           /albums/fih-pro-league/femmes
├── Indoor Season (hockey en salle)      /albums/hockey-indoor
│   └── Saison 2026-2027                 /albums/hockey-indoor/2026-2027
│       └── 05/12/2026 — Journée indoor  /albums/hockey-indoor/2026-2027/05-12-2026-journee-indoor
└── …
```

La page **/hockey** regroupe tout le hockey en deux saisons : **Outdoor Season** (gazon, par défaut) et **Indoor Season** (salle). Une catégorie de hockey en salle porte `season: "indoor"` (hérité par ses sous-catégories) : elle apparaît alors dans la partie Indoor de /hockey, dans le menu (« Hockey · Indoor ») et les textes alternatifs disent « hockey en salle ». Prochaine saison indoor : ajouter `{ slug: "2027-2028", title: "Saison 2027-2028", albums: [ … ] }` dans `children` de la catégorie `hockey-indoor`, et ranger les photos dans `Dossier photos/Indoor Season/Saison 2027-2028/`.

La page **/basket** regroupe le basket (catégories `sport: "basketball"`), sur le modèle de /football : Royal IV Brussels puis Royal Canter Schaerbeek, en Club → Équipe → Match comme le hockey. Premier album : Royal IV Brussels A vs Amon Jeugd Gentson A (19/12/2026, 60 – 72), photos dans `Dossier photos/Royal IV Brussels/Équipe A/2026-12-19 Royal IV Brussels A vs Amon Jeugd Gentson A/`. Royal Canter Schaerbeek n'a pas encore de match : sa page annonce que les albums arrivent bientôt.

Disciplines possibles (`sport`) : `hockey`, `football`, `rugby`, `basketball`, `other-sports`, `concerts`, `events`, `brands`, `portraits`. Une discipline sans album n'apparaît nulle part (aucune catégorie vide n'est affichée).

Les matchs sont **triés automatiquement par date**, du plus récent au plus ancien, partout sur le site : l'ordre d'écriture dans le fichier n'a aucune importance.

### Ajouter un match

> **Le guide et le sommaire de toutes vos photos** sont dans **`Dossier photos/_LISEZ-MOI.md`** : règles de rangement, et pour chaque match son dossier, son nombre de photos et son adresse sur le site. Ce fichier se met à jour tout seul à chaque `npm run dev` et à chaque publication.

1. **Déposez les photos** dans `Dossier photos/`, rangées comme le site — `Club/Équipe/AAAA-MM-JJ Équipe A vs Équipe B/`, un dossier par match :

   ```
   Dossier photos/Daring/Messieurs 1/2026-10-18 Daring H1 vs Orée H1/
   ```

   La date en tête (AAAA-MM-JJ) trie les matchs par date dans le Finder. Pas de `:` ni de `/` dans les noms (la date « 18:10:2026 » s'affiche « 18/10/2026 » dans le Finder mais bloque une copie sous Windows), pas d'espace en fin de nom. Les photos vont **directement** dans le dossier du match.

   Exportez-les en JPEG (2048 px sur le grand côté suffit ; le site en tire lui-même des fichiers à télécharger de 1 600 px). Les sous-dossiers deviennent des **chapitres** (ex. `Belgique/`, `Pays-Bas/`, ou `01-avant-match/`, `02-action/`…) : à réserver aux vrais chapitres, un sous-dossier « Daring - Orée 181026 » s'afficherait sous ce nom. Les vidéos ne sont jamais envoyées sur GitHub (voir « Vidéos » ci-dessous).

2. **Une entrée** dans les `albums` de la bonne catégorie, dans `src/data/albums.ts`, avec le chemin de ce dossier. Pas besoin de l'écrire à la main : `npm run photos` repère le nouveau dossier et **affiche la fiche toute prête** (date lue dans le nom du dossier ou dans les photos, équipes lues dans le nom « Daring H1 vs Orée H1 ») — copiez-la, puis complétez les équipes (« Daring H1 ») :

   ```ts
   {
     slug: "18-10-2026-daring-h1-oree-h1",
     date: "2026-10-18",
     match: { home: "Daring H1", away: "Orée H1" },
     source: "Daring/Messieurs 1/2026-10-18 Daring H1 vs Orée H1",
   },
   ```

   - `date` : AAAA-MM-JJ — affichée « 18 octobre 2026 » ;
   - `slug` : commence par la date en JJ-MM-AAAA, puis les équipes, en minuscules sans accents. C'est l'adresse de la page. Une date et un slug incohérents, ou deux fois le même slug, **bloquent le build** avec un message clair ;
   - le titre « Daring H1 vs Orée H1 » est déduit des équipes (ou `title: "Rugby Final D1"` pour un album sans affiche).

   Facultatif — rien n'est affiché tant que ce n'est pas renseigné : `location` (lieu), `description`, `match.score`, `match.competition`, `match.round`, `cover: "IMG_1234.jpg"` (photo de couverture, sinon la première ; `"belgique/IMG_1234.jpg"` dans un chapitre), `featured: true` (mise en avant sur l'accueil), `downloadEnabled: false` (consultation seule).

3. **`npm run dev`** ou **`npm run build`** (ou `npm run photos`) — ou simplement un push sur `main` : la galerie apparaît toute seule. Tant qu'un album n'a pas de photo, sa page affiche « Photos à venir », n'est pas indexée par Google et ne figure pas dans le plan du site ; tout cela bascule automatiquement dès l'ajout des photos. Un dossier de `Dossier photos/` relié à aucun album est signalé.

**Pipeline photo** (`scripts/photos.mjs`) — les originaux ne sont jamais modifiés ni publiés tels quels. Pour chaque photo, dans `public/_photos/` (généré, non commité) :

| Usage | Fichiers | Détail |
| --- | --- | --- |
| Affichage | AVIF 320 · 640 · 1080 · 1600 px | qualité croissante avec la taille (50 → 57), couleurs en 4:2:0 ; ~30 % plus léger que le WebP. L'AVIF 1600 est la plus grande version affichée, Retina compris (pas d'AVIF 2048 : −120 Mo) |
| Repli | WebP 320 px | navigateurs sans AVIF (~3 % des visiteurs) ; au-delà de 320 px, ces navigateurs reçoivent le JPEG à télécharger (plus fin). WebP 640 et 1080 px en plus pour une galerie non téléchargeable |
| Téléchargement | JPEG 1 600 px (grand côté), qualité 78 (mozjpeg), sRGB | nom propre : `rayvo-captures0808-2026-10-18-daring-h1-oree-h1-07.jpg` ; auteur et copyright inscrits ; sert aussi d'image pour Google et de repli pour les navigateurs sans AVIF. Passé de 2 048 à 1 600 px le 20/12/2026 pour gagner de la place ; la haute définition reste sur demande |

Aucune métadonnée privée n'est publiée (ni GPS, ni numéro de série du boîtier) ; les réglages de prise de vue (boîtier, objectif, focale, ouverture, vitesse, ISO) sont affichés dans la visionneuse. Le traitement est **incrémental** : une photo dont le contenu n'a pas changé n'est jamais réencodée (y compris sur GitHub, grâce au cache de la publication), et les fichiers générés d'une photo retirée sont supprimés. Le script signale aussi les fichiers illisibles, les formats non pris en charge (RAW, HEIC : exportez en JPEG) et les doublons, et affiche la **place restante** sur GitHub Pages, en nombre de photos (voir « Poids du site », §10).

L'ordre d'affichage suit le nom de fichier. Le texte alternatif est déduit du nom de fichier (modifiable dans `src/data/photo-manifest.json`, conservé ensuite) et complété par le match : « Célébration du but — Daring H1 vs Leo H1 ». Pour un nom d'appareil (`IMG_1234.jpg`), il devient « Daring H1 vs Leo H1 — photo 12 (hockey sur gazon, 20 septembre 2026) ».

**Galerie** — vues « Éditorial » et « Planche », photos affichées par lots de 24 au défilement (une galerie de 500 photos reste instantanée), images différées hors écran, dimensions réservées (aucun décalage de mise en page), mini-aperçu flou pendant le chargement.

### Ajouter une catégorie (club, équipe, compétition, saison)

Un objet dans `albumTree` :

```ts
{ slug: "oree-h1", title: "Orée H1", sport: "hockey", club: "oree", albums: [ … ] },
```

Des sous-catégories (`children`) peuvent être imbriquées sur autant de niveaux que nécessaire — comme FIH Pro League → Hommes / Femmes, ou plus tard Club → Saison → Compétition → Match. L'ordre du fichier est celui du menu.

**Un match sous deux clubs** — un album est rangé dans une seule catégorie (c'est son adresse). Pour le montrer aussi sous l'adversaire, sans doubler les photos ni le poids du site, la catégorie de l'adversaire liste son slug dans `include` :

```ts
{ slug: "oree", title: "Orée", sport: "hockey", club: "oree",
  children: [{ slug: "h1", title: "H1", include: ["18-10-2026-daring-h1-oree-h1"] }] },
```

Le club apparaît alors dans le menu, avec son logo, et dans les filtres de « Retrouver mes photos » ; ses cartes mènent à l'album d'origine.

### Logos des clubs

1. Une ligne dans `src/data/clubs.ts` : `oree: { name: "Orée" }` (`aliases` pour d'autres écritures, ex. `["Leopold"]`).
2. Le logo dans `assets/logos/oree.png` (même identifiant ; PNG, JPEG ou WebP, fond blanc, transparent ou uni).
3. `npm run logos` (automatique avec `dev` et `build`) : fond uni retiré, marges rognées, WebP de quelques Ko dans `public/logos/` et PNG pour les images de partage.

Le logo s'affiche alors **automatiquement** à côté de chaque équipe dont le nom commence par le nom du club (« Orée H1 », « Orée D1 »…), sur les pages, dans le menu et sur les images de partage — toujours sur une pastille blanche de taille constante, proportions préservées. Un club sans fichier logo s'affiche simplement sans logo. Pour forcer ou retirer un logo sur un match : `match: { …, homeClub: "oree" }` ou `awayClub: null`.

### Albums privés (clients)

Un album peut être réservé à un client (séance, événement privé, club) :

```ts
{
  slug: "12-10-2026-seance-club-xyz-k7p2",   // ajoutez un suffixe difficile à deviner
  date: "2026-10-12",
  title: "Séance Club XYZ",
  private: true,
  accessCode: "XYZ-2026",                   // à communiquer au client
  downloadEnabled: true,                    // téléchargement autorisé pour ce client
}
```

Il n'apparaît ni dans les listes, ni dans la recherche, ni dans le plan du site, et n'est pas indexé par Google. Le client le retrouve sur la page **Retrouver mes photos** (`/galeries`) → « Vous avez reçu un code d'accès ? » (seule l'empreinte du code est publiée). ⚠️ C'est de la **discrétion, pas une sécurité** : le site étant statique, les photos restent accessibles à qui connaît l'adresse exacte.

### Visionneuse, partage et demandes de photos

Clavier (← → Échap), swipe sur mobile (gauche/droite pour naviguer, vers le bas pour fermer), zoom (clic ou double-tap), plein écran, photos voisines préchargées. Chaque photo possède un lien permanent (`…/#photo-<slug>-<numéro>`) ; « Partager » utilise le partage natif du téléphone, ou copie le lien sur ordinateur. « Demander en HD » ouvre le formulaire de contact pré-rempli. L'ancienne adresse `/portfolio` redirige vers `/albums`.

### Téléchargement des photos

Réglage global dans `src/config/site.ts` → `downloads.photos` (activé). Une catégorie ou un album peut le changer avec `downloadEnabled: false` (consultation seule) ou `true` — la règle la plus précise l'emporte (album → catégorie → réglage global). Une galerie en consultation seule n'expose aucun fichier à télécharger.

Quand c'est autorisé :
- **une photo** : bouton « Télécharger » dans la visionneuse — le JPEG haute qualité au nom propre, jamais la vignette ;
- **plusieurs photos** : « Sélectionner » dans la barre de la galerie (ou le cœur dans la visionneuse), puis « Télécharger » : une archive ZIP `…-selection.zip` ;
- **toute la galerie** : « Télécharger la galerie » — confirmation avec le nombre de photos et la taille estimée, progression réelle, annulation possible.

Le site étant statique (GitHub Pages, sans serveur), l'archive est préparée dans le navigateur, sans dépendance : les JPEG sont rangés tels quels (aucune recompression), fichier par fichier. Elle est plafonnée à 400 Mo (`downloads.maxArchiveBytes`) : au-delà, le visiteur est invité à choisir moins de photos plutôt que de saturer son téléphone. Les fichiers ont des noms propres, regroupés dans un dossier au nom de l'événement.

### Vidéos

La page **Vidéos** (`/videos`) met en avant la dernière vidéo (aperçu animé en boucle), puis toutes les autres en cartes : au survol (ou quand la carte occupe l'écran du téléphone), un aperçu muet de 5 s se lance. Un clic ouvre le lecteur plein écran : son, barre de lecture avec aperçu des images, clavier (Espace, ← →, M, F), vidéo suivante, téléchargement (iPhone : « Enregistrer la vidéo » → Photos ; Android : galerie), lien direct partageable (`/videos/#<slug>`). La vidéo apparaît aussi sur l'accueil et sur la page de l'album photo du même match.

**Rapide par construction** : rien n'est téléchargé avant « Lecture » (seulement l'image d'aperçu, en AVIF) ; les MP4 démarrent dès les premiers octets ; 720p à ~2 Mb/s, fluide même en 4G moyenne.

**Vidéo à venir** : une fiche dont le fichier n'est pas encore préparé s'affiche déjà en haut de la page Vidéos, dans un cadre « Vidéo à venir » (titre, date, logos, lien vers l'album). Elle est remplacée toute seule par la vidéo après `npm run videos`.

**Ajouter une vidéo** :
1. déposez le fichier dans le dossier **`Vidéo à rajouter`** (à la racine du projet ; ces originaux ne partent jamais sur GitHub) ;
2. ajoutez sa fiche dans **`src/data/videos.ts`** (titre, date, `source` = nom du fichier, `album` = slug de l'album du même match) — `npm run videos` propose la fiche toute prête, titre et date lus dans le nom du fichier ;
3. lancez **`npm run videos`** : version web 720p (~14 Mo par minute), aperçu animé, images d'aperçu et vignettes, dans `public/_videos/` (≈ 15 s par vidéo ; seules les nouveautés sont traitées) ;
4. commitez et publiez comme d'habitude : `public/_videos/` part avec le site.

**Poids** : les vidéos sont publiées avec le site, que GitHub Pages limite à 1 Go (site ≈ 853 Mo le 17/10/2026 : photos ≈ 725 Mo, vidéos ≈ 91 Mo, pages ≈ 37 Mo — place pour ≈ 190 photos de plus). `npm run photos` affiche la place restante : quand elle manque, on peut héberger les vidéos ailleurs (Cloudflare R2, par exemple) — copier `public/_videos/` sur cet hébergement et indiquer son adresse dans `src/config/site.ts` → `videoHost` suffit. Éviter aussi de réencoder les vidéos déjà publiées (changer les réglages de `scripts/videos.mjs`) : chaque nouvelle version alourdit l'historique GitHub.

Les vidéos d'**origine** ne sont **jamais** envoyées sur GitHub (qui refuse les fichiers de plus de 100 Mo) : `.gitignore` les exclut (`.mp4`, `.mov`, `.webm`, `.avi`, `.mkv`…, majuscules comprises), sauf les versions web de `public/_videos/`. Un garde-fou local refuse en plus tout commit contenant une vidéo hors de `public/_videos/` ou un fichier de plus de 95 Mo, y compris depuis GitHub Desktop. Pour l'installer (ou le mettre à jour) sur un ordinateur :

```bash
cp scripts/git-hooks/pre-commit .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit
```

### Calendrier des matchs

La page **Matchs** (`/matchs`) présente tous les matchs par année puis par mois — couverture, date, catégorie, nombre de photos — avec un accès direct à chaque mois. Elle est générée depuis `src/data/albums.ts`, comme le reste.

## 4 ter. Photos des pages (accueil, À propos, Services)

Chaque photo de page est désignée par son identifiant dans `src/data/content.ts` (hero, À propos) et `src/data/services.ts` (une par prestation) : une photo de match (`albums/fih-pro-league/hommes/27-06-2026-belgique-pays-bas-men/belgique/IMG_3563.jpg` — dossier de l'adresse + nom du fichier) ou une image déposée dans `public/images/site/home/`, `site/about/` ou `site/services/` (`site/about/portrait.jpg`).

### Page Sélection

La page **Sélection** (`/selection`, dans le menu) présente les meilleures photos du site, dans l'ordre de **`src/data/selection.ts`** : une ligne par photo, son identifiant (dossier de l'adresse de l'album + nom du fichier, ex. `albums/rwdm/2026-2027/12-09-2026-rwdm-charleroi-b/IMG_5970.jpg`). Restez entre 20 et 30 photos ; une photo introuvable est ignorée (signalée pendant le build).

## 6. Modifier le nom du site

Dans **`src/config/site.ts`** : `name`, `logo.primary`, `logo.secondary`, `tagline`, `description`.
Le logo, les titres, les metadata, le footer, les e-mails et les images de partage se mettent à jour.
Le logo (image) se trouve dans **`assets/brand/logo-rayvo-captures0808.png`** : c'est le seul fichier à remplacer pour changer de logo (même nom, PNG transparent, logo clair pour fond sombre). `npm run brand` — lancé automatiquement par `npm run dev` et `npm run build` — en tire le logo complet, l'emblème seul et le nom seul (`public/brand/`, fichiers générés), utilisés par l'en-tête, le menu mobile, le pied de page, le rideau d'intro, le favicon, l'icône iOS et les images de partage.
Le pied de page se met à jour tout seul : les 4 derniers matchs publiés, le nombre de matchs et de photos, les albums groupés par sport, vos coordonnées et réseaux dès qu'ils sont renseignés (§7), votre zone (`seo.area` ou `contact.location`) et le rappel « Merci de créditer » (`credit.handle`).

## 7. Réseaux sociaux, coordonnées, crédit photo, Instagram

Toujours dans `src/config/site.ts` → `contact` (e-mail public, téléphone, zone) et `socials` (URL complètes).
`credit.handle` (« @rayvo.captures0808 ») est le crédit demandé aux visiteurs qui partagent une photo : visionneuse, téléchargement en ZIP, albums, Sélection, bloc orange, pied de page et mentions légales. `turnaround` (« 48 h ») est le délai de mise en ligne annoncé partout.

**Derniers posts Instagram** (accueil et À propos) : le site étant statique, il lit un flux public préparé par **Behold** (gratuit, sans mot de passe dans le site) :
1. Instagram doit être un compte **professionnel** (Créateur ou Entreprise) : application Instagram → Profil → ☰ → Paramètres → **Type de compte et outils** → **Passer à un compte professionnel** → Créateur, catégorie « Photographe ».
2. Sur <https://behold.so> : **Sign up free**, puis **Sources → + Add source → Basic source → Connect** (connexion Instagram, **Autoriser**).
3. **Feeds → + Add feed** → flux d'un compte (user feed) → la source → **JSON** → **Create feed**. Réglages : **Number of Posts** 6 (maximum du plan gratuit), **Allowed post types** au choix, **Domain whitelist** vide (le flux est lu par GitHub pendant la publication, pas par le navigateur).
4. Copiez l'adresse du flux (`https://feeds.behold.so/…`) dans `src/config/site.ts` → `instagramFeed`, puis publiez.

Le flux est lu **une seule fois par publication** (jamais pendant les visites) et la GitHub Action republie le site **chaque matin** : les nouveaux posts apparaissent dans la journée, et le site reste loin du quota gratuit de Behold (1 200 lectures par mois, 6 posts, mise à jour quotidienne). Si le flux ne répond pas, la page se publie quand même avec le bouton « Suivre ».

Une valeur vide masque l'élément en production ; en développement, une étiquette « À configurer » le signale. Même principe pour les chiffres clés et les références de la page À propos (`src/data/content.ts`) : rien n'est inventé, rien n'est affiché tant que ce n'est pas renseigné.

## 7 bis. Référencement (SEO)

Déjà en place automatiquement :
- titres et descriptions uniques par page, avec le mot-clé en premier (« Daring H1 vs Leo H1 — Photos du match », « Daring H1 — albums photo hockey ») ;
- un texte factuel par catégorie (nombre de matchs, sport, sous-catégories) — jamais d'information inventée ;
- données structurées Google : site, activité de photographe et prestations, fil d'Ariane, liste des albums par catégorie, galerie de photos et match (SportsEvent : équipes, date, compétition, lieu) ;
- une image de partage par catégorie et par album (équipes, date, logos des clubs, photo de couverture dès qu'elle existe) ;
- les albums sans photo ne sont ni indexés ni dans le plan du site, jusqu'à l'ajout de leurs photos ;
- **licence des images** : vos propres photos sont déclarées avec auteur, copyright et lien « Obtenir cette image » (vers le formulaire de demande) — Google Images peut afficher le badge « Licence » ;
- plan du site (`/sitemap.xml`) avec les images de chaque page, `robots.txt`, liens canoniques, images de partage ;
- texte alternatif des photos complété automatiquement avec l'équipe et la compétition.

À faire de votre côté (dans `src/config/site.ts` → `seo`) :
1. **`area`** / **`areaPhrase`** / **`areaServed`** : votre zone (déjà réglée sur Bruxelles et le Brabant wallon). Elle est ajoutée aux titres et descriptions — c'est ce qui vous fait remonter sur « photographe sportif Bruxelles ».
2. **Google Search Console** (<https://search.google.com/search-console>) : ajoutez la propriété « Préfixe d'URL » avec l'adresse du site, choisissez la méthode « Balise HTML », copiez uniquement le code du `content="…"` dans `googleSiteVerification`, publiez, puis validez. Soumettez ensuite `sitemap.xml`.
3. Idem pour **Bing Webmaster Tools** avec `bingSiteVerification` (optionnel).
4. Donnez à vos photos des **noms de fichiers et textes alternatifs descriptifs** (« red-lions-but-van-aubel.jpg » plutôt que « IMG_1234.jpg »).
5. Renseignez les lieux et compétitions de vos matchs dans `src/data/albums.ts`, et écrivez de vraies descriptions : plus il y a de texte utile, mieux c'est.
6. Ajoutez vos réseaux (Instagram…) : ils sont reliés au site dans les données Google.

## 8. Configuration du formulaire de contact (EmailJS)

Le site étant statique (sans serveur), les messages sont envoyés par **EmailJS**, un service gratuit (200 e-mails par mois) qui envoie l'e-mail depuis votre propre boîte Gmail.

1. Créez un compte sur <https://www.emailjs.com> (bouton **Sign Up Free**).
2. **Email Services → Add New Service → Gmail** → **Connect Account** (votre adresse Gmail), puis **Create Service**. Notez le **Service ID** (ex. `service_ab12cd3`).
3. **Email Templates → Create New Template** :
   - **Subject** : `{{title}}`
   - **Content** : par exemple
     `Nom : {{name}}` · `E-mail : {{email}}` · `Téléphone : {{phone}}` · `Club / organisation : {{organization}}` · `Type de projet : {{project_type}}` · `Date : {{project_date}}` · `Lieu : {{location}}` · `Budget : {{budget}}` · `Message : {{message}}` · `Envoyé le {{time}}`
   - Les champs **Club / organisation** et **Lieu** (ajoutés le 06/12/2026) sont aussi recopiés en tête de `{{message}}` : un modèle qui n'a pas encore `{{organization}}` et `{{location}}` les reçoit quand même.
   - **To Email** : votre adresse · **Reply To** : `{{email}}` (pour répondre directement au visiteur)
   - **Save**, puis notez le **Template ID** (ex. `template_xy98zw7`).
   - Version mise en page à la charte du site (logo, couleurs, polices, bouton « Répondre ») : **`assets/email/demande-contact.html`** — dans le modèle, **Modifier le contenu** → bouton code source (`< >`), tout remplacer par ce fichier, enregistrer.
4. **Account → General** : copiez la **Public Key**. Dans **Account → Security** : laissez **Use Private Key** décoché (le site n'envoie que la clé publique) et, dans **Domains**, ajoutez `https://rayvocaptures0808.be` — l'adresse du site — (et `http://localhost:3808` pour tester en local) : seuls ces sites pourront envoyer avec vos clés.
5. Sur GitHub : **Settings → Secrets and variables → Actions → onglet Variables → New repository variable**, trois fois :
   - `EMAILJS_SERVICE_ID` = le Service ID
   - `EMAILJS_TEMPLATE_ID` = le Template ID
   - `EMAILJS_PUBLIC_KEY` = la Public Key
6. Relancez la publication (**Actions → Publier le site → Run workflow**) ou poussez un commit, puis envoyez un message de test depuis la page Contact.

Ces trois valeurs sont publiques par conception : elles permettent uniquement d'envoyer des messages vers **votre** adresse. En local, mettez les mêmes valeurs dans `.env.local` (`NEXT_PUBLIC_EMAILJS_…`, voir `.env.example`).

Protections : validation des champs dans le navigateur (`src/lib/contact/schema.ts`), nettoyage des saisies, champ piège (honeypot), délai minimal de remplissage, limite de domaines côté EmailJS. L'ancien réglage Web3Forms (`WEB3FORMS_ACCESS_KEY`) reste accepté si EmailJS n'est pas renseigné. Tout l'envoi est dans `src/lib/contact/submit.ts`.

## 9. Build

```bash
npm run lint
npm run build      # → dossier out/, le site prêt à publier
```

## 10. Déploiement (GitHub Pages)

**Une seule fois** : sur GitHub, **Settings → Pages → Build and deployment → Source : « GitHub Actions »** (et non « Deploy from a branch »).

Ensuite, chaque mise à jour de la branche `main` publie automatiquement le site (onglet **Actions**, workflow « Publier le site »). Adresse : <https://rayvocaptures0808.be> (domaine personnalisé ; sans lui, `https://<utilisateur>.github.io/<nom-du-dépôt>/`). Les versions web des photos sont gardées en cache d'une publication à l'autre : seules les photos nouvelles sont encodées (quelques minutes), et une photo déplacée (dossier rangé, album renommé ou changé de catégorie) est recopiée sans réencodage. Un changement de réglages d'encodage réencode tout : compter alors 2 à 3 heures sur GitHub.

**Sécurité.** Une politique de sécurité (CSP, dans `src/app/layout.tsx`) limite le site publié à ses propres scripts et aux services du formulaire de contact : tout nouveau service externe doit y être ajouté, sinon le navigateur le bloque.

**Poids du site — à surveiller.** GitHub Pages limite un site à **1 Go** (au-delà, la publication n'est plus garantie), mesuré sur l'archive envoyée à chaque publication : photos et vidéos comptent pour leur taille, les pages (texte) sont compressées. Les scripts comptent en Go décimaux (1 000 Mo), par prudence. Chaque photo publiée pèse environ 450 Ko (toutes ses versions comprises, dont ≈ 200 Ko pour le JPEG à télécharger de 1 600 px) : un album de 36 photos ≈ 16 Mo. Le 20/12/2026, site ≈ 801 Mo pour 1 460 photos (≈ 940 Mo avant le passage des téléchargements de 2 048 à 1 600 px, qui a libéré ≈ 139 Mo). `npm run photos` affiche la place restante en nombre de photos, et `npm run build` le poids compté par GitHub (avertissement sous 100 Mo de place). La taille réelle de chaque publication se lit sur https://api.github.com/repos/RayaneVanOsselt/Portofolio-Photos-/actions/artifacts (`size_in_bytes`). Quand la place vient à manquer, sans changer le code : publier le même dossier `out/` sur **Cloudflare Pages** (gratuit, sans limite de taille totale), ou passer d'anciennes galeries en `downloadEnabled: false` (environ −30 % de poids par photo, mais plus de téléchargement).

**Domaine personnalisé** (actuellement `rayvocaptures0808.be`) : il se règle dans Settings → Pages → Custom domain ; l'Action adapte automatiquement les adresses du site.

Après la mise en ligne :
- soumettez `…/sitemap.xml` dans Google Search Console ;
- testez le partage d'un lien (une image de partage est générée pour chaque catégorie et chaque album) ;
- complétez les pages Confidentialité et Mentions légales (éléments entre crochets).

---

## Architecture

```
src/
├── app/                      Routes (App Router)
│   ├── page.tsx              Accueil
│   ├── albums/               /albums + /albums/[...chemin] (catégories, sous-catégories, albums)
│   ├── matchs/               Calendrier : tous les matchs par année et par mois
│   ├── og/albums/            Images de partage des albums (JPEG générés au build)
│   ├── galeries/             Retrouver mes photos (recherche + code d'accès)
│   ├── hockey/               Hockey : Outdoor Season (gazon) et Indoor Season (salle)
│   ├── football/             Archive football
│   ├── basket/               Archive basket
│   ├── search-index.json/    Index de la recherche ⌘K (chargé à la première ouverture)
│   ├── portfolio/            Redirection de l'ancienne adresse vers /albums
│   ├── about/ services/ contact/ search/ privacy/ legal/
│   ├── sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.tsx …
│   └── globals.css           Design system (tokens, typographie, animations)
├── components/
│   ├── albums/               Page d'album, page de catégorie, cartes, lignes de calendrier, billet
│   ├── clubs/                Logo de club (pastille) et paire de logos
│   ├── gallery/              Galerie (vues éditoriale / planche, sélection), visionneuse, archive ZIP
│   ├── layout/               Header, méga-menu Albums, menu mobile, footer, fil d'Ariane
│   ├── home/                 Sections de l'accueil
│   ├── galleries/            Recherche instantanée des albums, code d'accès, partage
│   ├── search/               Palette de recherche (⌘K ou /)
│   ├── effects/              Animation d'entrée (IntroCurtain), apparitions au scroll…
│   ├── ui/                   PhotoPicture (<picture> AVIF + WebP), PhotoImage, boutons, icônes
│   ├── sections/ contact/ brand/ seo/ football/ basket/
├── config/site.ts            ← nom, coordonnées, réseaux, navigation
├── data/
│   ├── albums.ts             ← l'arborescence : catégories et matchs
│   ├── clubs.ts              ← clubs et compétitions (nom, logo)
│   ├── videos.ts             ← les vidéos (titre, date, fichier source, album du match)
│   ├── photo-manifest.json   généré par npm run photos
│   ├── video-manifest.json   généré par npm run videos
│   ├── logo-manifest.json    généré par npm run logos
│   └── content.ts services.ts placeholder-photos.ts photos.ts
└── lib/
    ├── albums.ts             Accès aux données (tri, validation, logos, textes alternatifs)
    ├── downloads.ts          Règle de téléchargement et noms de fichiers (partagée avec le pipeline)
    ├── photo-sources.ts      Adresses des versions AVIF / WebP
    ├── zip.ts                Archive ZIP préparée dans le navigateur
    ├── seo.ts navigation.ts search-index.ts gallery-index.ts …
Dossier photos/               ← vos photos de match : Club/Équipe/AAAA-MM-JJ Équipe A vs Équipe B (reliées par `source`)
assets/brand/                 Logo du site (fichier source unique)
assets/logos/                 Logos sources (un fichier par club : <identifiant>.png)
public/images/site/           Photos des pages (facultatif)
public/_photos/               Versions web et fichiers à télécharger (générés, non commités)
Vidéo à rajouter/             ← vos vidéos d'origine (jamais envoyées sur GitHub)
public/_videos/               Versions web des vidéos (générées par npm run videos, commitées)
scripts/photos.mjs            Pipeline photo (AVIF, WebP, JPEG à télécharger, manifest)
scripts/videos.mjs            Pipeline vidéo (720p, aperçu animé, images, manifest)
scripts/git-hooks/pre-commit  Garde-fou : refuse vidéos d'origine et fichiers de plus de 95 Mo
scripts/logos.mjs             Optimisation des logos
scripts/finalize-export.mjs   Finalisation de l'export statique
.github/workflows/deploy.yml  Publication automatique sur GitHub Pages
```

### Design system (extrait)

| Élément     | Valeurs                                                                                                                                                  |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Couleurs    | `ink #1D1E1C` (Heavy Metal, fond) · `night #131412` (puits) · `linen #E7E7D8` (texte) · `taupe #AFAC96` (secondaire) · `flamingo #EB642B` (signal) · `tango #ED762F` (survol) · `jaffa #F09235` (lueur) |
| Typographie | **Archivo** étendu 800 en capitales (`t-display`, `t-h1` : 2–3 grands moments par page) · **Poppins** (texte, `t-h2` léger, `t-h3`, `t-lead`, `t-label`) · **JetBrains Mono** très espacé (`t-stamp` : tampons de section, `t-mono` : métadonnées) |
| Rayons      | 4 px (vignettes) · 6 px (petites commandes) · 8 px (bouton bordé) · 20 px (cartes, grandes images) · pilule (actions principales)                         |
| Surfaces    | Plates : filets de lin à 14–30 % d'opacité et voiles translucides (`wash`, `glass`), aucune ombre                                                       |
| Mouvement   | `--ease-out-expo`, rideau d'entrée à l'identité de la marque (une fois par visite, ~1,3 s), apparitions au scroll, masques de titres, tampons qui se resserrent — tout est désactivé avec « réduire les animations » |

L'orange est **rationné** : une action principale par écran (bouton pilule `signal`) et un seul bloc orange par page (`PhotoAccessBand`, classe `theme-orange bloom`). Dans un titre, les mots entre `*astérisques*` passent en ton secondaire (Taupe).
