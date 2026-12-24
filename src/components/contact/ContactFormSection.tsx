"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "./ContactForm";

/** Lien accepté dans le message pré-rempli : une page de ce site uniquement (jamais une adresse glissée par un tiers). */
function ownLink(value: string) {
  try {
    const url = new URL(value);
    return /^https?:$/.test(url.protocol) && url.hostname === new URL(siteConfig.url).hostname ? url.href : "";
  } catch {
    return "";
  }
}

/**
 * Pré-remplit le formulaire depuis l'URL :
 * - ?projet=portraits-equipe → type de projet
 * - ?photo=<titre>&lien=<url> → demande d'une photo précise (bouton de la visionneuse)
 */
function ContactFormFromUrl() {
  const params = useSearchParams();
  const photo = params.get("photo")?.slice(0, 200) ?? "";
  const link = ownLink(params.get("lien")?.slice(0, 500) ?? "");
  const projectType = photo ? "demande-photo" : (params.get("projet") ?? "");
  // « n° 2, 5, 9 — … » : une sélection de plusieurs photos (favoris de la galerie).
  const several = /n°\s*\d+\s*,/.test(photo);
  const message = photo
    ? `Bonjour,\n\nJe souhaiterais obtenir ${several ? "ces photos" : "cette photo"} : ${photo}${link ? `\n${link}` : ""}\n\nUsage prévu : `
    : "";
  return <ContactForm key={`${projectType}|${photo}`} initialProjectType={projectType} initialMessage={message} />;
}

export function ContactFormSection() {
  return (
    <Suspense fallback={<ContactForm />}>
      <ContactFormFromUrl />
    </Suspense>
  );
}
