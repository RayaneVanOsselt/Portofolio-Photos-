import type { Metadata } from "next";
import { AlbumRow } from "@/components/albums/AlbumRow";
import { LatestAlbum } from "@/components/albums/LatestAlbum";
import { TrustedClubs } from "@/components/clubs/TrustedClubs";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { CategoryIndex } from "@/components/home/CategoryIndex";
import { Hero } from "@/components/home/Hero";
import { SelectionStrip } from "@/components/home/SelectionStrip";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { Spotlight } from "@/components/home/Spotlight";
import { InstagramSection } from "@/components/instagram/InstagramSection";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { PhotoAccessBand } from "@/components/sections/PhotoAccessBand";
import { ArrowLink } from "@/components/ui/Button";
import { SectionStamp } from "@/components/ui/SectionLabel";
import { VideoRail } from "@/components/videos/VideoRail";
import { isDev, siteConfig } from "@/config/site";
import { aboutContent, homeContent } from "@/data/content";
import { toIndexEntries } from "@/lib/index-entries";
import { categoryContext, getAlbumByPath, getAlbums, getCategories, getPhotoById, getSelection, SPORT_NAME } from "@/lib/albums";
import { homeTitle, inArea, pageMetadata } from "@/lib/seo";
import { isPlaceholder, pad } from "@/lib/utils";
import type { Album } from "@/lib/types";
import { getVideos, VIDEOS_HREF } from "@/lib/videos";

export const metadata: Metadata = pageMetadata({
  title: homeTitle,
  description: `Photographe sportif en Belgique${inArea ? ` (${siteConfig.seo.area})` : ""} : hockey sur gazon et en salle, football, rugby, basket. Reportages de match, portraits d'équipe, contenus pour clubs — photos en ligne sous ${siteConfig.turnaround}.`,
  path: "/",
});

/**
 * Accueil — pensée pour un responsable communication, un club ou un organisateur
 * autant que pour un joueur qui cherche ses photos :
 * 1. l'accroche sur une photo forte ; 2. les clubs et compétitions photographiés ;
 * 3. l'album phare (FIH Pro League), puis les autres albums à la une (`homeContent.featuredAlbums`) ;
 * 4. la sélection (meilleures photos, entières) ;
 * 5. les derniers reportages ; 6. le portfolio par catégorie ; 7. les services ;
 * 8. le photographe ; 9. les vidéos ; 10. retrouver ses photos (bloc orange) ;
 * 11. Instagram ; 12. le contact.
 */
export default function HomePage() {
  const albums = getAlbums();
  const heroPhoto = getPhotoById(homeContent.hero.photoId, "site/home");
  // Légende du hero : l'album dont provient la photo, s'il est publié.
  const heroSource = heroPhoto ? albums.find((a) => a.photos.some((ph) => ph.id === heroPhoto.id)) : undefined;
  const categories = getCategories();
  // Albums « À la une » (src/data/content.ts, `homeContent.featuredAlbums`) : en grand sous la FIH Pro League.
  const featured = homeContent.featuredAlbums
    .map((path) => getAlbumByPath(path.split("/").filter(Boolean)))
    .filter((album): album is Album => Boolean(album?.cover && !album.private));
  // Le dernier album qui a des photos s'affiche en grand ; les autres en liste. S'il est déjà
  // à la une plus haut, il n'est pas répété en grand : il ouvre simplement la liste.
  const latest = albums.find((a) => a.cover);
  const spotlight = latest && !featured.some((a) => a.href === latest.href) ? latest : undefined;
  const recent = albums.filter((a) => a !== spotlight).slice(0, spotlight ? 4 : 6);
  // Présentation encore entre crochets : jamais publiée, la description du site la remplace.
  const aboutIntro = isDev || !isPlaceholder(aboutContent.intro) ? aboutContent.intro : siteConfig.description;
  const videos = getVideos();
  const star = categories.find((c) => c.slug === homeContent.spotlight.category);
  // Sélection : les premières photos de src/data/selection.ts, sans celles déjà montrées en grand plus haut.
  const selection = getSelection();
  const shown = new Set([heroPhoto?.id, homeContent.spotlight.photoId]);
  const picks = selection
    .map((pick, index) => ({ ...pick, index }))
    .filter(({ photo }) => !shown.has(photo.id))
    .slice(0, 8);

  return (
    <>
      <Hero
        photo={heroPhoto}
        latest={albums[0]}
        {...homeContent.hero}
        caption={heroSource ? { label: `${heroSource.title} — ${categoryContext(heroSource.category)}`, href: heroSource.href } : undefined}
      />

      <TrustedClubs />

      {star ? <Spotlight category={star} photo={getPhotoById(homeContent.spotlight.photoId)} kicker={homeContent.spotlight.kicker} text={homeContent.spotlight.text} /> : null}

      {featured.length ? (
        <section aria-label="À la une" className="container-wide grid gap-4 pb-[var(--section-space)]">
          {featured.map((album) => (
            <div key={album.href} data-reveal>
              <LatestAlbum album={album} label={`À la une · ${SPORT_NAME[album.category.sport]}`} />
            </div>
          ))}
        </section>
      ) : null}

      <SelectionStrip picks={picks} total={selection.length} />

      <section aria-labelledby="latest-title" className="container-wide section">
        <SectionStamp id="latest-title" meta="Du plus récent au plus ancien">
          Derniers reportages
        </SectionStamp>
        <div className="mt-8 mb-10 flex flex-col gap-6 md:mt-10 md:mb-14 md:flex-row md:items-end md:justify-between">
          <p className="max-w-lg t-lead text-taupe" data-reveal>
            Chaque match a son album, en ligne sous {siteConfig.turnaround} : choisissez une rencontre, retrouvez toutes ses photos.
          </p>
          <ArrowLink href="/albums">Tous les albums</ArrowLink>
        </div>
        {spotlight ? (
          <div data-reveal className="mb-8">
            <LatestAlbum album={spotlight} label="Dernier album" />
          </div>
        ) : null}
        <ul className="border-t border-line">
          {recent.map((album) => (
            <li key={album.href} className="border-b border-line">
              <AlbumRow album={album} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="categories-title" className="container-wide pb-[var(--section-space)]">
        <SectionStamp id="categories-title" meta={`${categories.length} catégories · ${albums.length} albums`}>
          Portfolio
        </SectionStamp>
        <div className="mt-8 mb-12 flex flex-col gap-6 md:mt-10 md:mb-16 md:flex-row md:items-end md:justify-between">
          <p className="max-w-lg t-lead text-taupe" data-reveal>
            Un club, une équipe, une compétition : choisissez votre terrain.
          </p>
          <ArrowLink href="/galeries">Retrouver mes photos</ArrowLink>
        </div>
        <CategoryIndex entries={toIndexEntries(categories)} />
      </section>

      <ServicesPreview />

      <AboutTeaser portrait={getPhotoById(aboutContent.portraitId, "site/about")} intro={aboutIntro} specialties={aboutContent.specialties} name={siteConfig.owner.firstName} />

      {videos.length ? (
        <section aria-labelledby="videos-title" className="container-wide pb-[var(--section-space)]">
          <SectionStamp id="videos-title" meta={`${pad(videos.length)} vidéo${videos.length > 1 ? "s" : ""} · Le match en mouvement`}>
            Vidéos
          </SectionStamp>
          <div className="mt-8 mb-10 flex flex-col gap-6 md:mt-10 md:mb-14 md:flex-row md:items-end md:justify-between">
            <p className="max-w-lg t-lead text-taupe" data-reveal>
              Résumés et coulisses des matchs, à regarder en plein écran ou à garder sur votre téléphone.
            </p>
            <ArrowLink href={VIDEOS_HREF}>Toutes les vidéos</ArrowLink>
          </div>
          <VideoRail videos={videos.slice(0, 5)} />
        </section>
      ) : null}

      <PhotoAccessBand />

      <InstagramSection />

      <ClosingCta />
    </>
  );
}
