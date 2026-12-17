export interface VideoWork {
  id: string;
  title: string;
  brand: string;
  category: "YouTube Docs" | "Brand Integrations" | "Vertical Reels";
  views: string;
  duration: string;
  watchTime: string;
  year: string;
  aspect: "16:9" | "9:16";
  thumbnail: string;
  videoSrc: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
}

export interface SponsorshipTier {
  id: string;
  index: string;
  name: string;
  rate: number;
  rateLabel: string;
  format: string;
  reach: string;
  turnaround: string;
  image: string;
  summary: string;
  deliverables: string[];
}

export const CHANNEL_STATS = [
  { label: "YouTube Subscribers", value: "482K+" },
  { label: "Annual Long-Form Views", value: "18.4M" },
  { label: "Avg. Episode Watch Time", value: "9m 42s" },
  { label: "Tier-1 Audience (US/UK/AU)", value: "78%" },
];

export const AUDIENCE_GEO = [
  { region: "United States", pct: 46 },
  { region: "United Kingdom", pct: 18 },
  { region: "Australia", pct: 14 },
  { region: "Canada & EU", pct: 16 },
  { region: "Rest of World", pct: 6 },
];

export const BRAND_PARTNERS = [
  "SONY ALPHA",
  "NOTION",
  "LINEAR",
  "RØDE AUDIO",
  "AESOP",
  "FRAMER",
  "ANALOG STUDIO",
  "POLARPRO",
  "ARC BROWSER",
];

export const VIDEO_EXHIBITION: VideoWork[] = [
  {
    id: "desk-architecture-2027",
    title: "Inside My Minimalist 2027 Film Studio & Workflow",
    brand: "Sponsored by Linear & RØDE",
    category: "YouTube Docs",
    views: "1.42M views",
    duration: "14:22",
    watchTime: "64% retention",
    year: "2026",
    aspect: "16:9",
    thumbnail: "/images/yt-film-desk.jpg",
    videoSrc: "/hero-bg.mp4",
    summary:
      "A 14-minute architectural breakdown of camera rigging, tungsten lighting, and daily creative software—featuring a 90-second narrative mid-roll integration that drove 14,800 tracked link clicks.",
    deliverables: [
      "90-second story-integrated mid-roll segment",
      "Pinned description link + tracked UTM landing page",
      "Two 9:16 vertical cutdowns for YouTube Shorts & IG Reels",
    ],
    featured: true,
  },
  {
    id: "tokyo-35mm-film",
    title: "72 Hours Shooting Street Architecture in Tokyo",
    brand: "Sony Alpha Documentary",
    category: "Brand Integrations",
    views: "890K views",
    duration: "18:05",
    watchTime: "68% retention",
    year: "2026",
    aspect: "16:9",
    thumbnail: "/images/yt-film-tokyo.jpg",
    videoSrc: "/hero-bg.mp4",
    summary:
      "Dedicated on-location documentary testing compact full-frame cinema glass across golden-hour Tokyo—blending real field audio, colour grading breakdowns, and unscripted impressions.",
    deliverables: [
      "Full 18-minute dedicated YouTube documentary",
      "30-day global paid social whitelisting",
      "12 high-resolution editorial stills for brand campaign",
    ],
  },
  {
    id: "studio-lighting-essay",
    title: "Why Your Videos Look Flat (And One Light Fix)",
    brand: "Aputure Integration",
    category: "YouTube Docs",
    views: "1.18M views",
    duration: "11:48",
    watchTime: "61% retention",
    year: "2026",
    aspect: "16:9",
    thumbnail: "/images/yt-hero-studio.jpg",
    videoSrc: "/hero-bg.mp4",
    summary:
      "Deep-dive cinematography essay comparing flat softboxes against motivated tungsten key light, filmed live on the Melbourne walnut studio desk.",
    deliverables: [
      "75-second demonstrated product integration",
      "Custom chapter marker & pinned creator comment",
      "Raw 4K lighting comparison clips for brand PDP",
    ],
  },
  {
    id: "solis-scent-reel",
    title: "Morning Desk Rituals — Tactile Fragrance Study",
    brand: "Solis Botanicals",
    category: "Vertical Reels",
    views: "640K views",
    duration: "0:34",
    watchTime: "82% completion",
    year: "2026",
    aspect: "9:16",
    thumbnail: "/images/work-fragrance.jpg",
    videoSrc: "/hero-bg.mp4",
    summary:
      "High-retention 9:16 vertical short combining tactile sound design and natural morning light for Instagram Reels, TikTok, and Meta paid acquisition.",
    deliverables: [
      "3 vertical 4K reel variations with alternate 3s hooks",
      "90-day Meta & TikTok paid ad usage rights",
      "Clean uncaptioned + burned-in subtitle masters",
    ],
  },
  {
    id: "atelier-nu-routine",
    title: "Minimalist Travel Skincare Kit for Long-Haul Shoots",
    brand: "Atelier Nu",
    category: "Vertical Reels",
    views: "510K views",
    duration: "0:41",
    watchTime: "79% completion",
    year: "2026",
    aspect: "9:16",
    thumbnail: "/images/work-skincare.jpg",
    videoSrc: "/hero-bg.mp4",
    summary:
      "Creator-led packing & routine short built for conversion—pairing honest product textures with calm editorial voiceover.",
    deliverables: [
      "1 IG Reel + 1 TikTok native cross-post",
      "30-day Spark Ads / Partnership Ads code",
      "5 editorial product stills for email & PDP",
    ],
  },
];

export const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    id: "dedicated-film",
    index: "01",
    name: "Dedicated YouTube Film",
    rate: 8500,
    rateLabel: "$8,500",
    format: "8–15 min Hero Video + 2 Shorts",
    reach: "350K – 1.2M expected views",
    turnaround: "14 working days",
    image: "/images/yt-film-tokyo.jpg",
    summary:
      "A full documentary-style episode centred around your product or story—scripted, shot in 4K cinema log, and published permanently to 482K+ subscribers.",
    deliverables: [
      "Full 8–15 minute YouTube episode with custom narrative arc",
      "Two 9:16 vertical cutdowns for YouTube Shorts & Instagram Reels",
      "Tracked UTM links, pinned comment & 30-day category exclusivity",
    ],
  },
  {
    id: "midroll-integration",
    index: "02",
    name: "YouTube Mid-Roll Integration",
    rate: 4200,
    rateLabel: "$4,200",
    format: "60–90s Native Story Segment",
    reach: "250K – 700K expected views",
    turnaround: "7 working days",
    image: "/images/yt-hero-studio.jpg",
    summary:
      "High-trust 60 to 90 second demonstration woven seamlessly into an upcoming flagship video so viewers stay engaged through the call to action.",
    deliverables: [
      "60–90s custom-filmed product integration with live B-roll",
      "Top-of-description link placement + QR / vanity URL graphic",
      "Script review & one round of client feedback before publish",
    ],
  },
  {
    id: "vertical-campaign",
    index: "03",
    name: "Multi-Platform Vertical Campaign",
    rate: 2400,
    rateLabel: "$2,400",
    format: "2 Reels + 2 TikToks + Paid Hooks",
    reach: "180K – 500K organic + paid ready",
    turnaround: "5 working days",
    image: "/images/work-fragrance.jpg",
    summary:
      "Short-form 9:16 editorial reels engineered for both organic discovery on my channels and high-ROAS paid social scaling via Partnership / Spark Ads.",
    deliverables: [
      "Two 9:16 4K flagship reels posted to Instagram & TikTok",
      "Two alternate 3-second opening hooks for paid ad testing",
      "Clean + captioned masters delivered in a shared Drive folder",
    ],
  },
  {
    id: "studio-licensing",
    index: "04",
    name: "Creative Direction & Ad Licensing",
    rate: 3800,
    rateLabel: "$3,800",
    format: "4 Paid-Ad Masters + Stills Pack",
    reach: "Brand-owned paid acquisition",
    turnaround: "7 working days",
    image: "/images/yt-film-desk.jpg",
    summary:
      "Dedicated studio production of creator-led video ads and editorial stills built specifically for your brand's Meta, YouTube Ads, and landing pages.",
    deliverables: [
      "Four 9:16 & 16:9 4K ad masters with hook variations",
      "90-day global paid media usage rights included",
      "10 colour-graded editorial stills for site & email campaigns",
    ],
  },
];

export const STUDIO_GEAR = [
  { label: "A-Cam", value: "Sony FX3 Cinema Line + 35mm f/1.4 GM" },
  { label: "B-Cam", value: "Sony A7S III + 24–70mm f/2.8 GM II" },
  { label: "Audio", value: "Shure SM7B + RØDE NTG5 + Wireless PRO" },
  { label: "Lighting", value: "Aputure 300d II + Warm Tungsten Practicals" },
  { label: "Post", value: "DaVinci Resolve Studio · Custom 35mm Film Emulation" },
];
