export type BuildCategory = 'heritage' | 'solid-axle' | 'modern'
export type BuildFilter = 'all' | BuildCategory

export interface BuildSpecs {
  chassis: string
  engine: string
  suspension: string
  hours: string
}

export interface Build {
  id: string
  category: BuildCategory
  series: string
  /** Technical tag shown next to the series badge, e.g. "1982 // 2F + H55F". */
  tag: string
  name: string
  /** Long description used by the spotlight spec sheet. */
  summary: string
  /** Short description used by the gallery cards. */
  cardSummary: string
  image: string
  imageAlt: string
  badge: string
  specs: BuildSpecs
  upgrades: string
}

export const buildFilters: { value: BuildFilter; label: string }[] = [
  { value: 'all', label: 'Toutes' },
  { value: 'heritage', label: 'Séries 40 / 60' },
  { value: 'solid-axle', label: 'Séries 70 / 80' },
  { value: 'modern', label: 'Séries 100 / 200' },
]

const buildImage = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export const builds: Build[] = [
  {
    id: 'fj40',
    category: 'heritage',
    series: 'SÉRIE 40',
    tag: '1982 // 2F + H55F',
    name: 'FJ40 1982  Restauration intégrale',
    summary:
      'Restauration complète sur tournebroche, châssis et caisse à nu, finition Dune Beige (416) d’origine. Chaque vis, écrou et patte de fixation a été zingué ou remplacé par de la quincaillerie Toyota OEM.',
    cardSummary:
      'Restauration sur tournebroche, 2F six cylindres préparé, boîte 5 vitesses et peinture Dune Beige.',
    image: buildImage('build-fj40.jpg'),
    imageAlt: 'Toyota Land Cruiser FJ40 restauré en Dune Beige',
    badge: 'SÉRIE 40 // RESTAURATION',
    specs: {
      chassis: 'FJ40LV-KCJA',
      engine: '2F 4,2 L + H55F 5 VIT.',
      suspension: 'OME 2,5" LAMES RENFORCÉES',
      hours: '640 H',
    },
    upgrades:
      'Direction assistée OEM, freins à disque à l’avant, chauffage d’origine restauré et BFG KO2 33x10,5R15 sur jantes tôle grises.',
  },
  {
    id: 'fj60',
    category: 'heritage',
    series: 'SÉRIE 60',
    tag: '1986 // SWAP 12H-T',
    name: 'FJ60 1986  Break Heritage',
    summary:
      'Break importé de l’Oregon, sans corrosion, équipé d’un 12H-T turbo diesel à injection directe peu kilométré, d’une boîte 5 vitesses refaite et de graphismes deux tons d’époque.',
    cardSummary:
      'Swap 12H-T turbo diesel à injection directe, bas de caisse restaurés et bandeau terracotta deux tons sur mesure.',
    image: buildImage('build-fj60.jpg'),
    imageAlt: 'Toyota Land Cruiser FJ60 rouge, break Heritage',
    badge: 'SÉRIE 60 // SWAP DIESEL',
    specs: {
      chassis: 'FJ60LG-KA',
      engine: '12H-T TURBO DIESEL',
      suspension: 'LAMES PARABOLIQUES +5 CM',
      hours: '410 H',
    },
    upgrades:
      'Circuit de suralimentation intercoolé, échappement inox 76 mm, boîte de transfert refaite et pare-chocs acier chromés sur mesure.',
  },
  {
    id: 'hzj78',
    category: 'solid-axle',
    series: 'SÉRIE 70',
    tag: '1HZ-T // RÉSERVOIR 180 L',
    name: 'HZJ78 Troopy  Préparation expédition',
    summary:
      'Troop Carrier long châssis préparé pour plusieurs mois de désert en autonomie totale, avec carburant, eau et électricité 12 V redondants.',
    cardSummary:
      '1HZ turbo diesel, système lithium 300 Ah double batterie, ressorts paraboliques et galerie expédition.',
    image: buildImage('build-hzj78.jpg'),
    imageAlt: 'Toyota Land Cruiser 78 Troop Carrier blanc préparé pour l’expédition',
    badge: 'SÉRIE 70 // EXPÉDITION',
    specs: {
      chassis: 'HZJ78R-RJMRS',
      engine: '1HZ-T 4,2 L DIESEL',
      suspension: 'PTAC 3 900 KG PARABOLIQUE',
      hours: '320 H',
    },
    upgrades:
      'Réservoir secondaire longue distance 180 L, double batterie LiFePO4 300 Ah, pare-buffle ARB avec treuil Warn Zeon 12K et snorkel.',
  },
  {
    id: 'hdj80',
    category: 'solid-axle',
    series: 'SÉRIE 80',
    tag: '1HD-FT // 3 BLOCAGES',
    name: 'HDJ80  Préparation overland',
    summary:
      'Série 80 d’origine à triple blocage, reconstruit des ponts jusqu’au sommet : 1HD-FT 24 soupapes turbo diesel refait et suspension à ressorts avec amortisseurs à réservoir séparé.',
    cardSummary:
      '1HD-FT 24 soupapes refait, rehausse 76 mm à réservoirs séparés, blocages pneumatiques et porte-roue basculant.',
    image: buildImage('build-hdj80.jpg'),
    imageAlt: 'Toyota Land Cruiser Série 80 sur un parcours tout-terrain rocheux',
    badge: 'SÉRIE 80 // TRIPLE BLOCAGE',
    specs: {
      chassis: 'HDJ80L-GNMEX',
      engine: '1HD-FT 24S TURBO',
      suspension: '3" RÉSERVOIRS SÉPARÉS',
      hours: '285 H',
    },
    upgrades:
      'Blocages pneumatiques avant/arrière, birfields chromoly, couples 4,11, double porte-roue arrière basculant et pneus mud-terrain 35 pouces.',
  },
  {
    id: 'uzj100',
    category: 'modern',
    series: 'SÉRIE 100',
    tag: '2UZ-FE // V8 4,7 L',
    name: 'UZJ100  Expédition désert',
    summary:
      'V8 2UZ-FE fortement kilométré remis à neuf : distribution, joint de vallée, suppression de la suspension hydraulique AHC et blindage lourd pour le désert.',
    cardSummary:
      'Suppression AHC au profit de combinés filtés, couple 4,88, blocages Eaton avant/arrière et plaques de protection sous caisse.',
    image: buildImage('build-uzj100.jpg'),
    imageAlt: 'Toyota Land Cruiser Série 100 franchissant une dune de désert',
    badge: 'SÉRIE 100 // VOYAGE',
    specs: {
      chassis: 'UZJ100L-GNPEKA',
      engine: '2UZ-FE V8 4,7 L',
      suspension: '2,5" COMBINÉS + TORSION',
      hours: '190 H',
    },
    upgrades:
      'Couple 4,88 avec blocages Eaton avant/arrière, plaques de protection acier 4 mm, rocksliders et galerie de toit intégrée.',
  },
  {
    id: 'vdj200',
    category: 'modern',
    series: 'SÉRIE 200',
    tag: '1VD-FTV // 3 800 KG',
    name: 'VDJ200  Grand voyageur',
    summary:
      'V8 bi-turbo diesel de grand voyage conçu pour le remorquage lourd et les pistes corruguées, avec PTAC certifié à 3 800 kg.',
    cardSummary:
      'Fiabilisation V8 bi-turbo diesel, rehausse PTAC homologuée, treuil dissimulé et préfiltre à carburant.',
    image: buildImage('build-vdj200.jpg'),
    imageAlt: 'Toyota Land Cruiser Série 200 noir préparé pour le grand voyage',
    badge: 'SÉRIE 200 // PTAC MAJORÉ',
    specs: {
      chassis: 'VDJ200R-GNTEZ',
      engine: '1VD-FTV V8 BI-TURBO',
      suspension: 'PTAC CERTIFIÉ 3 800 KG',
      hours: '165 H',
    },
    upgrades:
      'Second filtre à carburant 2 microns, récupérateur d’huile, support de treuil 5,4 t dissimulé, maître-cylindre de frein renforcé et refroidisseur de boîte additionnel.',
  },
]

export interface FeaturedBuild {
  /** Matches the full build record so landing cards can deep-link to the archive. */
  id: string
  series: string
  extraBadge?: string
  tag: string
  name: string
  summary: string
  image: string
  imageAlt: string
  /** Wide cards span 7 columns, compact cards span 5 columns in the bento grid. */
  wide: boolean
  /** Image height token from the original design. */
  imageSize: 'lg' | 'sm'
}

/** Bento selection displayed on the landing page. */
export const featuredBuilds: FeaturedBuild[] = [
  {
    id: 'fj40',
    series: 'SÉRIE 40',
    extraBadge: 'RESTAURATION',
    tag: '1982 // 2F + H55F',
    name: 'FJ40 1982  Restauration',
    summary:
      'Restauration complète sur tournebroche, 2F six cylindres préparé, boîte 5 vitesses et finition Dune Beige d’origine.',
    image: buildImage('build-fj40.jpg'),
    imageAlt: 'Toyota Land Cruiser FJ40 restauré en Dune Beige',
    wide: true,
    imageSize: 'lg',
  },
  {
    id: 'hzj78',
    series: 'SÉRIE 70',
    tag: '1HZ-T // RÉSERVOIR 180 L',
    name: 'HZJ78 Troopy  Expédition',
    summary:
      '1HZ turbo diesel, double batterie lithium 300 Ah, lames paraboliques et barres acier sur mesure.',
    image: buildImage('build-hzj78.jpg'),
    imageAlt: 'Toyota Land Cruiser 78 Troop Carrier blanc préparé pour l’expédition',
    wide: false,
    imageSize: 'lg',
  },
  {
    id: 'hdj80',
    series: 'SÉRIE 80',
    tag: '1HD-FT // 3 BLOCAGES',
    name: 'HDJ80  Préparation overland',
    summary:
      '1HD-FT 24 soupapes refait, rehausse 76 mm à réservoirs séparés, blocages pneumatiques et porte-roue basculant.',
    image: buildImage('build-hdj80.jpg'),
    imageAlt: 'Toyota Land Cruiser Série 80 sur un parcours tout-terrain rocheux',
    wide: false,
    imageSize: 'sm',
  },
  {
    id: 'vdj200',
    series: 'SÉRIE 200',
    extraBadge: 'PTAC MAJORÉ',
    tag: '1VD-FTV // 3 800 KG',
    name: 'VDJ200  Grand voyageur',
    summary:
      'Fiabilisation V8 bi-turbo diesel, rehausse de PTAC homologuée, treuil 5,4 t dissimulé et filtration carburant secondaire.',
    image: buildImage('build-vdj200.jpg'),
    imageAlt: 'Toyota Land Cruiser Série 200 noir préparé pour le grand voyage',
    wide: true,
    imageSize: 'sm',
  },
]
