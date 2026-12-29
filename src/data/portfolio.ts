export const WHATSAPP_URL = "https://wa.me/917738468168";
export const WHATSAPP_DISPLAY = "+91 77384 68168";

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "My Sites", href: "#sites" },
  { label: "Packages", href: "#packages" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const rotatingTitles = [
  "AI Automation Builder",
  "Web & App Developer",
  "2D Animator & Motion Graphics Designer",
  "Content Systems Creator",
  "Videographer & Live Streamer",
] as const;

export const services = [
  {
    title: "AI Automations",
    items: [
      "Workflows",
      "AI agents",
      "Client-onboarding systems",
      "OCR / translation pipelines",
      "Content pipelines",
    ],
  },
  {
    title: "Websites & Apps",
    items: [
      "Web apps with login",
      "Dashboards",
      "Databases (Supabase)",
      "Multilingual / RTL support",
    ],
  },
  {
    title: "Content & Social Media Systems",
    items: ["Reels systems", "Posting & strategy", "Animated-character videos", "Hinglish content"],
  },
  {
    title: "Video, 2D Animation & Motion Graphics",
    items: [
      "2D character animation — face-match characters, expressions, lip sync",
      "Motion graphics — logo reveals, animated explainers, kinetic typography",
      "Animated Reels",
      "Filming and editing, short + long form",
      "OBS live streaming",
    ],
  },
] as const;

export const recentWork = [
  "Completed all 110 Reels and handled live streaming for a foundation.",
  "Building a commissioned multilingual digital-library app with AI OCR and translation.",
  "Reels, promo and animated-character content for an institute and an AI workshop.",
  "Building Know Your Pill, a medical-education platform.",
] as const;

export const clients = [
  "Bibi Fizza Foundation",
  "ALMONJI",
  "DIT (Digitalist Institute)",
  "SYSFOTECH",
  "ASA Socials",
] as const;

export const workCategories = [
  "All",
  "Content & Video",
  "Websites & Apps",
  "Animation",
  "AI Automation",
] as const;

export type WorkCategory = Exclude<(typeof workCategories)[number], "All">;

export type CaseStudy = {
  client: string;
  title: string;
  category: WorkCategory;
  description: string;
  status: string;
  /** Detail view: the need, what was built, and the honest result. */
  need: string;
  built: string;
  result: string;
  own?: string;
  href?: string;
  logo?: string;
  people?: { name: string; role: string }[];
  links?: { label: string; href: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    client: "Bibi Fizza Foundation",
    title: "Reels + Live Streaming",
    category: "Content & Video",
    description:
      "Completed all 110 of 110 planned Reels, with on-site filming, Instagram posting and analytics, and OBS live streaming.",
    status: "Completed — 110/110 Reels",
    need: "Reels and live streaming for the foundation's campaign, with 110 Reels planned.",
    built:
      "On-site filming, Reels creation, Instagram posting and analytics, and OBS live streaming.",
    result:
      "110 of the 110 planned Reels have been created. The campaign is complete.",
    logo: "/clients/bibi-fizza-logo.jpg",
    people: [
      { name: "Maulana Haider Raza Rizvi", role: "Speaker" },
      { name: "Maulana Amber Abedi", role: "Speaker" },
      { name: "Janab Shakeel Kazmi", role: "Nizamat" },
      { name: "J. Ashfaq Merchant", role: "Hadees-e-Kisa" },
      { name: "Anjuman-e-Imamia", role: "Matamdari" },
      { name: "Anjuman-E-Shamshir-E-Haidery", role: "Co-organizer" },
    ],
    links: [
      { label: "Instagram", href: "https://www.instagram.com/bibifizza.sa.foundation/" },
      { label: "YouTube", href: "https://youtube.com/@bibifizza.sa.foundation" },
    ],
  },
  {
    client: "ALMONJI",
    title: "Multilingual Digital Library App",
    category: "Websites & Apps",
    description:
      "Commissioned Islamic digital library in Arabic, Persian, Urdu and English: 58 books, a reader with original page images, Google sign-in, an AI OCR + translation pipeline, admin upload and member accounts.",
    status: "Live, Phase 2 in progress",
    need: "A commissioned Islamic digital library that can be read in Arabic, Persian, Urdu and English.",
    built:
      "A reader with original page images, Google sign-in, an AI OCR + translation pipeline, admin upload and member accounts.",
    result: "58 books are live at almonji.net. Phase 2 is in progress.",
    href: "https://almonji.net",
  },
  {
    client: "DIT / SYSFOTECH",
    title: "AI Workshop Content",
    category: "Content & Video",
    description:
      "Reels and promo content for Digitalist Institute and a free AI workshop, including an animated-character Hinglish Reel format.",
    status: "In progress",
    need: "Reels and promo content for Digitalist Institute and a free AI workshop.",
    built: "Reels, promo content and an animated-character Hinglish Reel format.",
    result: "The work is in progress.",
  },
  {
    client: "Character production",
    title: "2D Character Animation System",
    category: "Animation",
    description:
      "An 18-page character production library covering expressions, poses, styles, and cinematic + social formats. Ali Hemani face-match 2D character approved by the client, animated Hinglish Reels for DIT, and a story-driven animated Reel for Dining Decor.",
    status: "In use for client content",
    need: "A repeatable way to produce 2D character content for clients.",
    built:
      "An 18-page character production library covering expressions, poses, styles, and cinematic + social formats.",
    result:
      "The Ali Hemani face-match 2D character was approved by the client. The system is in use for animated Hinglish Reels for DIT and a story-driven animated Reel for Dining Decor.",
  },
  {
    client: "ASA Socials",
    title: "Long-Form Video Editing",
    category: "Content & Video",
    description:
      "Cleanup edit of two long talking-head recordings, about 42 and 47 minutes, using a Riverside workflow.",
    status: "Working edits done",
    need: "Two long talking-head recordings, about 42 and 47 minutes, needed a cleanup edit.",
    built: "Cleanup edits of both recordings using a Riverside workflow.",
    result: "The working edits are done.",
  },
  {
    client: "Know Your Pill (KYP)",
    title: "Medical Education Platform",
    category: "Websites & Apps",
    own: "Own product",
    description:
      "A neuroscience-inspired platform simplifying psychiatric medications and brain mechanisms. Structured content across Cardiology, Pediatrics, Psychiatry, Pharmacology and Anatomy — lessons, 15-part notes, cases, question banks and diagrams.",
    status: "In development",
    need: "A neuroscience-inspired platform to simplify psychiatric medications and brain mechanisms.",
    built:
      "Structured content across Cardiology, Pediatrics, Psychiatry, Pharmacology and Anatomy — lessons, 15-part notes, cases, question banks and diagrams.",
    result: "In development. There is no public link yet — coming soon.",
  },
  {
    client: "AI Team Workflow",
    title: "Automation Control Room",
    category: "AI Automation",
    own: "Own system",
    description:
      "A dashboard coordinating AI agents — planning, building, reviewing — across project lanes, with human approval.",
    status: "Built, in daily use",
    need: "Coordinating several AI agents across project lanes while a human stays in control.",
    built:
      "A dashboard coordinating AI agents — planning, building, reviewing — across project lanes, with human approval.",
    result: "Built and in daily use.",
  },
];

export const processSteps = [
  { title: "Talk", text: "Tell me what you need on WhatsApp." },
  { title: "Plan", text: "We agree on the scope and the steps." },
  { title: "Build", text: "I build it and share progress as it takes shape." },
  { title: "Launch", text: "It goes live and into your hands." },
] as const;

/**
 * Showreel. Set SHOWREEL_VIDEO_SRC to a video file URL (for example the `url` of an uploaded
 * asset pointer) and the player shows that video instead of the animated montage below.
 */
export const SHOWREEL_VIDEO_SRC: string | null = null;
export const SHOWREEL_SCENE_SECONDS = 8;

export type ShowreelScene = {
  kind: "automation" | "animation" | "reels" | "web";
  title: string;
  fact: string;
};

export const showreelScenes: ShowreelScene[] = [
  {
    kind: "automation",
    title: "AI Automations",
    fact: "Automation Control Room — built, in daily use",
  },
  { kind: "animation", title: "2D Animation", fact: "18-page character production library" },
  { kind: "reels", title: "Reels & Content", fact: "110 of 110 planned Reels created" },
  { kind: "web", title: "Websites & Apps", fact: "ALMONJI — 58 books, live" },
];

/** Proof cards: facts from real work only. */
export const proofFacts = [
  { value: "110 / 110", label: "Reels delivered", source: "Bibi Fizza Foundation" },
  {
    value: "58",
    label: "Books in a live multilingual library",
    source: "ALMONJI",
    href: "https://almonji.net",
    linkLabel: "almonji.net",
  },
  {
    value: "18",
    label: "Pages in the 2D animation character system",
    source: "Character production",
  },
] as const;

/** Real client quotes go here when they exist. Never add invented quotes, names or ratings. */
export type Testimonial = { quote: string; name: string; role?: string };
export const testimonials: Testimonial[] = [];

export const packages = [
  {
    name: "AI Automation",
    included: [
      "Workflows",
      "AI agents",
      "Client-onboarding systems",
      "OCR / translation pipelines",
      "Content pipelines",
    ],
    timeline:
      "Depends on how many steps and tools are connected. We agree on it before work starts.",
    message: "Hi Zamaan, I'd like a quote for the AI Automation package.",
  },
  {
    name: "Website & App",
    included: [
      "Web apps with login",
      "Dashboards",
      "Databases (Supabase)",
      "Multilingual / RTL support",
    ],
    timeline:
      "Depends on the pages, features and languages needed. We agree on it before work starts.",
    message: "Hi Zamaan, I'd like a quote for the Website & App package.",
  },
  {
    name: "Content & Animation",
    included: [
      "Reels systems",
      "Posting & strategy",
      "Animated-character videos",
      "Animated Reels",
      "Filming and editing, short + long form",
    ],
    timeline:
      "Depends on the number of videos and the animation involved. We agree on it before work starts.",
    message: "Hi Zamaan, I'd like a quote for the Content & Animation package.",
  },
] as const;

export const PACKAGE_PRICE = "Custom quote on WhatsApp";

/** WhatsApp link that opens the chat with a message already typed. */
export function whatsappUrlWithMessage(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export const faqs = [
  {
    question: "How does pricing and quoting work?",
    answer:
      "Every project is quoted individually. Tell me what you need on WhatsApp and I'll send a custom quote based on the scope. There is no fixed price list.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on the scope. We agree on the timeline together during planning, before any work starts.",
  },
  {
    question: "How do revisions work?",
    answer:
      "Revisions are part of the work. How many rounds are included is agreed with the scope, so you know what to expect before we start.",
  },
  {
    question: "How does payment work? Is there an advance?",
    answer:
      "Payment terms, including any advance, are agreed along with the quote before work begins. Message me on WhatsApp for the exact terms for your project.",
  },
  {
    question: "Which languages do you work in?",
    answer:
      "English, Hindi, Farsi and Arabic. Websites and apps can be built with multilingual and right-to-left support.",
  },
  {
    question: "How do I start?",
    answer:
      "Message me on WhatsApp and tell me what you have in mind. We talk, plan the scope, and then I build.",
  },
] as const;
