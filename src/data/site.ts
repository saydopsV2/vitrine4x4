export interface NavItem {
  label: string
  to: string
}

export interface OpeningHours {
  days: string
  hours: string
  note?: string
}

export const site = {
  name: "Weld n' Rust 4X4",
  legalName: "Weld n' Rust 4X4 SAS",
  tagline: 'Spécialiste Land Cruiser',
  shortDescription:
    'Atelier indépendant spécialisé Toyota Land Cruiser  entretien, restauration complète et préparation overland.',
  phone: '04 78 05 01 94',
  phoneHref: 'tel:+33478050194',
  address: {
    line1: '6 chemin de Lucante',
    line2: '32000 Auch, France',
  },
  coordinates: {
    latitude: 43.6696548,
    longitude: 0.6029642,
  },
  hours: [
    { days: 'Lun – Ven', hours: '08:00 – 18:00' },
    { days: 'Sam', hours: '09:00 – 12:00', note: 'Sur rendez-vous' },
  ] satisfies OpeningHours[],
  socials: [
    { label: 'Instagram', href: '/#contact' },
    { label: 'YouTube', href: '/#contact' },
  ],
  year: 2026,
} as const

export const navigation: NavItem[] = [
  { label: 'Services', to: '/services' },
  { label: 'Réalisations', to: '/builds' },
  { label: 'Modèles', to: '/#models' },
  { label: 'Atelier', to: '/#workshop' },
  { label: 'Contact', to: '/#contact' },
]

export const supportedModels = [
  'SÉRIE 40',
  'SÉRIE 60',
  'SÉRIE 70',
  'SÉRIE 80',
  'SÉRIE 100',
  'SÉRIE 200',
  'SÉRIE 300',
  'PRADO',
] as const

export const seriesLine = 'SÉRIE 40 · 60 · 70 · 80 · 100 · 200 · 300 · PRADO'

/** Normalizes a nav target so active states can be resolved from a pathname + hash. */
export function isNavItemActive(to: string, pathname: string, hash: string) {
  const [path, targetHash] = to.split('#')
  const normalizedPath = path || '/'

  if (targetHash) {
    return pathname === normalizedPath && hash === `#${targetHash}`
  }

  return pathname === normalizedPath && !hash
}
