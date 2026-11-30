
const NANTES_METROPOLE_COMMUNES = [
  'Basse-Goulaine',
  'Bouaye',
  'Bouguenais',
  'Brains',
  'Carquefou',
  'La Chapelle-sur-Erdre',
  'Couëron',
  'Indre',
  'Mauves-sur-Loire',
  'La Montagne',
  'Orvault',
  'Le Pellerin',
  'Rezé',
  'Saint-Aignan-Grandlieu',
  'Saint-Herblain',
  'Saint-Jean-de-Boiseau',
  'Saint-Léger-les-Vignes',
  'Saint-Sébastien-sur-Loire',
  'Sainte-Luce-sur-Loire',
  'Sautron',
  'Les Sorinières',
  'Thouaré-sur-Loire',
  'Vertou',
];

const CARENE_COMMUNES = [
  'Besné',
  'Donges',
  'La Chapelle-des-Marais',
  'Montoir-de-Bretagne',
  'Pornichet',
  'Saint-André-des-Eaux',
  'Saint-Joachim',
  'Saint-Malo-de-Guersac',
  'Trignac',
];

export type LocalizationResult = {
  commune: string;
  label: string;
  ledeLabel: string;
};

function getLedeLabel(commune: string): string {
  const normalized = commune.trim();

  if (!normalized) {
    return '';
  }

  // Correction du nom officiel lorsque l'IA
  // oublie l'article initial.
  const officialCommune =
    normalized.toLowerCase() === 'bignon'
      ? 'Le Bignon'
      : normalized;

  if (/^le\s/i.test(officialCommune)) {
    return `Au ${officialCommune.slice(3)} (Loire-Atlantique)`;
  }

  if (/^les\s/i.test(officialCommune)) {
    return `Aux ${officialCommune.slice(4)} (Loire-Atlantique)`;
  }

  return `À ${officialCommune} (Loire-Atlantique)`;
}

export function getLocalization(
  commune: string
): LocalizationResult {
  const normalized = commune.trim().toLowerCase();

  if (normalized === 'nantes') {
    return {
      commune: 'Nantes',
      label: 'à Nantes',
      ledeLabel: 'À Nantes (Loire-Atlantique)',
    };
  }

  if (NANTES_METROPOLE_COMMUNES.some(
    (item) => item.toLowerCase() === normalized
  )) {
    return {
      commune,
      label: 'près de Nantes',
      ledeLabel: getLedeLabel(commune),
    };
  }

  if (normalized === 'saint-nazaire') {
    return {
      commune: 'Saint-Nazaire',
      label: 'à Saint-Nazaire',
      ledeLabel: 'À Saint-Nazaire (Loire-Atlantique)',
    };
  }

  if (CARENE_COMMUNES.some(
    (item) => item.toLowerCase() === normalized
  )) {
    return {
      commune,
      label: 'près de Saint-Nazaire',
      ledeLabel: getLedeLabel(commune),
    };
  }

  return {
    commune:
      normalized === 'bignon' ? 'Le Bignon' : commune,
    label: 'dans cette commune de Loire-Atlantique',
    ledeLabel: getLedeLabel(commune),
  };
}
