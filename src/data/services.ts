export interface RateItem {
  label: string
  value: string
}

export const workshopRates: RateItem[] = [
  { label: 'TARIF ATELIER', value: '135 € / H' },
  { label: 'FABRICATION & TIG', value: '155 € / H' },
  { label: 'GARANTIE OEM', value: '24 MOIS / 40 000 KM' },
]

export type PackageBadgeTone = 'charcoal' | 'terracotta' | 'olive'

export interface ServicePackage {
  tier: string
  duration: string
  badgeTone: PackageBadgeTone
  name: string
  price: string
  priceNote: string
  description: string
  features: string[]
  ctaLabel: string
  featured?: boolean
}

export const servicePackages: ServicePackage[] = [
  {
    tier: 'PALIER 01 // DIAGNOSTIC',
    duration: '2,0 H',
    badgeTone: 'charcoal',
    name: 'Contrôle initial & état piste',
    price: '275 €',
    priceNote: 'FORFAIT',
    description:
      'Idéal après un achat récent, avant un long trajet ou pour établir un historique d’entretien sain.',
    features: [
      'Audit 60 points : châssis, corrosion et silentblocs',
      'Contrôle des pivots avant et des joints de demi-arbres',
      'Diagnostic OBD-II Toyota Techstream et pression AHC',
      'Feuille de route d’entretien priorisée sur 12 mois',
    ],
    ctaLabel: 'Réserver le contrôle initial',
  },
  {
    tier: 'PALIER 02 // ENTRETIEN',
    duration: 'LE PLUS DEMANDÉ',
    badgeTone: 'terracotta',
    name: 'Révision majeure constructeur',
    price: '1 090 €',
    priceNote: 'PIÈCES + MAIN D’ŒUVRE',
    description:
      'Remplacement complet des fluides de transmission et réglages mécaniques selon le plan d’entretien sévère Toyota à 100 000 km.',
    features: [
      'Huile moteur, filtre OEM et éléments air/carburant',
      'Huiles de boîte, de transfert et des deux ponts',
      'Rinçage du circuit de refroidissement et test du thermostat',
      'Graissage des croisillons et contrôle des roulements de roue',
    ],
    ctaLabel: 'Planifier la révision',
    featured: true,
  },
  {
    tier: 'PALIER 03 // OVERLAND',
    duration: '2–3 JOURS',
    badgeTone: 'olive',
    name: 'Préparation expédition',
    price: '2 650 €',
    priceNote: 'À PARTIR DE',
    description:
      'Préparation mécanique complète avant un voyage isolé, un raid au Maroc ou plusieurs mois sur les pistes.',
    features: [
      'Tout le palier 02  Révision majeure',
      'Réfection des pivots et roulements de moyeu (Koyo OEM)',
      'Contrôle des couples de suspension, géométrie et purge des freins',
      'Test de charge double batterie et kit de pièces de dépannage',
    ],
    ctaLabel: 'Réserver la préparation',
  },
]

export interface SpecializedItem {
  title: string
  price: string
  description: string
}

export interface SpecializedCategory {
  id: string
  label: string
  items: SpecializedItem[]
}

export const specializedCategories: SpecializedCategory[] = [
  {
    id: 'overland',
    label: 'Overland & blindage',
    items: [
      {
        title: 'Suspension rehaussée homologuée PTAC',
        price: '2 200 € – 3 900 €',
        description:
          'Ressorts hélicoïdaux ou à lames paraboliques adaptés à la charge, amortisseurs à réservoir séparé, correction de chasse et géométrie laser aux quatre roues.',
      },
      {
        title: 'Double batterie & réseau 12 V de voyage',
        price: '1 500 € – 2 700 €',
        description:
          'Chargeur DC-DC compatible solaire, batterie auxiliaire LiFePO4, busbar marine fusiblée et prises Anderson pour frigo et compresseur.',
      },
      {
        title: 'Blocages de pont & changement de couple',
        price: '1 800 € / PONT',
        description:
          'Pose d’un ARB Air Locker ou Eaton E-Locker, réglage précis du jeu conjugué et roulements de différentiel Koyo neufs.',
      },
      {
        title: 'Pare-chocs acier, treuil & rocksliders',
        price: '1 100 € – 3 300 €',
        description:
          'Pare-buffle fixé au châssis, câblage de treuil à câble synthétique avec coupe-circuit renforcé et doubles porte-roues basculants.',
      },
    ],
  },
  {
    id: 'restoration',
    label: 'Restauration complète',
    items: [
      {
        title: 'Restauration intégrale sur tournebroche',
        price: '42 000 € +',
        description:
          'Démontage complet jusqu’à la tôle nue, sablage, primaire époxy sur châssis, zingage de la visserie et peinture Toyota d’origine.',
      },
      {
        title: 'Traitement de la corrosion & TIG sur caisse',
        price: '155 € / H',
        description:
          'Remplacement sur mesure des bas de caisse, passages de roue, planchers et montants A par découpe et soudure d’acier automobile 1,5 mm.',
      },
      {
        title: 'Sablage du châssis & cire de protection',
        price: '2 000 € – 3 150 €',
        description:
          'Nettoyage par glace carbonique ou abrasif des longerons, injection de cire dans les corps creux et finition anticorrosion.',
      },
      {
        title: 'Faisceau électrique & intérieur',
        price: '2 950 € – 6 000 €',
        description:
          'Restauration d’un faisceau neuf aux normes OEM, combiné d’instruments restauré, insonorisant Dynamat et sellerie vinyle ou tweed d’origine.',
      },
    ],
  },
  {
    id: 'engine',
    label: 'Moteurs & swaps',
    items: [
      {
        title: 'Réfection 2F / 1FZ-FE préparée',
        price: '7 900 € – 11 800 €',
        description:
          'Bloc et culasse usinés, pistons et segments OEM, équilibrage de l’ensemble tournant, distribution neuve et rodage au banc.',
      },
      {
        title: 'Révision 1HD-T / 1HZ turbo diesel',
        price: '9 700 € – 13 400 €',
        description:
          'Coussinets de bielle ACL, pompe et injecteurs recalibrés, échangeur frontal et manomètres EGT/pression de suralimentation.',
      },
      {
        title: 'Conversion boîte mécanique H55F 5 vitesses',
        price: '3 900 € – 5 200 €',
        description:
          'Boîte Toyota H55F neuve, réfection de la boîte de transfert, kit embrayage OEM et arbres de transmission raccourcis et équilibrés.',
      },
      {
        title: 'Distribution & refroidissement 1VD-FTV / 2UZ-FE',
        price: '1 700 € – 2 400 €',
        description:
          'Kit courroie ou chaîne de distribution OEM, pompe à eau Aisin, contacts de démarreur et réfection de l’étanchéité du joint de vallée sur Séries 100 et 200.',
      },
    ],
  },
]

export interface SeriesEstimate {
  series: string
  engines: string
  majorService: string
  axleRebuild: string
  turnaround: string
}

export const seriesEstimates: SeriesEstimate[] = [
  {
    series: 'Séries 40 & 60',
    engines: '2F · 3FE · 2H · 12H-T',
    majorService: '1 090 €',
    axleRebuild: '1 520 €',
    turnaround: '2–3 jours',
  },
  {
    series: 'Série 70',
    engines: '1HZ · 1VD-FTV · 1GR-FE',
    majorService: '1 190 €',
    axleRebuild: '1 610 €',
    turnaround: '2 jours',
  },
  {
    series: 'Séries 80 & 100',
    engines: '1FZ-FE · 1HD-T · 2UZ-FE',
    majorService: '1 150 €',
    axleRebuild: '1 650 € (80) / 900 € (100)',
    turnaround: '1–2 jours',
  },
  {
    series: '200, 300 & Prado',
    engines: '3UR-FE · 1VD-FTV · 1GD-FTV',
    majorService: '1 270 €',
    axleRebuild: '1 030 € (cardans & moyeux)',
    turnaround: '1–2 jours',
  },
]
