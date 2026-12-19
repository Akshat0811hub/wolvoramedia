export type WorkFilterCategory =
  | "all"
  | "creator-campaigns"
  | "content"
  | "websites"
  | "business-systems";

export interface CaseStudy {
  slug: string;
  title: string;
  label: string;
  discipline: string;
  filterCategory: Exclude<WorkFilterCategory, "all">;
  accentColor: string;
  accentInk: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  heroCaption: string;
  brief: string;
  consequentialDecision: {
    title: string;
    body: string;
  };
  finishedWork: {
    title: string;
    body: string;
    evidence: {
      label: string;
      image: string;
      alt: string;
      caption: string;
    }[];
  };
  linkedServices: string[];
  relatedProjectSlug: string;
  interactiveType: "peel-crop" | "split-mobile" | "enquiry-state";
}

export const WORK_FILTERS: { id: WorkFilterCategory; label: string }[] = [
  { id: "all", label: "All studies" },
  { id: "creator-campaigns", label: "Creator campaigns" },
  { id: "content", label: "Content" },
  { id: "websites", label: "Websites" },
  { id: "business-systems", label: "Business systems" },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "peel-session",
    title: "Peel Session",
    label: "Studio concept",
    discipline: "Creator campaign · Store visit · Inbound handoff",
    filterCategory: "creator-campaigns",
    accentColor: "#FF681D",
    accentInk: "#141311",
    summary:
      "A Saturday pop-up launch for a fictional blood-orange citrus drink — from the creator’s first sunlit pour to the phone enquiry landing inside the owner’s dashboard.",
    heroImage: "/images/peel-session-hero.webp",
    heroAlt:
      "Condensation-covered matte guava aluminum can of citrus drink against sliced blood orange and tangerine-and-ivory striped terrycloth",
    heroCaption:
      "Studio concept — Peel Session launch hero frame shot in bright Saturday daylight.",
    brief:
      "Launch a fictional small-batch citrus soda at a one-day neighbourhood pop-up. The stall needed morning footfall from local feeds — and a calm way to catch every ‘where is the stall?’ phone call while the founder was busy pouring drinks.",
    consequentialDecision: {
      title: "Lead with the pour and the street corner, not a studio packshot.",
      body: "Early moodboards leaned on clean studio packshots. Instead, we anchored the creator brief around two tactile moments: condensation on a chilled matte guava can against striped terrycloth, and the four-second walk from the corner street sign to the counter. Then we paired every post with a tracked inbound voice line so calls during rush hour became clean records instead of missed voicemails.",
    },
    finishedWork: {
      title: "One Saturday pop-up, connected from feed to counter.",
      body: "The campaign combined a barter seeding box, a four-stop store-visit shot list and an inbound voice-to-CRM handoff carrying the same enquiry reference (PS-104) from first post to owner dashboard.",
      evidence: [
        {
          label: "01 · Barter mailer & creator brief",
          image: "/images/svc-barter.webp",
          alt: "Open tangerine mailer box with crinkled ivory tissue paper and chilled beverage can on wooden kitchen counter",
          caption:
            "Every parcel shipped with one handwritten brief card locking the exact pour beat, street pin and usage window.",
        },
        {
          label: "02 · Store-visit approach",
          image: "/images/svc-store-visit.webp",
          alt: "Creator filming the sunlit doorway of an independent neighbourhood beverage shop on a gimbal",
          caption:
            "Four-stop route from sidewalk sign to tasting counter filmed in 45 minutes before the Saturday queue built.",
        },
        {
          label: "03 · Inbound receipt & handoff",
          image: "/images/home-receipt.webp",
          alt: "Orange-stained market pop-up paper receipt on ivory board with blood orange peel",
          caption:
            "Enquiry PS-104 logged by the voice assistant while the stall was pouring, then closed cleanly at the counter.",
        },
      ],
    },
    linkedServices: [
      "store-visit-influencer-marketing",
      "barter-influencer-marketing",
      "ai-voice-caller",
    ],
    relatedProjectSlug: "enquiry-desk",
    interactiveType: "peel-crop",
  },
  {
    slug: "split-time",
    title: "Split Time",
    label: "Studio concept",
    discipline: "Brand identity · Content · Responsive website",
    filterCategory: "websites",
    accentColor: "#2848E8",
    accentInk: "#FFF5E7",
    summary:
      "Carrying a wrinkled ultramarine race bib and citron runner number cleanly from street poster to club social post to a thumb-friendly mobile sign-up page.",
    heroImage: "/images/split-time-hero.webp",
    heroAlt:
      "Wrinkled ultramarine cobalt race bib with citron accent tape beside a dusty running shoe on pale sunlit gravel",
    heroCaption:
      "Studio concept — Split Time identity anchored in physical race-day materials.",
    brief:
      "Design a neighbourhood 10K community race identity and digital sign-up flow for a fictional running club. Most runners discover the race on a café window poster or a clubmate’s Instagram Story — and register on a phone standing on the pavement.",
    consequentialDecision: {
      title: "Preserve the bib’s cobalt-and-citron hierarchy on a 360px screen.",
      body: "Event sign-up pages usually strip away all personality the moment a runner taps ‘Register’, dropping them into a generic grey form. We carried the exact ultramarine field, citron runner numeral and tabular split timings right into the responsive mobile registration screen while keeping the primary button inside one-thumb reach.",
    },
    finishedWork: {
      title: "Poster to pavement to phone in one continuous visual system.",
      body: "Micro creator run-club posts drove runners straight into a fast, zero-clutter registration page paired with automated bib-number confirmation.",
      evidence: [
        {
          label: "01 · Micro creator kit",
          image: "/images/svc-micro.webp",
          alt: "Mechanical stopwatch, folded trail route sheet and worn running shoe outsole on warm ivory paper",
          caption:
            "Three club voices — pacing coach, route organiser and shoe reviewer — each received a distinct talking angle.",
        },
        {
          label: "02 · Print proof to web layout",
          image: "/images/svc-website.webp",
          alt: "Physical geometric layout proof sheet on ultramarine studio desk beside brass loupe and laptop",
          caption:
            "Checking typographic contrast and bib-number scale between street poster and live HTML.",
        },
      ],
    },
    linkedServices: [
      "website-development",
      "micro-influencer-marketing",
      "workflow-automations",
    ],
    relatedProjectSlug: "peel-session",
    interactiveType: "split-mobile",
  },
  {
    slug: "enquiry-desk",
    title: "The Enquiry Desk",
    label: "Studio concept",
    discipline: "AI voice caller · CRM · Company dashboards",
    filterCategory: "business-systems",
    accentColor: "#DFFF59",
    accentInk: "#141311",
    summary:
      "Following a single inbound phone call from spoken question to verified transcript, assigned owner, follow-up reminder and updated dashboard state.",
    heroImage: "/images/enquiry-desk-hero.webp",
    heroAlt:
      "Sculptural ultramarine desk telephone beside a guava-pink paper message slip and brass pen on warm ivory worktable",
    heroCaption:
      "Studio concept — turning an interrupted Saturday call into a complete, auditable enquiry record.",
    brief:
      "A busy founder running a weekend launch misses six phone calls in two hours. Paper message slips pile up beside the till, two callers never get called back, and nobody knows which campaign actually sparked the interest.",
    consequentialDecision: {
      title: "Capture structure on the call, keep judgement with the team.",
      body: "Rather than letting an automated voice try to close complex orders, we scoped the assistant to do three things reliably: answer verified location/hour questions, extract caller name, enquiry type and callback window, and immediately hand off to a human whenever a caller asks for someone or brings an unusual request.",
    },
    finishedWork: {
      title: "From pink phone slip to live dashboard state in 18 seconds.",
      body: "Every completed call writes an immutable transcript, links the originating campaign source (PS-104), assigns an owner in the CRM and updates the Monday dashboard counters automatically.",
      evidence: [
        {
          label: "01 · Inbound voice capture",
          image: "/images/svc-voice.webp",
          alt: "Ultramarine desk telephone against vivid citron studio paper backdrop",
          caption:
            "Caller asks about pop-up stall location and six-pack hold; assistant confirms verified hours and logs callback.",
        },
        {
          label: "02 · CRM owner & next step",
          image: "/images/svc-crm.webp",
          alt: "Overhead linen sales notebook with citron and tangerine page tabs and kraft enquiry cards",
          caption:
            "Record PS-104 lands in the CRM with owner assigned and a 30-minute follow-up clock.",
        },
        {
          label: "03 · Monday operations readout",
          image: "/images/svc-company-dash.webp",
          alt: "Sunlit studio meeting table with espresso cups, coloured blocks and open ledger",
          caption:
            "Leadership and operations see total inbound calls, handoff times and closed pop-up pickups from one dataset.",
        },
      ],
    },
    linkedServices: [
      "ai-voice-caller",
      "crm-development",
      "company-dashboards",
    ],
    relatedProjectSlug: "peel-session",
    interactiveType: "enquiry-state",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
