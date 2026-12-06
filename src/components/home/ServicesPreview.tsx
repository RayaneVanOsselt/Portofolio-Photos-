import Link from "next/link";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icons";
import { SectionStamp } from "@/components/ui/SectionLabel";
import { services } from "@/data/services";

/**
 * Accueil — les prestations, en liste sobre (aucun tarif : chaque projet fait
 * l'objet d'un devis). Chaque ligne mène au détail (/services/#<slug>) ; le bouton
 * ouvre le formulaire avec le type de projet déjà choisi.
 */
export function ServicesPreview() {
  return (
    <section aria-labelledby="services-title" className="container-wide section">
      <SectionStamp id="services-title" meta="Clubs · fédérations · organisateurs · marques">
        Services
      </SectionStamp>
      <div className="mt-8 mb-10 flex flex-col gap-6 md:mt-10 md:mb-14 md:flex-row md:items-end md:justify-between">
        <p className="max-w-xl t-lead text-taupe" data-reveal>
          Des images pensées pour servir : communication du club, presse, partenaires, réseaux sociaux. Une sélection retouchée, livrée en ligne, prête à publier.
        </p>
        <ArrowLink href="/services">Toutes les prestations</ArrowLink>
      </div>
      <ul className="border-t border-line">
        {services.map((service) => (
          <li key={service.slug} className="border-b border-line">
            <Link href={`/services/#${service.slug}`} className="group grid items-baseline gap-x-8 gap-y-2 py-6 md:grid-cols-12 md:py-8">
              <span className="t-mono text-ash md:col-span-2">{service.format}</span>
              <span className="t-h3 text-linen transition-colors group-hover:text-taupe md:col-span-4">{service.title}</span>
              <span className="t-small text-taupe md:col-span-5">{service.description}</span>
              <span aria-hidden className="hidden justify-end text-taupe transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:text-linen md:col-span-1 md:flex">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <ButtonLink href="/contact/" variant="outline">
          Demander un devis
        </ButtonLink>
        <p className="t-small text-ash">Réponse rapide · devis gratuit et sans engagement</p>
      </div>
    </section>
  );
}
