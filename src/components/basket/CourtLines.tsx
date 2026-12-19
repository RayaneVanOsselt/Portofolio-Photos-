/**
 * Lignes d'un terrain de basket (ligne médiane, rond central, raquettes, lignes à
 * trois points) en traits très fins : la signature graphique des reportages de
 * basket, comme PitchLines pour le football. Proportions réelles (28 × 15 m).
 * Purement décoratif.
 */
export function CourtLines({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 600 400" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" className={className} preserveAspectRatio="xMidYMid slice">
      {/* Cadre */}
      <rect x="20" y="50" width="560" height="300" />
      {/* Ligne médiane + rond central */}
      <path d="M300 50v300" />
      <circle cx="300" cy="200" r="36" />
      {/* Raquettes */}
      <path d="M20 151h116v98H20M580 151h-116v98h116" />
      {/* Cercles des lancers francs */}
      <circle cx="136" cy="200" r="36" />
      <circle cx="464" cy="200" r="36" />
      {/* Lignes à trois points */}
      <path d="M20 68h59.8a135 135 0 0 1 0 264H20M580 68h-59.8a135 135 0 0 0 0 264H580" />
      {/* Zones de non-charge */}
      <path d="M44 175h7.5a25 25 0 0 1 0 50H44M556 175h-7.5a25 25 0 0 0 0 50H556" />
      {/* Panneaux et paniers */}
      <path d="M44 182v36M556 182v36" />
      <circle cx="51.5" cy="200" r="4.5" />
      <circle cx="548.5" cy="200" r="4.5" />
    </svg>
  );
}
