/**
 * site/seedFabulousExperience.js
 * Verified entertainment, live comedy, docu-series & F.E. TV network seed for
 * The Fabulous Experience (thefabulousexperience.com).
 */

export const REALITY_SEASON_1_EPISODES = [
  {
    id: 'reality-s1-prologue',
    episodeNum: 'PROLOGUE',
    title: 'Inside Fabulous Cuts: Where Cuts Meet Unfiltered Conversation',
    duration: '03:00',
    status: 'Season 1 Showcase',
    producer: 'Kokora Productions',
    host: 'Boris Shakarov ("Boris the Butcher — your Business Guru")',
    poster: './assets/media/commercial-still-15.jpg',
    description: 'Step into North Scottsdale’s Grayhawk Plaza where every haircut comes with a story. Meet Boris Shakarov and the Fabulous Cuts team as precision craft meets candid conversations on entrepreneurship, resilience, and building wealth.'
  },
  {
    id: 'reality-s1-ep1',
    episodeNum: 'EPISODE 01',
    title: 'Chair Confessions & The Entrepreneurial Grind',
    duration: '30:00',
    status: 'Pilot Filmed — Ready for Drive Sync',
    producer: 'Kokora Productions',
    host: 'Boris Shakarov & Featured Scottsdale Founders',
    poster: './assets/media/boris-shakarov-portrait.jpg',
    description: 'Behind-the-chair interviews unpacking real founder breakthroughs, setbacks, and the mindset required to build something lasting from the ground up.'
  },
  {
    id: 'reality-s1-ep2',
    episodeNum: 'EPISODE 02',
    title: '3-Minute Business Breakdowns & Shop Talk',
    duration: '03:15',
    status: 'Filmed — Ready for Drive Sync',
    producer: 'Kokora Productions',
    host: 'Boris Shakarov & The Fabulous Cuts Crew',
    poster: './assets/media/shop-floor-scottsdale.jpg',
    description: 'Rapid-fire lessons on business feedback, time balance, and customer loyalty — filmed live on the shop floor between fades and hot-towel shaves.'
  },
  {
    id: 'reality-s1-ep3',
    episodeNum: 'EPISODE 03',
    title: 'Friday Lights: Transforming the Shop Into a Comedy Club',
    duration: '28:00',
    status: 'Season 1 Feature',
    producer: 'Kokora Productions',
    host: 'Boris Shakarov, Nick Stamos & Valley Comics',
    poster: './assets/media/comedy-crowd-inside.jpg',
    description: 'When the clippers power down at 5 PM, cameras roll as the crew sets the curtains, mics, pizza sponsors, and F.E. TV Restream rig for Scottsdale’s wildest Friday comedy lounge.'
  }
];

export const FE_SPONSOR_PACKAGES = [
  {
    id: 'fe-sponsor-friday-show',
    tier: 'Single Show Feature',
    name: 'Friday Comedy Presenting Sponsor',
    price: 450,
    billingLabel: '/ show',
    tagline: 'Own the room & the live F.E. TV broadcast',
    description: 'Sponsor an upcoming Friday Night Comedy Showcase inside Grayhawk Plaza with stage intro shoutouts, all 9 in-shop HD TVs, and live F.E. TV stream recognition.',
    features: [
      'Live stage & host intro shoutout by Nick Stamos',
      'Logo & QR overlay on all 9 HD shop screens all night',
      'Mention during the live F.E. TV YouTube broadcast',
      '4 VIP Seats (Front-Row Lounge Table) for your guests'
    ]
  },
  {
    id: 'fe-sponsor-monthly-tv-comedy',
    tier: 'Most Popular',
    name: '9-TV Network + Monthly Comedy Partner',
    price: 599,
    billingLabel: '/ month',
    tagline: 'Daily Scottsdale chairs + 4 Friday shows/month',
    description: '30-second HD commercial rotating daily across all 9 Fabulous Cuts TVs PLUS full Friday Comedy Lounge screen takeover every week.',
    features: [
      '30-second HD commercial across all 9 TVs 7 days/week',
      'Dedicated Friday Comedy Lounge sponsor rotation (6–10 PM)',
      'On-screen QR lead-capture & monthly creative swaps',
      '2 VIP tickets every Friday night'
    ]
  },
  {
    id: 'fe-sponsor-reality-partner',
    tier: 'Series Executive Partner',
    name: 'Reality Series & Full Network Brand Partner',
    price: 999,
    billingLabel: '/ month',
    tagline: 'TV integration + 9-TV priority + live comedy VIP',
    description: 'Featured sponsor integration inside The Fabulous Reality Experience episodes, F.E. TV broadcasts, priority 9-TV shop rotation, and waiting-lounge counter presence.',
    features: [
      'On-camera or end-slate integration on The Fabulous Reality Experience',
      'Priority 30-second rotation across all 9 shop TVs',
      'Physical waiting-lounge display & QR cards in Grayhawk Plaza',
      '4 VIP Comedy Passes/month + guest chair interview opportunity'
    ]
  }
];

function getUpcomingFridays(count = 4) {
  const result = [];
  const d = new Date();
  d.setHours(18, 0, 0, 0);
  const daysUntilFriday = (5 - d.getDay() + 7) % 7 || 7;
  d.setDate(d.getDate() + daysUntilFriday);

  for (let i = 0; i < count; i++) {
    const copy = new Date(d.getTime() + i * 7 * 24 * 60 * 60 * 1000);
    const iso = copy.toISOString().split('T')[0];
    result.push({ iso, index: i + 1 });
  }
  return result;
}

export function buildFabulousExperienceContentSeed() {
  const items = {};
  const fridays = getUpcomingFridays(4);
  const themes = [
    { name: 'Friday Night Stand-Up & Open Mic', sub: 'Pro Comics, Crowd Work & Entrepreneur Networking' },
    { name: 'Laughing at the Entrepreneurial World', sub: 'Where Scottsdale Business Meets Comedy (Co-Ed Night Out)' },
    { name: 'Keyword Challenge & Prize Money Edition', sub: 'Comics Must Drop Live Trigger Words to Win Cash Prizes' },
    { name: 'F.E. TV Live Taping & Scottsdale Comedy Jam', sub: 'Filmed Live Inside Fabulous Cuts Lounge' }
  ];

  fridays.forEach((fri, idx) => {
    const meta = themes[idx % themes.length];
    const id = `fe-comedy-friday-${idx + 1}`;
    items[id] = {
      type: 'event',
      id,
      title: `The Fabulous Comedy Experience — ${meta.name}`,
      slug: id,
      date: fri.iso,
      startTime: 'Sign-Ups 7:30 PM • Live Show 8:00–10:00 PM MST',
      description: `${meta.sub}. FREE entry & FREE open mic every Friday night (18+) inside Fabulous Cuts at Grayhawk Plaza — complimentary pizza & drinks provided (donations welcomed!). Open-mic sign-ups start at 7:30 PM; live comedy & weekly secret-word competition run 8:00–10:00 PM with host Nick Stamos ($50 cash 1st place + prizes for 2nd & 3rd place) and live streaming on F.E. TV.`,
      location: {
        type: 'physical',
        venueName: 'Fabulous Cuts Lounge (Grayhawk Plaza)',
        address: '20701 North Scottsdale Road, Suite 103C, Scottsdale, AZ 85255',
        meetingUrl: 'https://www.youtube.com/@thefabulousstudio/streams'
      },
      flyerUrl: idx % 2 === 0 ? './assets/media/comedy-friday-flyer.jpg' : './assets/media/comedy-crowd-inside.jpg',
      bannerUrl: './assets/media/comedy-crowd-inside.jpg',
      promoVideoUrl: './assets/media/fabulous-cuts-commercial.mp4',
      ticketTypes: [
        {
          id: `${id}-free-rsvp`,
          name: 'FREE Entry & Open-Mic RSVP (Pizza & Drinks Included)',
          price: 0.0,
          capacity: 60,
          sold: 18 + idx * 3,
          description: 'FREE admission every Friday! Sign-ups open 7:30 PM · Live Show & Contest 8:00–10:00 PM. Complimentary pizza & drinks provided — donations welcomed.'
        },
        {
          id: `${id}-donation-10`,
          name: 'Community Supporter Donation ($10)',
          price: 10.0,
          capacity: 40,
          sold: 6,
          description: 'Optional donation supporting free weekly pizza, drinks, and comedian prize payouts ($50 1st place + 2nd & 3rd prizes).'
        },
        {
          id: `${id}-donation-25`,
          name: 'Comedy Lounge Patron Donation ($25)',
          price: 25.0,
          capacity: 20,
          sold: 3,
          description: 'Support Scottsdale’s free weekly comedy stage, live F.E. TV production, and open-mic prize pool.'
        }
      ],
      sponsorshipPackages: [
        {
          id: `${id}-presenting`,
          tier: 'Friday Comedy Presenting Sponsor',
          price: 450.0,
          logoPlacement: 'All 9 Shop TVs + Stage Intro + F.E. TV Broadcast',
          complimentaryTickets: 4,
          capacity: 1,
          sold: 0
        }
      ],
      agenda: [
        { time: '07:30 PM', title: 'Doors Open, Open-Mic Sign-Up List & Free Pizza/Drinks', description: 'Put your name on the open-mic list, grab complimentary pizza & drinks, network, and get this week’s Special Secret Word', speaker: 'Boris Shakarov & Crew' },
        { time: '08:00 PM', title: 'Live Comedy Show & Weekly Secret-Word Competition', description: 'Host kickoff by Nick Stamos + Arizona stand-up comics competing with the weekly special word', speaker: 'Nick Stamos (@nickstamoscomedy)' },
        { time: '09:30 PM', title: 'Contest Winners & Prize Payouts ($50 1st + 2nd & 3rd)', description: 'Audience & host vote crowns 1st Place ($50 cash), 2nd Place & 3rd Place prize winners + F.E. TV wrap-up', speaker: 'Full Lineup' }
      ],
      lineup: {
        hosts: ['Nick Stamos (@nickstamoscomedy)', 'Boris Shakarov'],
        headliners: [meta.name],
        openersAndPerformers: ['Crew of Creative Comedians (CCC)', 'Scottsdale & Phoenix Comics']
      },
      accessVisibility: 'public'
    };
  });

  // Official Video Library: F.E. TV Live Streams + Reality Showcase + Shop Film + Boris Shorts
  const videos = [
    {
      type: 'video',
      id: 'fe-vid-live-1',
      title: 'The Fabulous Comedy Show LIVE — Full 2-Hour Friday Broadcast (F.E. TV)',
      description: 'Full 2+ hour live stand-up comedy broadcast, crowd work, and Scottsdale barbershop energy streamed directly from Grayhawk Plaza on F.E. TV (@thefabulousstudio).',
      url: 'https://www.youtube.com/watch?v=5koJ3ybPjHU',
      streamUrl: 'https://www.youtube-nocookie.com/embed/5koJ3ybPjHU?rel=0',
      poster: './assets/media/comedy-crowd-inside.jpg',
      thumbnail: './assets/media/comedy-crowd-inside.jpg',
      category: 'F.E. TV Live Comedy',
      duration: '2:06:30',
      views: 5400,
      isLive: true,
      author: 'F.E. TV (@thefabulousstudio)',
      date: '2026-12-19',
      access: { visibility: 'public' }
    },
    {
      type: 'video',
      id: 'fe-vid-live-2',
      title: 'The Fabulous Comedy Show LIVE — Friday Stage Highlight (F.E. TV)',
      description: 'Live Friday night stand-up highlight from inside Fabulous Cuts Lounge at Grayhawk Plaza — open mic energy, sharp crowd work, and weekly contest laughs.',
      url: 'https://www.youtube.com/watch?v=rcqKT2JjGs0',
      streamUrl: 'https://www.youtube-nocookie.com/embed/rcqKT2JjGs0?rel=0',
      poster: './assets/media/comedy-friday-flyer.jpg',
      thumbnail: './assets/media/comedy-friday-flyer.jpg',
      category: 'F.E. TV Live Comedy',
      duration: '01:38',
      views: 4120,
      isLive: false,
      author: 'F.E. TV (@thefabulousstudio)',
      date: '2026-12-12',
      access: { visibility: 'public' }
    },
    {
      type: 'video',
      id: 'fe-vid-live-3',
      title: 'Friday Night Stand-Up Crowd Work — F.E. TV Highlight Clip',
      description: 'Unfiltered Arizona stand-up crowd work captured live on stage inside Fabulous Cuts (20701 N. Scottsdale Rd, Suite 103C).',
      url: 'https://www.youtube.com/watch?v=yzTk7mcvZKw',
      streamUrl: 'https://www.youtube-nocookie.com/embed/yzTk7mcvZKw?rel=0',
      poster: './assets/media/comedy-emblem-ccc.jpg',
      thumbnail: './assets/media/comedy-emblem-ccc.jpg',
      category: 'F.E. TV Live Comedy',
      duration: '00:58',
      views: 3650,
      isLive: false,
      author: 'F.E. TV (@thefabulousstudio)',
      date: '2026-12-05',
      access: { visibility: 'public' }
    },
    {
      type: 'video',
      id: 'fe-vid-reality-showcase',
      title: 'The Fabulous Reality Experience — Inside Fabulous Cuts Scottsdale (Prologue Film)',
      description: 'Produced with Kokora Productions and hosted by Boris Shakarov ("Boris the Butcher — your Business Guru"). Precision barbering meets candid entrepreneurship & life stories.',
      url: './assets/media/fabulous-cuts-commercial.mp4',
      streamUrl: './assets/media/fabulous-cuts-commercial.mp4',
      poster: './assets/media/commercial-still-15.jpg',
      thumbnail: './assets/media/commercial-still-15.jpg',
      category: 'The Fabulous Reality Experience',
      duration: '00:33',
      views: 4890,
      isLive: false,
      author: 'Kokora Productions × The Fabulous Experience',
      date: '2026-12-20',
      access: { visibility: 'public' }
    },
    {
      type: 'video',
      id: 'fe-vid-boris-growth',
      title: 'Boris Shakarov: Unlock Business Growth — The Power of Feedback',
      description: 'Behind-the-chair business wisdom straight from Boris Shakarov (@borisshakarov9762).',
      url: 'https://www.youtube.com/watch?v=cGncSacMTHM',
      streamUrl: 'https://www.youtube.com/embed/cGncSacMTHM',
      poster: './assets/media/boris-shakarov-portrait.jpg',
      thumbnail: './assets/media/boris-shakarov-portrait.jpg',
      category: 'The Fabulous Reality Experience',
      duration: '01:00',
      views: 2890,
      isLive: false,
      author: 'Boris Shakarov',
      date: '2026-11-28',
      access: { visibility: 'public' }
    },
    {
      type: 'video',
      id: 'fe-vid-community-stories',
      title: 'Fabulous Cuts: Community, Barbers & Scottsdale Stories',
      description: 'Real moments from our North Scottsdale studio and Friday night crowd (@fabulousexperience-scottsdale).',
      url: 'https://www.youtube.com/watch?v=EFE0rIu1NrU',
      streamUrl: 'https://www.youtube.com/embed/EFE0rIu1NrU',
      poster: './assets/media/fabulous-experience-nightlife.jpg',
      thumbnail: './assets/media/fabulous-experience-nightlife.jpg',
      category: 'Behind the Scenes',
      duration: '00:58',
      views: 2410,
      isLive: false,
      author: 'fabulous experience',
      date: '2026-11-18',
      access: { visibility: 'public' }
    }
  ];
  videos.forEach((v) => { items[v.id] = v; });

  // Merch & Sponsor Store Items
  const products = [
    {
      type: 'product',
      id: 'fe-prod-sponsor-friday',
      title: 'Friday Comedy Presenting Sponsor (1 Show)',
      description: 'Own the room and the F.E. TV live stream: host shoutout, all 9 HD shop screens, and 4 VIP Lounge seats.',
      longFormText: [
        'Sponsor an upcoming Friday Night Comedy Showcase inside Grayhawk Plaza (20701 N. Scottsdale Rd, Suite 103C) with live stage intro shoutouts by host Nick Stamos, full logo & QR overlay across all 9 HD shop screens all night, recognition on the F.E. TV YouTube broadcast, and 4 front-row VIP Lounge seats for your guests.'
      ],
      category: 'Sponsorships',
      pricing: { basePrice: 45000, currency: 'USD', paymentType: 'full_upfront' },
      tags: ['Sponsorship', 'Comedy', 'Scottsdale'],
      access: { visibility: 'public' },
      isPhysicalProduct: false,
      sku: 'FE-SPON-001',
      inventory: { stockQuantity: 8, lowStockThreshold: 2, allowBackorders: true, trackInventory: true },
      preview: { featuredImage: { src: './assets/media/comedy-crowd-inside.jpg' } },
      image: './assets/media/comedy-crowd-inside.jpg'
    },
    {
      type: 'product',
      id: 'fe-prod-sponsor-monthly',
      title: '9-TV Network + Monthly Comedy Partner',
      description: '30-second HD spot rotating 7 days/week across all 9 Fabulous Cuts TVs PLUS weekly Friday Comedy screen takeover.',
      longFormText: [
        'Includes a 30-second HD commercial rotating daily across all 9 Fabulous Cuts North Scottsdale TVs 7 days a week, dedicated Friday Comedy Lounge sponsor rotation (6–10 PM), on-screen QR lead-capture with monthly creative swaps, plus 2 VIP tickets every Friday night.'
      ],
      category: 'Sponsorships',
      pricing: { basePrice: 59900, currency: 'USD', paymentType: 'full_upfront' },
      tags: ['9-TV Ads', 'Sponsorship', 'Monthly'],
      access: { visibility: 'public' },
      isPhysicalProduct: false,
      sku: 'FE-SPON-002',
      inventory: { stockQuantity: 6, lowStockThreshold: 2, allowBackorders: true, trackInventory: true },
      preview: { featuredImage: { src: './assets/media/cut-razor-design-tvs.jpg' } },
      image: './assets/media/cut-razor-design-tvs.jpg'
    },
    {
      type: 'product',
      id: 'fe-prod-sponsor-reality',
      title: 'Reality Series & Full Network Brand Partner',
      description: 'Featured sponsor integration on The Fabulous Reality Experience + priority 9-TV shop rotation + 4 monthly VIP passes.',
      longFormText: [
        'Full executive network brand partnership featuring on-camera or end-slate integration inside The Fabulous Reality Experience episodes, priority 30-second rotation across all 9 shop TVs, physical waiting-lounge display & QR cards in Grayhawk Plaza, plus 4 VIP Comedy Passes/month and a guest chair interview opportunity.'
      ],
      category: 'Sponsorships',
      pricing: { basePrice: 99900, currency: 'USD', paymentType: 'full_upfront' },
      tags: ['Reality TV', 'Sponsorship', 'Executive'],
      access: { visibility: 'public' },
      isPhysicalProduct: false,
      sku: 'FE-SPON-003',
      inventory: { stockQuantity: 4, lowStockThreshold: 1, allowBackorders: true, trackInventory: true },
      preview: { featuredImage: { src: './assets/media/commercial-still-15.jpg' } },
      image: './assets/media/commercial-still-15.jpg'
    },
    {
      type: 'product',
      id: 'fe-prod-merch-tee',
      title: 'The Fabulous Experience Heavyweight Stage Tee',
      description: 'Obsidian heavyweight cotton tee representing Scottsdale’s signature barbershop comedy & media lounge.',
      longFormText: [
        'Premium heavyweight obsidian cotton tee with bold stage-ready print. Available in sizes M through XXL for Friday night lounge pickup at Grayhawk Plaza or direct domestic shipping.'
      ],
      category: 'Merch',
      pricing: { basePrice: 3400, currency: 'USD', paymentType: 'full_upfront' },
      tags: ['Merch', 'Apparel'],
      access: { visibility: 'public' },
      isPhysicalProduct: true,
      sku: 'FE-TEE-001',
      inventory: { stockQuantity: 30, lowStockThreshold: 5, allowBackorders: false, trackInventory: true },
      variations: [{ optionName: 'Size', values: ['M', 'L', 'XL', 'XXL'] }],
      preview: { featuredImage: { src: './assets/media/brand-card-cultured.jpg' } },
      image: './assets/media/brand-card-cultured.jpg'
    }
  ];
  products.forEach((p) => { items[p.id] = p; });

  // Photo Gallery
  const gallery = [
    { type: 'gallery', id: 'fe-gal-1', title: 'Packed House — Friday Comedy Lounge', caption: 'Standing-room laughs inside Grayhawk Plaza every Friday 6–10 PM.', src: './assets/media/comedy-crowd-inside.jpg', url: './assets/media/comedy-crowd-inside.jpg', author: 'F.E. TV', date: '2026-12-18', category: 'Comedy Nights', access: { visibility: 'public' } },
    { type: 'gallery', id: 'fe-gal-2', title: 'Official Friday Night Show Poster', caption: 'Hosted with Nick Stamos & sponsored by Barro’s Pizza.', src: './assets/media/comedy-friday-flyer.jpg', url: './assets/media/comedy-friday-flyer.jpg', author: '@fabulouscomedyexperience', date: '2026-12-15', category: 'Comedy Nights', access: { visibility: 'public' } },
    { type: 'gallery', id: 'fe-gal-3', title: 'Boris Shakarov — Host & Producer', caption: '"Boris the Butcher — your Business Guru" filming Season 1 of The Fabulous Reality Experience.', src: './assets/media/boris-shakarov-portrait.jpg', url: './assets/media/boris-shakarov-portrait.jpg', author: 'Kokora Productions', date: '2026-12-12', category: 'Reality Series', access: { visibility: 'public' } },
    { type: 'gallery', id: 'fe-gal-4', title: 'After-Hours Networking & Scottsdale Energy', caption: 'Entrepreneurs, comics, and creators connecting in North Scottsdale.', src: './assets/media/fabulous-experience-nightlife.jpg', url: './assets/media/fabulous-experience-nightlife.jpg', author: 'The Fabulous Experience', date: '2026-12-10', category: 'Community', access: { visibility: 'public' } },
    { type: 'gallery', id: 'fe-gal-5', title: 'CCC × Nick Stamos × Fabulous Comedy Emblem', caption: 'Crew of Creative Comedians & Scottsdale underground stand-up.', src: './assets/media/comedy-emblem-ccc.jpg', url: './assets/media/comedy-emblem-ccc.jpg', author: '@fabulouscomedyexperience', date: '2026-12-08', category: 'Comedy Nights', access: { visibility: 'public' } },
    { type: 'gallery', id: 'fe-gal-6', title: 'Grayhawk Plaza — Home of Fabulous Cuts & F.E. TV', caption: '20701 N. Scottsdale Rd, Suite 103C, Scottsdale, AZ 85255.', src: './assets/media/grayhawk-plaza-aerial.jpg', url: './assets/media/grayhawk-plaza-aerial.jpg', author: 'Fabulous Cuts', date: '2026-12-05', category: 'Venue', access: { visibility: 'public' } }
  ];
  gallery.forEach((g) => { items[g.id] = g; });

  return items;
}

export function seedFabulousExperience(configManager) {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
  const SEED_VERSION = 'fabulous-experience-v5-product-details';
  const params = new URLSearchParams(window.location.search || '');
  if (params.get('fresh') === '1') return;

  const PRIMARY_ADMIN = 'contact@thefabulousexperience.com';
  const FE_FEATURES = {
    education: false,
    academy: false,
    courses: false,
    podcast: false,
    webRadioPlayer: false,
    docs: false,
    events: true,
    videoPortal: true,
    photoGallery: true,
    liveStreaming: true,
    shop: true,
    googleReviews: true,
    chatWidget: true
  };
  const NAV_ITEMS = [
    { label: 'Home', url: '/home', target: '_self', requiredRole: 'public' },
    { label: 'Comedy Shows', url: '/events', target: '_self', requiredRole: 'public' },
    { label: 'F.E. TV & Reality', url: '/videos', target: '_self', requiredRole: 'public' },
    { label: 'Photo Lounge', url: '/gallery', target: '_self', requiredRole: 'public' },
    { label: 'Sponsors & Merch', url: '/shop', target: '_self', requiredRole: 'public' },
    { label: 'Open Mic & Book', url: '/contact', target: '_self', requiredRole: 'public' }
  ];
  if (configManager && configManager.current) {
    configManager.current.isInstalled = true;
    configManager.current.siteLogo = null;
    configManager.current.navigation = NAV_ITEMS;
    configManager.current.features = { ...(configManager.current.features || {}), ...FE_FEATURES };
    const currentAdmins = Array.isArray(configManager.current.adminEmails)
      ? configManager.current.adminEmails.filter((e) => e && !e.toLowerCase().endsWith('@earlalex.com'))
      : [];
    if (!currentAdmins.some((e) => e.toLowerCase() === PRIMARY_ADMIN)) {
      currentAdmins.unshift(PRIMARY_ADMIN);
    }
    configManager.current.adminEmails = currentAdmins;
    configManager.current.email = {
      ...(configManager.current.email || {}),
      defaultFromEmail: PRIMARY_ADMIN,
      inboundForwardingTarget: PRIMARY_ADMIN
    };
    configManager.current.google = {
      ...(configManager.current.google || {}),
      ownerEmail: configManager.current.google?.ownerEmail || PRIMARY_ADMIN
    };
    try {
      const existing = JSON.parse(localStorage.getItem('foundation_config') || '{}');
      const existingAdmins = Array.isArray(existing.adminEmails)
        ? existing.adminEmails.filter((e) => e && !e.toLowerCase().endsWith('@earlalex.com'))
        : [];
      if (!existingAdmins.some((e) => e.toLowerCase() === PRIMARY_ADMIN)) {
        existingAdmins.unshift(PRIMARY_ADMIN);
      }
      localStorage.setItem('foundation_config', JSON.stringify({
        ...configManager.current,
        ...existing,
        siteLogo: null,
        navigation: NAV_ITEMS,
        features: { ...(existing.features || {}), ...FE_FEATURES },
        isInstalled: true,
        adminEmails: existingAdmins,
        email: { ...(existing.email || {}), defaultFromEmail: PRIMARY_ADMIN, inboundForwardingTarget: PRIMARY_ADMIN },
        google: { ...(existing.google || {}), ownerEmail: existing.google?.ownerEmail || PRIMARY_ADMIN }
      }));
    } catch (_) {}
  }

  if (localStorage.getItem('fabulous_experience_seed_version') !== SEED_VERSION) {
    const seededItems = buildFabulousExperienceContentSeed();
    localStorage.setItem('foundation_local_content', JSON.stringify(seededItems));
    localStorage.setItem('foundation_content_seeded', 'true');
    localStorage.setItem('foundation_content_seed_version', '2026-12-fe-v2-clean');
    localStorage.setItem('fabulous_experience_seed_version', SEED_VERSION);
  }
}
