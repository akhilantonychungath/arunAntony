export const ASSETS = {
  heroPortrait: '/assets/aistudio/1001367632_a23022f9-Picsart-BackgroundRemover_43b65206.jpeg',
  thunderEffect: '/assets/aistudio/image_d7e08eef.png',
  cashCow: '/src/assets/images/edit_cash_cow_1796984377848.jpg',
  reelFinance: '/src/assets/images/edit_reel_finance_1796984380311.jpg',
  vlogMountain: '/src/assets/images/edit_vlog_mountain_1796984380392.jpg',
  studioGrading: '/src/assets/images/edit_studio_grading_1796984381369.jpg',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export const EDITOR_PROFILE = {
  brand: 'VideoAlchemist',
  name: 'Arun Antony',
  fullName: 'Arun Antony',
  role: 'Professional Video Editor',
  tagline: 'Making your videos look more cinematic and unforgettable.',
  aboutLead:
    'Welcome to the cinematic realm of Arun Antony, where creativity meets technology to craft visually stunning narratives. With a passion for storytelling and a keen eye for detail, I embark on a journey to transform ordinary footage into extraordinary visual experiences.',
  aboutExtended:
    'Over the past six years, I have partnered with YouTube documentary channels, fast-growing founders, travel filmmakers, and podcasters to build retention-engineered edits that feel unmistakably theatrical. Every cut, sound riser, and color node is timed to hold viewer attention from the first frame to the final call to action.',
  phone: '9746945554',
  location: 'Kochi, Kerala, India',
  email: 'arunantony08@gmail.com',
  availability: 'Booking Q1 & Q2 Retainers · 48h First-Cut Turnaround',
};

export const IMPACT_METRICS = [
  { value: '18M+', label: 'Combined Client Views', context: 'Across YouTube & Reels in 24 months' },
  { value: '420+', label: 'Videos Delivered', context: 'Long-form docs, shorts & podcasts' },
  { value: '+34%', label: 'Average Retention Lift', context: 'Measured over first 60 days' },
  { value: '48h', label: 'Standard Turnaround', context: 'Frame-accurate review links' },
];

export const SPECIALTIES = [
  {
    id: 'Cash Cow',
    title: 'Cash Cow Editing',
    summary:
      'High-retention YouTube documentary pacing with bespoke motion maps, kinetic typography, and sound design built for 60%+ average view duration.',
    turnaround: '48–72 hours',
    deliverables: '4K Master · Custom Soundscape · Retention Hook',
  },
  {
    id: 'Reel',
    title: 'Reels Editing',
    summary:
      'Punchy 9:16 vertical storytelling engineered for Instagram Reels, YouTube Shorts, and TikTok with rhythmic cuts and crisp animated captions.',
    turnaround: '24 hours',
    deliverables: '9:16 Vertical · Dynamic Captions · Hook Variants',
  },
  {
    id: 'Logo Animation',
    title: 'Logo Animation',
    summary:
      'Bespoke After Effects brand stingers, title cards, and lower-third motion toolkits that give your channel an unmistakable signature.',
    turnaround: '48 hours',
    deliverables: 'Alpha ProRes · MOGRT Template · SFX Stinger',
  },
  {
    id: 'Podcast',
    title: 'Podcast Edit',
    summary:
      'Multi-cam studio switching, broadcast-grade audio mastering, and viral highlight clip extraction ready for multi-platform publishing.',
    turnaround: '48 hours',
    deliverables: 'Full Multi-Cam Episode · 5 Viral Clips · Loudness -14 LUFS',
  },
];

export const TOOLSTACK = [
  {
    code: 'Pr',
    name: 'Adobe Premiere Pro',
    role: 'Primary Narrative & Multi-Cam Editing',
    accent: '#9999FF',
    bg: '#160B33',
    border: '#5E43B8',
    focus: 'Assembly, rhythmic pacing, proxy pipelines, and multi-cam podcast switching.',
  },
  {
    code: 'Ae',
    name: 'Adobe After Effects',
    role: 'Motion Graphics, VFX & Logo Stingers',
    accent: '#C49BFF',
    bg: '#1B0938',
    border: '#7C00F5',
    focus: '3D camera tracking, kinetic titles, data explainers, and seamless speed-ramp transitions.',
  },
  {
    code: 'Dr',
    name: 'DaVinci Resolve Studio',
    role: 'Cinema Color Grading & Finishing',
    accent: '#34D399',
    bg: '#091F1B',
    border: '#10B981',
    focus: 'Film emulation LUTs, skin-tone balancing, ACES color pipelines, and HDR mastering.',
  },
  {
    code: 'Au',
    name: 'Adobe Audition',
    role: 'Sound Design & Broadcast Mastering',
    accent: '#F472B6',
    bg: '#260B1A',
    border: '#DB2777',
    focus: 'Dialogue cleanup, layered risers, spatial foley, and platform-calibrated loudness.',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01. Creative Brief & Footage Ingest',
    detail:
      'Share raw footage, script notes, and channel references via Frame.io or Google Drive. Arun Antony maps out the hook structure and sonic direction within 6 hours.',
  },
  {
    step: '02. Story Cut & Retention Pacing',
    detail:
      'Assembly of the narrative spine with pattern interrupts every 6–10 seconds, eliminating dead air and sharpening the opening 15-second hook.',
  },
  {
    step: '03. Motion Graphics, Sound & Color Grade',
    detail:
      'After Effects animations, custom sound design layers, and calibrated DaVinci Resolve film grading bring theatrical polish to every scene.',
  },
  {
    step: '04. Frame-Accurate Review & Master Delivery',
    detail:
      'Two swift revision rounds with timestamped notes, followed by clean 4K masters, vertical cutdowns, and ready-to-upload thumbnails if requested.',
  },
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'cash-cow-doc',
    title: 'Cash Cow',
    subtitle: 'Inside the AI Chip Supply Chain — 14-Min Documentary',
    category: 'Cash Cow',
    client: 'Apex Media Network',
    year: '2026',
    durationSeconds: 142,
    durationLabel: '02:22',
    views: '2.4M views',
    retention: '68% avg retention',
    software: 'Premiere Pro · After Effects',
    image: ASSETS.cashCow,
    visualType: 'image',
    description:
      'Full narrative assembly, 3D map callouts, layered sub-bass tension cues, and kinetic data charts crafted for a flagship faceless finance documentary channel.',
    highlights: [
      'Custom 3-layer opening hook cut achieving 81% 30-second retention',
      '42 bespoke After Effects motion cards and timeline overlays',
      'Delivered in 4K 60fps with separated stem tracks',
    ],
  },
  {
    id: 'reel-finance',
    title: 'Reel',
    subtitle: 'How Compound Wealth Scales — 60s Vertical Series',
    category: 'Reel',
    client: 'Morales Digital',
    year: '2026',
    durationSeconds: 58,
    durationLabel: '00:58',
    views: '4.1M plays',
    retention: '94% watch-through',
    software: 'After Effects · Premiere Pro',
    image: ASSETS.reelFinance,
    visualType: 'image',
    description:
      'High-velocity vertical reel sequence pairing macro financial B-roll, whip-pan speed ramps, and precision sound risers tailored for founder authority channels.',
    highlights: [
      'Bespoke kinetic caption styling tuned for silent autoplay feeds',
      'Sub-frame audio transients synced to visual cuts',
      'Generated 14,800 saves in the first 7 days',
    ],
  },
  {
    id: 'vlog-himalaya',
    title: 'Vlog',
    subtitle: 'Ladakh Solo Ride — Cinematic Travel Film',
    category: 'Vlog',
    client: 'Rohan Vlogs',
    year: '2026',
    durationSeconds: 196,
    durationLabel: '03:16',
    views: '1.1M views',
    retention: '64% avg retention',
    software: 'DaVinci Resolve · Premiere Pro',
    image: ASSETS.vlogMountain,
    visualType: 'image',
    description:
      'Anamorphic travel storytelling blending GoPro cockpit footage, Sony FX3 cinema shots, atmospheric wind foley, and a custom teal-slate film grade.',
    highlights: [
      'Matched 3 camera color profiles (S-Log3, D-Log, Flat) in DaVinci Resolve',
      'Organic soundscape weaving engine audio into ambient orchestral swells',
      'Featured as Creator Spotlight of the Month',
    ],
  },
  {
    id: 'color-grading-reel',
    title: 'Color Grading',
    subtitle: 'Commercial Lookbook & DaVinci Resolve Showreel',
    category: 'Color Grading',
    client: 'Northline Studios',
    year: '2025',
    durationSeconds: 94,
    durationLabel: '01:34',
    views: '680K views',
    retention: '76% avg retention',
    software: 'DaVinci Resolve Studio',
    image: ASSETS.studioGrading,
    visualType: 'image',
    description:
      'Before-and-after cinema finishing showcase featuring halation, 35mm film grain modeling, and calibrated skin-tone isolation across commercial campaigns.',
    highlights: [
      'ACEScct node tree with custom Kodak 2383 print film emulation',
      'Consistent contrast ratio across studio and natural daylight exteriors',
      'Delivered in Rec.709 Web and Cinema DCP specs',
    ],
  },
  {
    id: 'podcast-master',
    title: 'Podcast Edit',
    subtitle: 'Founders Unfiltered — Episode 48 Multi-Cam',
    category: 'Podcast',
    client: 'Signalroom Media',
    year: '2026',
    durationSeconds: 118,
    durationLabel: '01:58',
    views: '540K views',
    retention: '71% avg retention',
    software: 'Premiere Pro · Audition',
    image: null,
    visualType: 'podcast',
    description:
      'Three-camera studio podcast cut with automated conversational switching, custom cold-open teaser montage, and broadcast-clean dialogue mastering.',
    highlights: [
      'Removed crosstalk and room hum while keeping natural vocal warmth',
      'Extracted 8 vertical highlight reels from the 72-minute recording',
      'Consistent -14 LUFS loudness across YouTube and Spotify Video',
    ],
  },
  {
    id: 'logo-motion',
    title: 'Logo Animation',
    subtitle: 'Kinetic Broadcast Identity & Stinger Pack',
    category: 'Logo Animation',
    client: 'Kinetik Labs',
    year: '2025',
    durationSeconds: 36,
    durationLabel: '00:36',
    views: '920K impressions',
    retention: '98% completion',
    software: 'After Effects · Audition',
    image: null,
    visualType: 'logo',
    description:
      'Sleek geometric reveal, custom transition wipes, and synchronized metallic sound stingers designed as an editable MOGRT package for recurring episodes.',
    highlights: [
      'Modular color and timing controls inside Premiere Essential Graphics',
      'Includes 4K transparent ProRes 4444 alpha exports',
      'Custom-layered swoosh and impact sound design included',
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 'marcus',
    name: 'Marcus Vance',
    shortName: 'MARCUS',
    role: 'Co-Founder',
    company: 'Apex Media Network',
    quote:
      'Perfect communication and exceptional skills. Arun Antony turned our raw scripts into our highest-retaining YouTube series. This guy is king.',
    outcome: '+39% average view duration across 18 episodes',
    featured: true,
  },
  {
    id: 'peter',
    name: 'Peter Lindqvist',
    shortName: 'PETER',
    role: 'Creative Manager',
    company: 'Northline Studios',
    quote:
      'Did a great job and understood all the requirements on the very first cut. Every color pass and sound cue felt deliberate and theatrical.',
    outcome: 'Cut revision cycles in half across 24 brand films',
    featured: true,
  },
  {
    id: 'jane',
    name: 'Jane Morales',
    shortName: 'JANE',
    role: 'CEO',
    company: 'Morales Digital',
    quote:
      'Arun Antony was wonderful to work with from kickoff to final delivery. We moved our entire monthly Reels pipeline to him and will definitely hire him again.',
    outcome: '4.1M organic Reel views in 90 days',
    featured: true,
  },
  {
    id: 'devon',
    name: 'Devon Brooks',
    shortName: 'DEVON',
    role: 'Host & Executive Producer',
    company: 'Signalroom Podcast',
    quote:
      'Our three-camera podcast used to feel flat. Arun Antony built a cold-open format and pacing rhythm that doubled our YouTube watch hours within two months.',
    outcome: '2.1x YouTube watch hours in 8 weeks',
    featured: false,
  },
  {
    id: 'meera',
    name: 'Meera Krishnan',
    shortName: 'MEERA',
    role: 'Head of Content',
    company: 'Kinetik Labs',
    quote:
      'Rare blend of editorial storytelling and technical After Effects precision. The modular motion package Arun Antony delivered saved our in-house team hours every week.',
    outcome: '6 hours saved per weekly release',
    featured: false,
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    shortName: 'ROHAN',
    role: 'Travel Filmmaker',
    company: 'Rohan Vlogs',
    quote:
      'Sent Arun Antony 400GB of rugged mountain footage and got back a film that felt ready for a festival screen. His sound design and DaVinci grade are unmatched.',
    outcome: '1.1M views on flagship Ladakh documentary',
    featured: false,
  },
];
