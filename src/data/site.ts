export interface WorkItem {
  id: string;
  title: string;
  category: "Fragrance" | "Skincare" | "Ritual" | "Studio";
  format: string;
  runtime: string;
  deliverables: string;
  summary: string;
  image: string;
  aspect: "portrait" | "wide";
}

export const WORK_ITEMS: WorkItem[] = [
  {
    id: "solis-amber",
    title: "Solis Botanicals — Amber Eau",
    category: "Fragrance",
    format: "9:16 4K Daylight",
    runtime: "0:26",
    deliverables: "1 clean master + 2 opening hooks + 3 still frames",
    summary:
      "Unrushed morning light across travertine stone, built around tactile cap-removal ASMR and a three-second scent-note hook for paid social.",
    image: "/images/work-fragrance.jpg",
    aspect: "portrait",
  },
  {
    id: "velour-serum",
    title: "Atelier Nu — Barrier Serum",
    category: "Skincare",
    format: "9:16 4K Macro",
    runtime: "0:31",
    deliverables: "1 voiceover master + 1 silent cut + texture b-roll",
    summary:
      "Close-up dropper pour and plaster-surface texture study paired with calm spoken copy tailored for Meta and TikTok prospecting.",
    image: "/images/work-skincare.jpg",
    aspect: "portrait",
  },
  {
    id: "kyoto-matcha",
    title: "Hana Pantry — Ceremonial Matcha",
    category: "Ritual",
    format: "9:16 4K Direct Sound",
    runtime: "0:28",
    deliverables: "1 native-audio ritual cut + 3 carousel stills",
    summary:
      "Overhead whisking and natural kitchen ambience filmed in Melbourne morning sun—zero artificial studio lighting, built for organic retention.",
    image: "/images/work-ritual.jpg",
    aspect: "portrait",
  },
  {
    id: "studio-process",
    title: "Natural-Light Production Desk",
    category: "Studio",
    format: "16:9 & 9:16 Masters",
    runtime: "0:34",
    deliverables: "Shot list, hook script, clean + captioned exports",
    summary:
      "Every commission is filmed in real architectural daylight using lapel audio and colour-matched natural framing so ads blend natively into feeds.",
    image: "/images/work-studio.jpg",
    aspect: "wide",
  },
];

export const PACKAGES = [
  {
    name: "Single Concept",
    price: "$320",
    subtitle: "One 20–35s vertical 4K reel",
    details: [
      "Concept brief, shot list & 3-second hook lines",
      "Clean 4K master + burned-in captioned cut",
      "Organic brand posting included; one edit revision",
    ],
  },
  {
    name: "Ad Testing Trio",
    price: "$860",
    subtitle: "Three concepts + two alternate opening hooks",
    details: [
      "Five total paid-social variations ready for Meta & TikTok",
      "Three 4:5 editorial still frames for carousel or PDP use",
      "Five-business-day turnaround from parcel arrival",
    ],
  },
  {
    name: "Monthly Five-Pack",
    price: "$1,540",
    subtitle: "Five monthly reels + 90-day paid ad usage",
    details: [
      "Four extra opening hooks for creative testing",
      "90-day paid social licensing across Meta, TikTok & Shorts",
      "Reserved monthly Melbourne studio filming window",
    ],
  },
];

export const ADDONS = [
  { label: "30-day paid social usage rights", price: "$110 / concept" },
  { label: "90-day paid social usage rights", price: "$240 / concept" },
  { label: "Raw unedited 4K camera clips", price: "$120 / concept" },
  { label: "Additional 3-second opening hook", price: "$65 / hook" },
];

export const PROCESS_STEPS = [
  {
    step: "I",
    title: "Brief & Shot List",
    body: "Share your product link, core angle and launch date. Within 24 hours you receive a concise one-page shot list and opening hook options before filming begins.",
  },
  {
    step: "II",
    title: "Daylight Production",
    body: "Once your parcel lands in Melbourne, filming takes place in morning window light with wireless lapel sound and calibrated natural colour.",
  },
  {
    step: "III",
    title: "Organised Delivery",
    body: "Within five working days you receive clean and captioned 9:16 4K masters in a structured shared folder ready for immediate ad upload.",
  },
];
