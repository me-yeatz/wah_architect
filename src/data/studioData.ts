export interface PhilosophyPrinciple {
  number: string;
  title: string;
  copy: string;
}

export interface ListDirectoryItem {
  number: string;
  label: string;
  copy: string;
  target: string;
}

export interface PrizeItem {
  year: string;
  title: string;
  detail: string;
}

export interface DisplayCollageItem {
  id: string;
  title: string;
  caption: string;
  year: string;
  location: string;
  material: string;
  image: string;
  alt: string;
}

export interface CoreServiceScope {
  id: string;
  letter: 'A' | 'B' | 'C' | 'D' | 'E';
  stage: string;
  title: string;
  description: string;
  scopeHeading: string;
  items: string[];
  cadTag: string;
}

export interface MatrixProject {
  id: string;
  code: string;
  project: string;
  typology: 'CULTURAL' | 'COMMERCIAL' | 'RESIDENTIAL' | 'CIVIC' | 'MIXED-USE';
  status: 'COMPLETED' | 'IN PROGRESS';
  location: string;
  year: string;
  areaSqm: string;
  client: string;
  structuralSystem: string;
  summary: string;
  image: string;
  imageAlt: string;
  cadVariant: 'plan' | 'section' | 'axonometric';
}

export interface ProcessPhase {
  id: string;
  phase: string;
  code: string;
  startCol: number;
  spanCols: number;
  durationLabel: string;
  milestone: string;
  description: string;
  cadOutputs: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  office: string;
  focus: string;
  bio: string;
  qualifications?: string[];
  registrations?: string[];
}

export interface CareerRole {
  id: string;
  code: string;
  title: string;
  department: string;
  location: string;
  type: string;
  status: 'OPEN' | 'URGENT';
  summary: string;
  requirements: string[];
}

export const STUDIO_IMAGES = {
  motionPortrait: '/assets/aistudio/image_0a829394.png',
  pitchedInterior: '/src/assets/images/thinking_pitched_interior_1795832864964.jpg',
  shadowRoom: '/src/assets/images/display_shadow_room_1795832865326.jpg',
  corridorLight: '/src/assets/images/display_corridor_light_1795832865536.jpg',
  joineryLounge: '/src/assets/images/display_joinery_lounge_1795832866311.jpg',
  concreteConstruction: '/src/assets/images/concrete_construction_mono_1795824220462.jpg',
  draftingBlueprint: '/src/assets/images/panoramic_drafting_blueprint_1795824220887.jpg',
  pavilionExterior: '/src/assets/images/hero_brutalist_exterior_1795823053850.jpg',
  atriumInterior: '/src/assets/images/featured_interior_atrium_1795823055873.jpg',
  ridgeResidence: '/src/assets/images/project_tower_2025_1795823055911.jpg',
  stairwellDetail: '/src/assets/images/index_monochrome_detail_1795823054468.jpg',
} as const;

export const LIST_DIRECTORY: ListDirectoryItem[] = [
  {
    number: '01.',
    label: 'STUDIO PROFILE',
    copy: 'Registered Architectural Consultancy Practice (LAM SP/W 56) led by Wan Azami bin Hamzah.',
    target: 'about',
  },
  {
    number: '02.',
    label: 'DESIGN PHILOSOPHY',
    copy: 'Functionality, design excellence, and technical integrity guiding every built commission.',
    target: 'thinking',
  },
  {
    number: '03.',
    label: 'SPATIAL ANALYSIS',
    copy: 'Feasibility studies, circulation efficiency, daylight calibration, and statutory compliance.',
    target: 'services',
  },
  {
    number: '04.',
    label: 'MATERIAL PALETTE',
    copy: 'Raw cast concrete, timber joinery, stone planes, and monochrome shadow interplay.',
    target: 'thinking',
  },
  {
    number: '05.',
    label: 'SELECTED WORKS',
    copy: 'Residential, cultural, civic, and commercial architecture delivered with precision.',
    target: 'projects',
  },
];

export const PRIZE_TIMELINE: PrizeItem[] = [
  {
    year: '2026',
    title: 'LAM Registration — SP/W 56',
    detail: 'Architectural Consultancy Practice · Lembaga Arkitek Malaysia',
  },
  {
    year: '2025',
    title: 'PAM Design Recognition',
    detail: 'Commendation for Spatial Restraint & Daylight Articulation',
  },
  {
    year: '2024',
    title: 'Asian Exhibition Monograph',
    detail: 'Featured Practice · Monochrome Spatial Studies & Interior Joinery',
  },
  {
    year: '2011',
    title: 'Practice Establishment',
    detail: 'Founded by Ar. Wan Azami bin Hamzah in Shah Alam, Selangor',
  },
];

export const DISPLAY_COLLAGE: DisplayCollageItem[] = [
  {
    id: 'display-01',
    title: 'Shadow Play & Low Platform Study',
    caption: '01 · SHADOW PLAY',
    year: '2026',
    location: 'Shah Alam, MY',
    material: 'Matte Plaster & Smoked Timber',
    image: STUDIO_IMAGES.shadowRoom,
    alt: 'Minimalist black and white interior showing dappled tree shadows across matte charcoal plaster walls',
  },
  {
    id: 'display-02',
    title: 'Daylight Gallery Corridor',
    caption: '02 · MINIMALIST CORRIDORS',
    year: '2025',
    location: 'Kuala Lumpur, MY',
    material: 'Honed Limestone & Black Steel Mullions',
    image: STUDIO_IMAGES.corridorLight,
    alt: 'Monochrome daylight corridor with crisp steel window shadow geometry across stone floor',
  },
  {
    id: 'display-03',
    title: 'Bespoke Timber Joinery Study',
    caption: '03 · INTERIOR JOINERY',
    year: '2025',
    location: 'Selangor, MY',
    material: 'Charred Oak Panelling & Tubular Steel',
    image: STUDIO_IMAGES.joineryLounge,
    alt: 'Moody monochrome interior featuring dark vertical timber joinery and a single tubular steel lounge chair',
  },
];

export const PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    number: '01',
    title: 'Functionality',
    copy: 'Every space should serve its intended purpose. We prioritise efficient spatial planning, usability, circulation and practical solutions that enhance everyday experiences.',
  },
  {
    number: '02',
    title: 'Design Excellence',
    copy: 'We pursue architectural solutions that demonstrate clarity, proportion, material sensitivity and thoughtful integration with the surrounding environment.',
  },
  {
    number: '03',
    title: 'Technical Integrity',
    copy: 'We recognise that good design must be supported by sound technical documentation, regulatory understanding and coordinated implementation.',
  },
];

export const MISSION_STATEMENTS: string[] = [
  'To provide comprehensive architectural consultancy services with professionalism and integrity.',
  'To develop innovative, functional and context-responsive architectural solutions.',
  'To maintain high standards of design quality, technical documentation and regulatory compliance.',
  'To establish effective collaboration with clients, consultants, contractors and relevant authorities.',
  'To create sustainable and enduring built environments that respond to the needs of present and future generations.',
];

export const CORE_SERVICES_SCOPE: CoreServiceScope[] = [
  {
    id: 'service-a',
    letter: 'A',
    stage: 'STAGE 01 · DESIGN',
    title: 'Architectural Design & Consultancy',
    description:
      'We provide architectural design services that translate client requirements into practical, functional and aesthetically considered architectural solutions.',
    scopeHeading: 'Our scope includes:',
    cadTag: 'CONCEPT & ELEVATION',
    items: [
      'Architectural concept development.',
      'Design development and architectural planning.',
      'Space planning and spatial optimisation.',
      'Building layout and configuration.',
      'Architectural elevations and façade design.',
      'Building sections and construction detailing.',
      'Material and finishing considerations.',
      'Design review and architectural coordination.',
      'Preparation of architectural presentation drawings.',
    ],
  },
  {
    id: 'service-b',
    letter: 'B',
    stage: 'STAGE 02 · PLANNING',
    title: 'Town Planning & Development Consultancy',
    description:
      'We assist clients in navigating the planning process and development requirements established by the relevant Local Authorities.',
    scopeHeading: 'Our services include:',
    cadTag: 'SUSUNATUR · LCP · KM',
    items: [
      'Preliminary planning assessment.',
      'Site analysis and development feasibility studies.',
      'Land-use and zoning considerations.',
      'Preparation of development proposals.',
      'Layout planning and land-use arrangement.',
      'Preparation of Pelan Susunatur.',
      'Preparation of Laporan Cadangan Pemajuan (LCP).',
      'Kebenaran Merancang (KM) applications.',
      'Planning compliance assessment.',
      'Coordination with planning departments.',
      'Liaison with relevant technical agencies.',
      'Monitoring of planning application progress.',
    ],
  },
  {
    id: 'service-c',
    letter: 'C',
    stage: 'STAGE 03 · APPROVALS',
    title: 'Statutory Submission & Authority Liaison',
    description:
      'We assist in preparing and coordinating statutory submissions to relevant Local Authorities and government agencies in accordance with applicable requirements.',
    scopeHeading: 'Our services include:',
    cadTag: 'OSC & STATUTORY',
    items: [
      'Preparation of architectural submission drawings.',
      'Preparation of supporting documents and application forms.',
      'Online submission through relevant authority platforms, including OSC.',
      'Preparation of hardcopy submission documents where required.',
      'Coordination of technical comments and requirements.',
      'Responses to authority queries and technical observations.',
      'Coordination of revised drawings and supplementary documents.',
      'Follow-up and liaison with relevant departments.',
      'Monitoring of application progress until the relevant decision or approval stage.',
    ],
  },
  {
    id: 'service-d',
    letter: 'D',
    stage: 'STAGE 04 · DOCUMENTATION',
    title: 'Building Documentation & Technical Drawings',
    description:
      'We prepare architectural documentation to communicate design intent, technical requirements and construction information.',
    scopeHeading: 'Our scope includes:',
    cadTag: 'WORKING DRAWINGS',
    items: [
      'Architectural working drawings.',
      'Floor plans, elevations and sections.',
      'Detailed architectural drawings.',
      'Door and window schedules.',
      'Finishing schedules.',
      'Building components and detailing.',
      'Coordination of architectural drawings with engineering disciplines.',
      'Revision and updating of construction documentation.',
    ],
  },
  {
    id: 'service-e',
    letter: 'E',
    stage: 'STAGE 05 · COORDINATION',
    title: 'Development Coordination & Consultancy',
    description:
      'We recognise that successful project delivery requires effective communication between multiple stakeholders.',
    scopeHeading: 'Our services include:',
    cadTag: 'STAKEHOLDER DELIVERY',
    items: [
      'Client and consultant coordination.',
      'Coordination with civil and structural engineers.',
      'Coordination with mechanical and electrical consultants.',
      'Technical drawing coordination.',
      'Development requirement reviews.',
      'Authority comment coordination.',
      'Project documentation management.',
      'Professional coordination throughout relevant project stages.',
    ],
  },
];

export const MATRIX_PROJECTS: MatrixProject[] = [
  {
    id: 'monterez-courtyard',
    code: 'WAH-26-01',
    project: 'Monterez Courtyard House',
    typology: 'RESIDENTIAL',
    status: 'IN PROGRESS',
    location: 'Shah Alam, MY',
    year: '2026',
    areaSqm: '840 SQM',
    client: 'Private Commission',
    structuralSystem: 'Cast Concrete Frame & Timber Louver Screens',
    summary:
      'A quiet inward-facing residence organized around shaded tropical courtyards, natural cross-ventilation, and monochrome plaster surfaces.',
    image: STUDIO_IMAGES.shadowRoom,
    imageAlt: 'Monochrome interior courtyard study with dappled tree shadows across matte plaster walls',
    cadVariant: 'plan',
  },
  {
    id: 'kl-gallery-annex',
    code: 'WAH-25-04',
    project: 'Sentul Gallery Pavilion',
    typology: 'CULTURAL',
    status: 'COMPLETED',
    location: 'Kuala Lumpur, MY',
    year: '2025',
    areaSqm: '3,200 SQM',
    client: 'Yayasan Seni Kontemporari',
    structuralSystem: 'Pitched Concrete Gable & Steel Apex Skylight',
    summary:
      'A tranquil exhibition hall defined by a symmetrical pitched concrete roof and linear skylight washing raw walls in diffused zenithal daylight.',
    image: STUDIO_IMAGES.pitchedInterior,
    imageAlt: 'Minimalist pitched gable concrete gallery room with overhead skylight',
    cadVariant: 'section',
  },
  {
    id: 'damansara-archive',
    code: 'WAH-25-07',
    project: 'Damansara Design Studio',
    typology: 'COMMERCIAL',
    status: 'COMPLETED',
    location: 'Petaling Jaya, MY',
    year: '2025',
    areaSqm: '1,450 SQM',
    client: 'Atelier Karya Sdn Bhd',
    structuralSystem: 'Exposed Concrete Slab & Blackened Steel Mullions',
    summary:
      'Daylight-driven studio corridor and archival library balancing crisp geometric window grids with acoustic charred oak workrooms.',
    image: STUDIO_IMAGES.corridorLight,
    imageAlt: 'Daylight gallery corridor with crisp geometric window shadows on stone flooring',
    cadVariant: 'axonometric',
  },
  {
    id: 'subang-civic-hall',
    code: 'WAH-24-02',
    project: 'Subang Civic Resource Centre',
    typology: 'CIVIC',
    status: 'COMPLETED',
    location: 'Selangor, MY',
    year: '2024',
    areaSqm: '6,800 SQM',
    client: 'Majlis Bandaraya Subang',
    structuralSystem: 'Precast Concrete Colonnade & Deep Shading Fins',
    summary:
      'Public reading hall and community archive featuring sheltered colonnades and passive solar shading suited to equatorial daylight.',
    image: STUDIO_IMAGES.pavilionExterior,
    imageAlt: 'Monolithic concrete cultural pavilion exterior with cantilevered shade structure',
    cadVariant: 'section',
  },
  {
    id: 'bangsar-atelier-lounge',
    code: 'WAH-24-05',
    project: 'Bangsar Private Salon',
    typology: 'RESIDENTIAL',
    status: 'COMPLETED',
    location: 'Kuala Lumpur, MY',
    year: '2024',
    areaSqm: '520 SQM',
    client: 'Private Collector',
    structuralSystem: 'Bespoke Charred Oak Joinery & Steel Framing',
    summary:
      'Intimate monochrome interior renovation pairing vertical dark timber joinery with calibrated slot lighting and sculptural stone floors.',
    image: STUDIO_IMAGES.joineryLounge,
    imageAlt: 'Moody monochrome interior featuring bespoke dark timber joinery and steel chair',
    cadVariant: 'plan',
  },
];

export const DELIVERY_PHASES: ProcessPhase[] = [
  {
    id: 'concept',
    phase: 'Conceptual Planning',
    code: '01',
    startCol: 1,
    spanCols: 4,
    durationLabel: 'WEEKS 01–08',
    milestone: 'Design Brief & Feasibility',
    description:
      'Site analysis, spatial planning studies, functional zoning, and preliminary architectural concept development.',
    cadOutputs: ['Feasibility Report', 'Concept Massing', 'Spatial Zoning'],
  },
  {
    id: 'schematic',
    phase: 'Design Development',
    code: '02',
    startCol: 4,
    spanCols: 5,
    durationLabel: 'WEEKS 09–22',
    milestone: 'Material & Plan Freeze',
    description:
      'Refinement of architectural proportions, material palette, interior joinery, and multidisciplinary engineering coordination.',
    cadOutputs: ['1:100 Plans & Elevations', 'Material Schedule', 'Consultant Coordination'],
  },
  {
    id: 'permitting',
    phase: 'Authority Submissions',
    code: '03',
    startCol: 8,
    spanCols: 5,
    durationLabel: 'WEEKS 20–34',
    milestone: 'Statutory Approval',
    description:
      'Preparation and submission of statutory building plans, regulatory compliance dossiers, and technical authority clearances.',
    cadOutputs: ['Authority Submission Set', 'UBBL Compliance', 'Fire & Life Safety'],
  },
  {
    id: 'construction',
    phase: 'Documentation & Site',
    code: '04',
    startCol: 12,
    spanCols: 7,
    durationLabel: 'WEEKS 35–68',
    milestone: 'Completion & Handover',
    description:
      'Detailed construction drawings, tender administration, site inspections, and coordinated project handover.',
    cadOutputs: ['Construction Details', 'Tender Documentation', 'As-Built Handover'],
  },
];

export const PEOPLE_TEAM: TeamMember[] = [
  {
    id: 'wan-azami-hamzah',
    name: 'Ar. Wan Azami bin Hamzah',
    role: 'ARKITEK PRINSIPAL',
    credentials: 'LAM SP/W 56 · PAM',
    office: 'SHAH ALAM, SELANGOR',
    focus: 'Architectural Design & Statutory Practice',
    bio: 'Principal Architect leading Wan Azami Hamzah Architect, guiding design integrity, client communication, and regulatory excellence.',
  },
  {
    id: 'wan-muhammad-khairil',
    name: 'Wan Muhammad Khairil',
    role: 'PROJECT & TECHNICAL LEAD',
    credentials: 'TECHNICAL COORDINATION',
    office: 'SHAH ALAM, SELANGOR',
    focus: 'Construction Documentation & Site Delivery',
    bio: 'Directs multidisciplinary technical coordination, authority submissions, and contractor execution across active developments.',
  },
  {
    id: 'm-nor-hidayat',
    name: 'M.NOR HIDAYAT',
    role: 'PROJECT COORDINATOR',
    credentials: 'CIDB W81141020110008 · MBOT GT26080687',
    office: 'SHAH ALAM, SELANGOR',
    focus: 'Construction Management & Built Environment Coordination',
    qualifications: [
      'Dip. in Architecture Technology',
      'B.Sc (Hons) Construction Management',
      'M.Sc Built Environment',
    ],
    registrations: [
      'CIDB No Id: W81141020110008',
      'MBOT Reg NO: GT26080687',
    ],
    bio: 'Coordinates architectural project execution, construction management, technical compliance, and multidisciplinary built-environment workflows.',
  },
  {
    id: 'studio-architects',
    name: 'Design & Spatial Team',
    role: 'ARCHITECTURE & INTERIORS',
    credentials: 'CONSULTANCY PRACTICE',
    office: 'SHAH ALAM, SELANGOR',
    focus: 'Feasibility, Spatial Planning & Joinery',
    bio: 'Collaborative group of architectural designers and technical coordinators translating client objectives into enduring built environments.',
  },
];

export const OPEN_ROLES: CareerRole[] = [
  {
    id: 'role-senior-architect',
    code: 'WAH-01',
    title: 'Project Architect',
    department: 'DESIGN & SUBMISSIONS',
    location: 'Shah Alam, Selangor',
    type: 'Full-Time',
    status: 'URGENT',
    summary:
      'Lead architectural design development, statutory authority submissions, and technical consultant coordination for residential and commercial commissions.',
    requirements: [
      'LAM Part II / Part III qualification with solid Malaysian authority submission experience',
      'Proficiency in AutoCAD, Revit / BIM, and UBBL compliance documentation',
      'Strong attention to spatial proportion, detailing, and site communication',
    ],
  },
  {
    id: 'role-assistant-architect',
    code: 'WAH-02',
    title: 'Assistant Architect',
    department: 'CONCEPT & DOCUMENTATION',
    location: 'Shah Alam, Selangor',
    type: 'Full-Time',
    status: 'OPEN',
    summary:
      'Support conceptual planning, 3D spatial studies, construction drawings, and tender documentation packages.',
    requirements: [
      'Bachelor or Master of Architecture degree with strong design portfolio',
      'Fluency in AutoCAD, SketchUp / Rhino, and architectural presentation graphics',
      'Collaborative work ethic across design and technical coordination tasks',
    ],
  },
  {
    id: 'role-draughtsperson',
    code: 'WAH-03',
    title: 'Architectural Technical Draughtsperson',
    department: 'TECHNICAL & BIM',
    location: 'Shah Alam, Selangor',
    type: 'Full-Time',
    status: 'OPEN',
    summary:
      'Produce precise construction drawings, authority submission sheets, and coordinated architectural detail packages.',
    requirements: [
      'Diploma in Architecture or equivalent technical drafting experience',
      'High accuracy in AutoCAD / BIM construction documentation standards',
      'Experience preparing municipal and Bomba submission drawing sets',
    ],
  },
];
