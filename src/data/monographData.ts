export type TypologyCategory =
  | 'All'
  | 'Civic & Sacred'
  | 'Civic Museums'
  | 'Long-Span Concrete'
  | 'Urban Masterplans';

export type ProjectSpreadLayout =
  | 'standard-split'
  | 'vertical-focus'
  | 'panoramic-feature'
  | 'inverted-split'
  | 'hero-elevation'
  | 'vertical-spine';

export interface DirectoryIndexItem {
  number: string;
  title: string;
  description: string;
  filterValue: TypologyCategory;
  targetSection: string;
}

export interface PhilosophyPrinciple {
  code: string;
  title: string;
  detail: string;
}

export interface MonographProject {
  id: string;
  indexCode: string; // e.g. Project_01
  name: string;
  typology: Exclude<TypologyCategory, 'All'>;
  status: 'Under Construction' | 'Completed';
  architectureStyle?: string;
  preserveColor?: boolean;
  layoutVariant: ProjectSpreadLayout;
  location: string;
  spanOrArea: string;
  year: string;
  client: string;
  structuralSystem: string;
  summary: string;
  primaryImage: string;
  primaryAlt: string;
  detailImages: [string, string];
  detailAlts: [string, string];
  galleryImages?: { src: string; alt: string }[];
  engineeringNotes: string[];
  cadVariant: 'plan' | 'section' | 'axonometric';
  paginationIndex: 0 | 1 | 2;
}

export interface ArchiveBentoItem {
  id: string;
  projectId: string;
  indexCode: string;
  title: string;
  location: string;
  year: string;
  typology: string;
  image: string;
  alt: string;
  spanClass: string;
}

export const MONOGRAPH_IMAGES = {
  surauJuasih: '/assets/aistudio/3f729d4f-1411-4bd2-8707-6eb0c071fc45_b9a55cd6.png',
  directorPortrait: '/assets/aistudio/image_a2d55480.png',
  heroBridge: '/src/assets/images/hero_longspan_bridge_1795834038406.jpg',
  archiVault: '/src/assets/images/archi_concrete_vault_1795834039058.jpg',
  museumElevation: '/src/assets/images/project03_museum_elevation_1795834039205.jpg',
  urbanMasterplan: '/src/assets/images/project04_urban_masterplan_1795834040268.jpg',
  closingBridge: '/src/assets/images/closing_bridge_horizon_1795834040359.jpg',
  brutalistExterior: '/src/assets/images/hero_brutalist_exterior_1795823053850.jpg',
  atriumInterior: '/src/assets/images/featured_interior_atrium_1795823055873.jpg',
  monolithTower: '/src/assets/images/project_tower_2025_1795823055911.jpg',
  concreteDetail: '/src/assets/images/index_monochrome_detail_1795823054468.jpg',
  archiveFacade: '/src/assets/images/archive_concrete_facade_1795823056305.jpg',
  concreteConstruction: '/src/assets/images/concrete_construction_mono_1795824220462.jpg',
  pitchedInterior: '/src/assets/images/thinking_pitched_interior_1795832864964.jpg',
  corridorLight: '/src/assets/images/display_corridor_light_1795832865536.jpg',
} as const;

export const DIRECTORY_INDEX: DirectoryIndexItem[] = [
  {
    number: '01.',
    title: 'Civic Museums',
    description:
      'Zenithal daylight galleries, quiet stone plinths, and monumental board-formed exhibition halls engineered for cultural permanence.',
    filterValue: 'Civic Museums',
    targetSection: 'selected-works',
  },
  {
    number: '02.',
    title: 'Long-Span Concrete',
    description:
      'Post-tensioned viaducts, ribbed barrel vaults, and cantilevered structural slabs balancing Swiss precision with Japanese spatial restraint.',
    filterValue: 'Long-Span Concrete',
    targetSection: 'selected-works',
  },
  {
    number: '03.',
    title: 'Urban Masterplans',
    description:
      'Civic pedestrian axes, sunken cultural courts, and transit-oriented metropolitan districts calibrated to topography and microclimate.',
    filterValue: 'Urban Masterplans',
    targetSection: 'selected-works',
  },
  {
    number: '04.',
    title: 'Monograph & Archive',
    description:
      'Complete catalogue of built infrastructures, structural research plates, and statutory consultancy documentation (LAM SP/W 56).',
    filterValue: 'All',
    targetSection: 'portfolio-archive',
  },
];

export const ARCHI_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    code: '01',
    title: 'Structural Honesty',
    detail:
      'Primary load-bearing concrete frames remain legible without applied ornament, turning shear walls and post-tensioned ribs into spatial rhythm.',
  },
  {
    code: '02',
    title: 'Calibrated Daylight',
    detail:
      'Clerestories, deep coffered soffits, and recessed light slots wash raw mineral surfaces in shadow-graded illumination.',
  },
  {
    code: '03',
    title: 'Civic Permanence',
    detail:
      'Every bridge, museum plinth, and urban plaza is detailed for multi-generational durability, acoustic calm, and effortless public circulation.',
  },
];

export const MONOGRAPH_PROJECTS: MonographProject[] = [
  {
    id: 'surau-juasih',
    indexCode: 'Project_01',
    name: 'Surau, Juasih Negeri Sembilan',
    typology: 'Civic & Sacred',
    status: 'Under Construction',
    architectureStyle: 'Contemporary Tropical Nusantara Vernacular',
    preserveColor: true,
    layoutVariant: 'hero-elevation',
    location: 'Juasih, Negeri Sembilan, MY',
    spanOrArea: '1,150 SQM',
    year: '2026',
    client: 'Komuniti Kariah Juasih',
    structuralSystem:
      'Fair-Faced Clay Masonry, Terracotta Breeze-Block Screens & Tiered Metal Roof',
    summary:
      'Grounded in Contemporary Tropical Nusantara and Negeri Sembilan vernacular tectonics, Surau Juasih reinterprets the traditional three-tiered pyramidal roof (bumbung bertingkat) in standing-seam metal crowned by a louvered clerestory lantern for passive stack ventilation and zenithal daylight. Fair-faced red clay brickwork is paired with perforated terracotta breeze-block screens that filter equatorial glare while nurturing quiet prayer spaces around a sheltered central courtyard.',
    primaryImage: MONOGRAPH_IMAGES.surauJuasih,
    primaryAlt:
      'Elevated exterior architectural view of Surau Juasih Negeri Sembilan featuring three-tiered pyramidal standing-seam metal roof, fair-faced red brickwork, and perforated terracotta ventilation screens',
    detailImages: [
      '/assets/aistudio/surau-juasih/warm-tropical-courtyard-dusk.png',
      '/assets/aistudio/surau-juasih/surau-juasih-01.png',
    ],
    detailAlts: [
      'Warm tropical courtyard at dusk at Surau Juasih',
      'Surau Juasih architectural exterior view',
    ],
    galleryImages: [
      {
        src: MONOGRAPH_IMAGES.surauJuasih,
        alt: 'Surau Juasih Negeri Sembilan master exterior elevation',
      },
      {
        src: '/assets/aistudio/surau-juasih/warm-tropical-courtyard-dusk.png',
        alt: 'Warm tropical courtyard at dusk at Surau Juasih',
      },
      {
        src: '/assets/aistudio/surau-juasih/surau-juasih-01.png',
        alt: 'Surau Juasih exterior perspective view',
      },
      {
        src: '/assets/aistudio/surau-juasih/surau-juasih-02.png',
        alt: 'Surau Juasih architectural detail view',
      },
      {
        src: '/assets/aistudio/surau-juasih/surau-juasih-03.png',
        alt: 'Surau Juasih contextual architectural view',
      },
    ],
    engineeringNotes: [
      'Three-tiered standing-seam metal pyramidal roof with deep eaves shields perimeter walls from tropical rainfall and solar heat gain.',
      'Perforated terracotta kerawang screens enable continuous natural cross-ventilation while preserving prayer hall acoustic and visual calm.',
      'Louvered upper clerestory lantern draws warm air upward above an internal planted courtyard and axial pedestrian arrival walkway.',
    ],
    cadVariant: 'plan',
    paginationIndex: 0,
  },
  {
    id: 'project-01',
    indexCode: 'Project_02',
    name: 'Aare Viaduct & Civic Promenade',
    typology: 'Long-Span Concrete',
    status: 'Completed',
    layoutVariant: 'standard-split',
    location: 'Basel / Zurich Corridor, CH',
    spanOrArea: '184m Clear Span',
    year: '2026',
    client: 'Cantonal Infrastructure Board',
    structuralSystem: 'Post-Tensioned Box Girder & Inclined Pier Struts',
    summary:
      'A sweeping single-arch concrete crossing integrating municipal pedestrian walkways beneath a hollow-core post-tensioned roadway deck.',
    primaryImage: MONOGRAPH_IMAGES.heroBridge,
    primaryAlt: 'Vertical crop of sweeping long-span concrete bridge pier and arch rib over calm water',
    detailImages: [
      MONOGRAPH_IMAGES.concreteConstruction,
      MONOGRAPH_IMAGES.concreteDetail,
    ],
    detailAlts: [
      'Detail of board-formed concrete pier formwork geometry',
      'Sharp concrete shadow junction along stair and abutment',
    ],
    engineeringNotes: [
      '184m post-tensioned continuous box girder cast in balanced cantilever segments.',
      'Low-carbon pozzolanic concrete mix achieving 80 MPa compressive strength.',
      'Integrated concealed drainage channels within inclined concrete abutments.',
    ],
    cadVariant: 'section',
    paginationIndex: 0,
  },
  {
    id: 'project-02',
    indexCode: 'Project_03',
    name: 'Kuala Lumpur Monograph Atrium',
    typology: 'Civic Museums',
    status: 'Completed',
    layoutVariant: 'vertical-focus',
    location: 'Kuala Lumpur, MY',
    spanOrArea: '14,600 SQM',
    year: '2025',
    client: 'National Cultural Foundation',
    structuralSystem: 'Board-Formed Shear Walls & Deep Coffered Roof Slab',
    summary:
      'An inward-facing museum sanctuary organized around a vertical concrete light well and tranquil gallery promenades.',
    primaryImage: MONOGRAPH_IMAGES.atriumInterior,
    primaryAlt: 'Tall vertical concrete museum atrium interior bathed in zenithal daylight',
    detailImages: [
      MONOGRAPH_IMAGES.pitchedInterior,
      MONOGRAPH_IMAGES.corridorLight,
    ],
    detailAlts: [
      'Upper pitched gable gallery ceiling with linear skylight aperture',
      'Daylight gallery corridor showing cast window mullions across stone floor',
    ],
    engineeringNotes: [
      'Monolithic 420mm acoustic concrete perimeter walls without expansion joints.',
      'Gravity-driven thermal stack ventilation concealed behind upper clerestory baffles.',
      'Hand-troweled terrazzo plinth calibrated on a strict 1,200mm Swiss modular grid.',
    ],
    cadVariant: 'plan',
    paginationIndex: 1,
  },
  {
    id: 'project-03',
    indexCode: 'Project_04',
    name: 'Setouchi Kunsthalle Elevation',
    typology: 'Civic Museums',
    status: 'Completed',
    layoutVariant: 'panoramic-feature',
    location: 'Takamatsu, JP',
    spanOrArea: '21,400 SQM · 18m Cantilever',
    year: '2025',
    client: 'Setouchi Prefecture Museum Trust',
    structuralSystem: 'Prestressed Cantilevered Concrete Colonnade',
    summary:
      'A horizontal concrete art kunsthalle floating on a carved granite plinth, shaded by an 18-meter cantilevered loggia slab.',
    primaryImage: MONOGRAPH_IMAGES.museumElevation,
    primaryAlt: 'Wide panoramic front elevation of brutalist civic art museum with deep concrete cantilever',
    detailImages: [
      MONOGRAPH_IMAGES.archiveFacade,
      MONOGRAPH_IMAGES.concreteDetail,
    ],
    detailAlts: [
      'Exterior board-formed concrete panel joint detail',
      'Interior granite stair junction beneath cantilevered soffit',
    ],
    engineeringNotes: [
      '18m peripheral concrete canopy shields glazing from direct equatorial solar gain.',
      'Seismic base isolation bearings anchored to bedrock beneath the stone podium.',
      'Double-height column-free temporary sculpture hall with 6.5m clear soffit.',
    ],
    cadVariant: 'section',
    paginationIndex: 0,
  },
  {
    id: 'project-04',
    indexCode: 'Project_05',
    name: 'Shinagawa Civic Cultural Axis',
    typology: 'Urban Masterplans',
    status: 'Completed',
    layoutVariant: 'inverted-split',
    location: 'Tokyo / Selangor Twin Study',
    spanOrArea: '48,000 SQM District',
    year: '2024',
    client: 'Metropolitan Urban Development Authority',
    structuralSystem: 'Sunken Reinforced Retaining Courts & Pedestrian Bridges',
    summary:
      'A multi-level concrete civic masterplan carving subterranean lecture courts and continuous pedestrian axes beneath mid-rise cultural pavilions.',
    primaryImage: MONOGRAPH_IMAGES.urbanMasterplan,
    primaryAlt: 'Oblique aerial monochrome photograph of geometric concrete urban masterplan plaza',
    detailImages: [
      MONOGRAPH_IMAGES.corridorLight,
      MONOGRAPH_IMAGES.closingBridge,
    ],
    detailAlts: [
      'Sunken arcade promenade shadow rhythm',
      'Pedestrian footbridge linking north and south civic quadrants',
    ],
    engineeringNotes: [
      'Unified 9.6m x 9.6m subterranean structural bay linking transit concourse to galleries.',
      'Permeable rainwater detention courts integrated into terraced granite amphitheaters.',
      'Zero-curb continuous pedestrian grading across four interconnected city blocks.',
    ],
    cadVariant: 'axonometric',
    paginationIndex: 2,
  },
  {
    id: 'project-05',
    indexCode: 'Project_06',
    name: 'Sentul Vaulted Assembly Hall',
    typology: 'Long-Span Concrete',
    status: 'Completed',
    layoutVariant: 'hero-elevation',
    location: 'Shah Alam / Kuala Lumpur, MY',
    spanOrArea: '64m Ribbed Vault · 11,200 SQM',
    year: '2024',
    client: 'Malaysian Institute of Urban Culture',
    structuralSystem: 'Parabolic Cast-In-Situ Concrete Ribbed Barrel Vault',
    summary:
      'Monumental column-free civic assembly hall enclosed by rhythmic parabolic concrete ribs and high-level clerestory glazing.',
    primaryImage: MONOGRAPH_IMAGES.brutalistExterior,
    primaryAlt: 'Large concrete cultural pavilion facade with deep cantilevered structural concrete shell',
    detailImages: [
      MONOGRAPH_IMAGES.archiVault,
      MONOGRAPH_IMAGES.concreteConstruction,
    ],
    detailAlts: [
      'Interior view of long-span parabolic concrete ribs',
      'External concrete buttress formwork detail',
    ],
    engineeringNotes: [
      '64m clear-span concrete ribs spaced at 4.8m centers with acoustic wood-wool backing.',
      'High-level north-facing sawtooth clerestories eliminating direct glare.',
      'Compliant with LAM statutory documentation and full civil/M&E coordination.',
    ],
    cadVariant: 'section',
    paginationIndex: 1,
  },
  {
    id: 'project-09',
    indexCode: 'Project_09',
    name: 'Otemachi Archival Monolith',
    typology: 'Urban Masterplans',
    status: 'Completed',
    layoutVariant: 'vertical-spine',
    location: 'Tokyo / Zurich Axis',
    spanOrArea: '19,800 SQM · 14 Floors',
    year: '2023',
    client: 'East Asian Architecture Archive',
    structuralSystem: 'Precast Concrete Exoskeleton & Central Service Core',
    summary:
      'A slender monolithic tower housing rare architectural drawings, public reading rooms, and seismic-protected conservation vaults.',
    primaryImage: MONOGRAPH_IMAGES.monolithTower,
    primaryAlt: 'Tall vertical black and white photograph of monolithic precast concrete tower facade',
    detailImages: [
      MONOGRAPH_IMAGES.archiveFacade,
      MONOGRAPH_IMAGES.pitchedInterior,
    ],
    detailAlts: [
      'Precast concrete louvre fin assembly',
      'Top-floor archival reading gallery illuminated by zenithal light',
    ],
    engineeringNotes: [
      'Peripheral precast concrete diagrid mullions eliminate perimeter corner columns.',
      'Passive archive vaults stabilized at 45% RH using high thermal-mass core walls.',
      'Ground-level public colonnade connects seamlessly into adjacent urban boulevard.',
    ],
    cadVariant: 'axonometric',
    paginationIndex: 2,
  },
];

export const ARCHIVE_BENTO_ITEMS: ArchiveBentoItem[] = [
  {
    id: 'arc-01',
    projectId: 'project-05',
    indexCode: 'ARC_01',
    title: 'Ribbed Vault Hall',
    location: 'Kuala Lumpur, MY',
    year: '2024',
    typology: 'Long-Span Concrete',
    image: MONOGRAPH_IMAGES.archiVault,
    alt: 'Monumental ribbed concrete vault hall interior with natural daylight shafts',
    spanClass: 'md:col-span-2 md:row-span-2 aspect-[16/10]',
  },
  {
    id: 'arc-02',
    projectId: 'project-03',
    indexCode: 'ARC_02',
    title: 'Setouchi Kunsthalle',
    location: 'Takamatsu, JP',
    year: '2025',
    typology: 'Civic Museums',
    image: MONOGRAPH_IMAGES.archiveFacade,
    alt: 'Crisp monochrome concrete facade study of civic art museum',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'arc-03',
    projectId: 'project-04',
    indexCode: 'ARC_03',
    title: 'Shinagawa Civic Axis',
    location: 'Tokyo, JP',
    year: '2024',
    typology: 'Urban Masterplans',
    image: MONOGRAPH_IMAGES.urbanMasterplan,
    alt: 'Aerial monochrome view of urban concrete civic masterplan',
    spanClass: 'aspect-[4/3]',
  },
];
