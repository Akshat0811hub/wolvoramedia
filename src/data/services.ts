export type FamilyId =
  | "influencer-marketing"
  | "content-and-discovery"
  | "websites-and-automation"
  | "business-systems-and-dashboards";

export type ContactPromptCategory = "creator" | "content" | "software" | "voice";

export interface ServiceFamily {
  id: FamilyId;
  index: string;
  name: string;
  visitorNeed: string;
  shortNeed: string;
  description: string;
  color: string;
  inkOnColor: string;
  badgeBg: string;
  accentColor: string;
  accentName: string;
  image: string;
  imageAlt: string;
  examples: string[];
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  number: string;
  slug: string;
  name: string;
  familyId: FamilyId;
  headline: string;
  /** Optional single word in the headline rendered in Instrument Serif Italic */
  italicWord?: string;
  promise: string;
  shortDesc: string;
  previewLine: string;
  ctaLabel: string;
  contactCategory: ContactPromptCategory;
  keywords: string[];
  heroImage: string;
  heroAlt: string;
  heroCaption: string;
  detailImage: string;
  detailAlt: string;
  detailCaption: string;
  deliverableImage: string;
  deliverableAlt: string;
  deliverableCaption: string;
  suitsWho: string[];
  scopeItems: { title: string; detail: string }[];
  faqs: ServiceFAQ[];
  adjacentSlug: string;
}

export const SERVICE_FAMILIES: ServiceFamily[] = [
  {
    id: "influencer-marketing",
    index: "01",
    name: "Influencer Marketing",
    visitorNeed: "Find the right creators",
    shortNeed: "Creator campaigns",
    description:
      "Barter seeding, niche micro voices, launch-day headliners, local language adaptation and filmed store visits.",
    color: "#FF681D",
    inkOnColor: "#141311",
    badgeBg: "bg-[#FF681D] text-[#141311]",
    accentColor: "#2848E8",
    accentName: "ultramarine",
    image: "/images/svc-barter.webp",
    imageAlt: "Open tangerine product mailer box with tissue paper and chilled citrus drink on a kitchen counter",
    examples: ["Barter seeding", "Micro & macro launches", "Regional & store visits"],
  },
  {
    id: "content-and-discovery",
    index: "02",
    name: "Content & Discovery",
    visitorNeed: "Make content and get discovered",
    shortNeed: "Content & discovery",
    description:
      "Creator-filmed UGC, clearly disclosed AI presenters, press-and-meme launches and search-intent SEO.",
    color: "#FFA2BA",
    inkOnColor: "#141311",
    badgeBg: "bg-[#FFA2BA] text-[#141311]",
    accentColor: "#141311",
    accentName: "ink",
    image: "/images/svc-ugc.webp",
    imageAlt: "Creator hands filming a sunlit citrus pour on a smartphone in crisp window light",
    examples: ["UGC scripts & edits", "AI presenters", "PR, memes & SEO"],
  },
  {
    id: "websites-and-automation",
    index: "03",
    name: "Websites & Automation",
    visitorNeed: "Build a better digital experience",
    shortNeed: "Websites & automation",
    description:
      "Fast launch websites, bespoke internal tools, duplicate-safe automations, inbound AI voice reception and live maintenance logs.",
    color: "#2848E8",
    inkOnColor: "#FFF5E7",
    badgeBg: "bg-[#2848E8] text-[#FFF5E7]",
    accentColor: "#DFFF59",
    accentName: "citron",
    image: "/images/svc-website.webp",
    imageAlt: "Physical layout proof sheet laid flat on an ultramarine studio table beside a loupe and laptop",
    examples: ["Launch sites & custom software", "AI voice receptionist", "Automations & monitoring"],
  },
  {
    id: "business-systems-and-dashboards",
    index: "04",
    name: "Business Systems & Dashboards",
    visitorNeed: "Run the business in one place",
    shortNeed: "Business systems",
    description:
      "Enquiry CRMs, human-led applicant tracking, role-tailored company dashboards and carton-to-sale stock ledgers.",
    color: "#DFFF59",
    inkOnColor: "#141311",
    badgeBg: "bg-[#DFFF59] text-[#141311]",
    accentColor: "#FF681D",
    accentName: "tangerine",
    image: "/images/svc-sales-purchase.webp",
    imageAlt: "Kraft shipping carton with citron stockroom tag beside a carbonless receipt pad",
    examples: ["CRM & hiring ATS", "Executive & ops dashboards", "Sales & stock tracking"],
  },
];

export const SERVICES: ServiceItem[] = [
  // =========================================================================
  // FAMILY 1 — INFLUENCER MARKETING
  // =========================================================================
  {
    number: "01",
    slug: "barter-influencer-marketing",
    name: "Barter Influencer Marketing",
    familyId: "influencer-marketing",
    headline: "What can one good product start?",
    italicWord: "good",
    promise:
      "Pair a brand’s product with creators for an agreed product-for-content exchange — with clear terms before a single box leaves the shelf.",
    shortDesc:
      "Product-for-content seeding with matched creators, dispatch tracking and agreed deliverables.",
    previewLine:
      "Unpack three items from a Peel Session mailer to see what must be agreed up front.",
    ctaLabel: "Plan a barter campaign",
    contactCategory: "creator",
    keywords: [
      "barter",
      "influencer",
      "seeding",
      "gifting",
      "creators",
      "product exchange",
      "unboxing",
      "launch",
    ],
    heroImage: "/images/svc-barter.webp",
    heroAlt:
      "Open tangerine cardboard mailer box with crinkled ivory tissue paper, a blank card, and a chilled guava citrus can on a wooden kitchen counter",
    heroCaption:
      "Studio concept — Peel Session Saturday pop-up seeding box photographed on a domestic kitchen counter before unboxing.",
    detailImage: "/images/det-packaging-box.webp",
    detailAlt:
      "Close-up of sparkling blood-orange citrus soda pouring over ice cubes in crisp window light",
    detailCaption:
      "Detail frame — the exact pour shot requested in the one-page creator card so the product colour reads cleanly on mobile.",
    deliverableImage: "/images/peel-session-hero.webp",
    deliverableAlt:
      "Condensation-covered matte guava soda can resting on tangerine-and-ivory striped terrycloth beside sliced blood oranges",
    deliverableCaption:
      "Finished campaign asset — still frame approved for organic feed and agreed 30-day whitelisting window.",
    suitsWho: [
      "Consumer food, drink, beauty and homeware brands with a photogenic hero SKU ready to ship.",
      "Brand managers testing new creative angles with 10–40 creators before committing a larger paid media budget.",
      "Founders tired of sending complimentary parcels that disappear without a single published frame.",
    ],
    scopeItems: [
      {
        title: "Creator matching & vetting",
        detail:
          "Shortlist vetted profiles by audience overlap, domestic daylight aesthetic and past comment quality — not raw follower count.",
      },
      {
        title: "Clear-terms outreach",
        detail:
          "Written agreement covering exact product quantity, deliverable format, posting window and permitted brand reuse before dispatch.",
      },
      {
        title: "Dispatch & courier tracking",
        detail:
          "Shared tracker linking address confirmation, courier tracking number and delivery receipt to each creator record.",
      },
      {
        title: "Deliverables register",
        detail:
          "Live register capturing draft review, live URLs, original high-res files and usage expiry dates in one place.",
      },
    ],
    faqs: [
      {
        question: "How is structured barter different from casual product gifting?",
        answer:
          "Casual gifting relies on hope. Structured barter establishes a mutual agreement before dispatch: what the creator receives, what they film, when it goes live and where the brand may repost it.",
      },
      {
        question: "What if a creator asks for a fee on top of product?",
        answer:
          "We flag hybrid creators during shortlisting. You only approve creators who genuinely want the exchange, or move paid creators cleanly into a micro-influencer line item.",
      },
      {
        question: "Do we get raw footage for paid ads?",
        answer:
          "Only when agreed up front. Usage rights and raw file delivery are explicitly ticked in the creator confirmation before we ship.",
      },
    ],
    adjacentSlug: "micro-influencer-marketing",
  },
  {
    number: "02",
    slug: "micro-influencer-marketing",
    name: "Micro Influencer Marketing",
    familyId: "influencer-marketing",
    headline: "Find the person their corner of the internet already listens to.",
    italicWord: "already",
    promise:
      "Partner with trusted niche creators whose followers ask real questions in the comments — and actually try what they recommend.",
    shortDesc:
      "Niche creator shortlists, tailored individual briefs, draft approvals and readable performance readouts.",
    previewLine:
      "Pick a running audience goal to match the right creator perspective from three fictional profiles.",
    ctaLabel: "Find my creator mix",
    contactCategory: "creator",
    keywords: [
      "micro",
      "influencer",
      "niche",
      "creators",
      "community",
      "running",
      "brand manager",
      "campaign",
    ],
    heroImage: "/images/svc-micro.webp",
    heroAlt:
      "Mechanical stopwatch, folded trail route sheet and worn running shoe outsole arranged on warm ivory paper with a tangerine accent",
    heroCaption:
      "Studio concept — three distinct running creator perspectives: the pacing coach, the Saturday club organiser and the outsole tester.",
    detailImage: "/images/det-influencer-flatlay.webp",
    detailAlt:
      "Wrinkled ultramarine cobalt race bib with citron tape beside a dusty running shoe on sunlit gravel",
    detailCaption:
      "Detail frame — tactile race-day evidence that signals credibility inside a tight community.",
    deliverableImage: "/images/split-time-hero.webp",
    deliverableAlt:
      "Creator filming a sunlit neighbourhood shopfront entrance on a handheld gimbal",
    deliverableCaption:
      "Finished deliverable — creator-led story filmed on location and delivered with caption transcript and link tag.",
    suitsWho: [
      "Brands launching into a specific interest group — runners, home cooks, cyclists, parents or independent retail.",
      "Marketing leads who want honest demonstration over polished celebrity endorsement.",
      "Teams needing 5–15 distinct creator angles to see which message earns saves and replies.",
    ],
    scopeItems: [
      {
        title: "Shortlist criteria & audience check",
        detail:
          "Evaluate comment depth, topical authority, posting cadence and local relevance across fictional-free manual reviews.",
      },
      {
        title: "Individual angle briefs",
        detail:
          "One-page briefs tailored to each creator’s real voice so ten posts do not sound like the same copied script.",
      },
      {
        title: "Draft review & brand checks",
        detail:
          "Structured review window catching factual errors, product framing and disclosure tags without sanding off personality.",
      },
      {
        title: "Readable campaign readout",
        detail:
          "Post-campaign report grouping saves, shares, clicks and top audience questions by creative angle.",
      },
    ],
    faqs: [
      {
        question: "How many micro creators make a meaningful test?",
        answer:
          "Usually 6 to 12 creators across two or three distinct perspectives. That gives enough variety to see which angle sparks real conversation without spreading your budget thin.",
      },
      {
        question: "Do you write scripts word for word?",
        answer:
          "No. We lock the non-negotiable product facts, key visual beat and disclosure line, then leave the wording to the creator so their audience recognises their voice.",
      },
      {
        question: "Can we link micro posts to our CRM or landing page?",
        answer:
          "Yes — because our web and systems team sits at the same table, we pair creator links with dedicated landing states and clean enquiry attribution.",
      },
    ],
    adjacentSlug: "macro-influencer-marketing",
  },
  {
    number: "03",
    slug: "macro-influencer-marketing",
    name: "Macro Influencer Marketing",
    familyId: "influencer-marketing",
    headline: "Give launch day a lead voice.",
    italicWord: "lead",
    promise:
      "Anchor a product drop, store opening or seasonal push with a flagship talent partnership — planned down to the lighting mark and usage window.",
    shortDesc:
      "Flagship talent casting, contract negotiation, usage windows, shoot coordination and release calendars.",
    previewLine:
      "Step a backstage release calendar through teaser, launch day and follow-up approvals.",
    ctaLabel: "Brief a creator launch",
    contactCategory: "creator",
    keywords: [
      "macro",
      "influencer",
      "launch",
      "talent",
      "flagship",
      "celebrity",
      "headliner",
      "usage rights",
    ],
    heroImage: "/images/svc-macro.webp",
    heroAlt:
      "Backstage studio floor gaffer tape talent mark, lighting stand and glossy contact-sheet proof prints on a tangerine table",
    heroCaption:
      "Studio concept — backstage production contact sheet balancing lighting checks, framing marks and talent sign-off.",
    detailImage: "/images/det-creator-camera.webp",
    detailAlt:
      "Chilled matte guava beverage can on striped tangerine-and-ivory towel with fresh blood oranges",
    detailCaption:
      "Detail frame — hero product frame locked before talent arrives on set so lighting and props stay consistent.",
    deliverableImage: "/images/det-video-edit.webp",
    deliverableAlt:
      "Sparkling blood-orange drink pouring from chilled guava can into a ribbed glass over ice",
    deliverableCaption:
      "Deliverable — final launch-day hero cut scheduled alongside paid whitelisting and retail banners.",
    suitsWho: [
      "Brands preparing a major product launch, retail rollout or pop-up weekend that needs unmistakable cultural reach.",
      "Teams coordinating one hero talent alongside supporting micro creators, PR and a dedicated launch landing page.",
      "Founders who want clean contracts covering exclusivity, usage windows and cut-downs without legal guesswork.",
    ],
    scopeItems: [
      {
        title: "Talent fit & cultural vetting",
        detail:
          "Assess brand safety, category conflicts, audience geography and genuine affinity with your product.",
      },
      {
        title: "Negotiation & usage windows",
        detail:
          "Structured commercial terms defining deliverables, revision rounds, paid usage duration and category exclusivity.",
      },
      {
        title: "Production & shoot coordination",
        detail:
          "Call sheets, prop styling, shot lists and on-set or remote creative direction so launch day runs calmly.",
      },
      {
        title: "Release sequencing & readout",
        detail:
          "Coordinated teaser, launch and follow-up calendar paired with traffic and enquiry measurement.",
      },
    ],
    faqs: [
      {
        question: "How far ahead should we brief a macro creator launch?",
        answer:
          "Allow four to six weeks where possible so casting, contract review, product delivery and draft approvals happen without last-minute compromises.",
      },
      {
        question: "Who handles talent managers and agencies?",
        answer:
          "Wolvora manages outreach, fee negotiation, usage clauses and schedule reminders directly, bringing you clear options to sign off.",
      },
      {
        question: "How do you protect launch day if a post slips?",
        answer:
          "Every calendar builds in a locked draft approval buffer 72 hours ahead of launch and a contingency cut ready for brand channels.",
      },
    ],
    adjacentSlug: "regional-influencer-marketing",
  },
  {
    number: "04",
    slug: "regional-influencer-marketing",
    name: "Regional Influencer Marketing",
    familyId: "influencer-marketing",
    headline: "A good line sounds local.",
    italicWord: "local.",
    promise:
      "Adapt one clear campaign idea across cities and languages through local creators, neighbourhood framing and reviewed copy — never stiff literal translation.",
    shortDesc:
      "City-level creator discovery, native language review, cultural adaptation and regional roll-outs.",
    previewLine:
      "Compare one Peel Session launch brief adapted across two cities and languages with editorial notes.",
    ctaLabel: "Plan a regional campaign",
    contactCategory: "creator",
    keywords: [
      "regional",
      "influencer",
      "local",
      "language",
      "city",
      "hindi",
      "tamil",
      "marathi",
      "bengali",
      "vernacular",
      "hyperlocal",
    ],
    heroImage: "/images/svc-regional.webp",
    heroAlt:
      "Sunlit neighbourhood corner café and independent soda shopfront with terracotta tiles, striped tangerine awning and potted citrus tree",
    heroCaption:
      "Studio concept — daylight neighbourhood framing showing how setting and signage cues anchor local trust.",
    detailImage: "/images/det-local-market.webp",
    detailAlt:
      "Orange-stained market pop-up paper receipt on ivory board with blood orange peel and brass clip",
    detailCaption:
      "Detail frame — neighbourhood Saturday market cues that ground copy in how people actually talk about weekend plans.",
    deliverableImage: "/images/home-receipt.webp",
    deliverableAlt:
      "Creator filming a bright independent shopfront doorway with a handheld gimbal",
    deliverableCaption:
      "Deliverable — city-specific reel with reviewed local captions and neighbourhood landmark callouts.",
    suitsWho: [
      "Consumer brands expanding into tier-1 and tier-2 cities where English-only creative feels distant.",
      "Retail chains and D2C launches rolling out market by market with local stockists or pop-ups.",
      "Marketing teams who want native-speaker editorial review before regional reels go live.",
    ],
    scopeItems: [
      {
        title: "Local creator discovery",
        detail:
          "Source creators embedded in specific neighbourhoods and language communities rather than generic national lists.",
      },
      {
        title: "Language & tone review",
        detail:
          "Native-speaker adaptation of hooks, captions and on-screen text with back-translations for brand sign-off.",
      },
      {
        title: "City-level roll-out",
        detail:
          "Staggered regional schedules aligned to local weather, weekend markets, festivals and stockist availability.",
      },
      {
        title: "Market-by-market reporting",
        detail:
          "Side-by-side comparison of reach, saves and local store or WhatsApp/phone enquiries per city.",
      },
    ],
    faqs: [
      {
        question: "Why not just translate our main English script?",
        answer:
          "Direct translations lose rhythm and humour. A line that sounds natural in Mumbai often reads stiffly in Chennai or Jaipur — adapting the idiom keeps people watching past second three.",
      },
      {
        question: "How does our brand team approve languages we don’t speak?",
        answer:
          "Every regional script and final caption arrives with a faithful English meaning translation plus a one-line editorial note explaining any local idiom used.",
      },
      {
        question: "Can we pair regional creators with local store visits?",
        answer:
          "Yes — regional adaptation and Store Visit Influencer Marketing frequently run together during new-city launches.",
      },
    ],
    adjacentSlug: "store-visit-influencer-marketing",
  },
  {
    number: "05",
    slug: "store-visit-influencer-marketing",
    name: "Store Visit Influencer Marketing",
    familyId: "influencer-marketing",
    headline: "Put your front door in someone’s feed.",
    italicWord: "front door",
    promise:
      "Bring creators through your actual shop, café, clinic or pop-up stall so local viewers recognise the street, the counter and the reason to walk in.",
    shortDesc:
      "In-person creator visits with scheduling, store permissions, shot lists, location tags and redemption tracking.",
    previewLine:
      "Walk a fold-out illustrated store route from street sign to counter pour with filming notes.",
    ctaLabel: "Plan a store visit",
    contactCategory: "creator",
    keywords: [
      "store visit",
      "influencer",
      "retail",
      "footfall",
      "pop-up",
      "shop",
      "cafe",
      "local",
      "walk-in",
      "redemption",
    ],
    heroImage: "/images/svc-store-visit.webp",
    heroAlt:
      "Creator filming the sunlit entrance and display counter of an independent neighbourhood beverage shop on a handheld gimbal",
    heroCaption:
      "Studio concept — creator capturing the approach from sidewalk to counter in natural morning light (illustrative scene).",
    detailImage: "/images/det-store-counter.webp",
    detailAlt:
      "Orange-stained pop-up receipt on warm ivory board with fresh blood-orange peel",
    detailCaption:
      "Detail frame — counter handover and optional offer slip used to trace store-visit redemptions.",
    deliverableImage: "/images/det-creator-shoot.webp",
    deliverableAlt:
      "Chilled matte guava beverage can resting on tangerine-and-ivory striped terrycloth beside blood oranges",
    deliverableCaption:
      "Deliverable — vertical store-visit reel geotagged to the exact street pin with counter tasting beat.",
    suitsWho: [
      "Independent shops, pop-ups, cafés, salons and showrooms that sell far better once someone steps inside.",
      "Retail stockists launching a new shelf placement and wanting immediate weekend footfall.",
      "Multi-location brands opening a flagship store who need local awareness in the surrounding postal codes.",
    ],
    scopeItems: [
      {
        title: "Visit scheduling & store prep",
        detail:
          "Coordinate quiet lighting windows, staff briefings and fresh stock displays so filming never disrupts paying customers.",
      },
      {
        title: "Permissions & location releases",
        detail:
          "Simple checklists covering staff consent, background music rules and store signage visibility.",
      },
      {
        title: "Route-based shot lists",
        detail:
          "Four-beat visual map: street landmark, doorway entrance, hands-on demonstration and how to find or ask for the product.",
      },
      {
        title: "Location tags & optional attribution",
        detail:
          "Consistent map pins plus optional unique redemption phrases, QR slips or inbound call tracking when configured.",
      },
    ],
    faqs: [
      {
        question: "How do we know a store visit actually drove walk-ins or calls?",
        answer:
          "When tracking is configured, we pair location-tagged posts with a dedicated counter code, QR offer slip, or tracked inbound enquiry line so staff can log redemptions without awkward friction.",
      },
      {
        question: "Will filming get in the way of regular weekend trade?",
        answer:
          "We schedule visits just before opening or during calm mid-morning light — typically 45 minutes end to end — with a clear 4-stop shot list.",
      },
      {
        question: "What if our team isn’t comfortable on camera?",
        answer:
          "Hands-only counter pours, shelf walk-throughs and creator narration work brilliantly. Nobody on staff is forced on camera.",
      },
    ],
    adjacentSlug: "ugc-content",
  },

  // =========================================================================
  // FAMILY 2 — CONTENT AND DISCOVERY
  // =========================================================================
  {
    number: "06",
    slug: "ugc-content",
    name: "UGC / User-Generated Content",
    familyId: "content-and-discovery",
    headline: "One product. Three ways into the story.",
    italicWord: "Three",
    promise:
      "Creator-filmed product videos built for your own social feeds, product pages and paid testing — shot in real daylight with clear scripts and agreed rights.",
    shortDesc:
      "Scripted UGC shoots with creator casting, multi-hook storyboards, aspect-ratio edits and usage rights.",
    previewLine:
      "Switch between Question, Demonstration and First-impression hooks to inspect three storyboard frames.",
    ctaLabel: "Brief my UGC shoot",
    contactCategory: "content",
    keywords: [
      "ugc",
      "user generated content",
      "video",
      "reels",
      "ads",
      "hooks",
      "storyboard",
      "creators",
      "content",
    ],
    heroImage: "/images/svc-ugc.webp",
    heroAlt:
      "Creator hands holding a smartphone in bright window light to film a sparkling blood-orange drink in a ribbed glass",
    heroCaption:
      "Studio concept — domestic window-light filming setup capturing real texture, fizz and pour cadence.",
    detailImage: "/images/det-creator-camera.webp",
    detailAlt:
      "Close-up of sparkling blood-orange soda pouring from chilled matte guava can over ice cubes",
    detailCaption:
      "Detail frame — second-two visual proof that earns attention even with phone sound muted.",
    deliverableImage: "/images/peel-pour-detail.webp",
    deliverableAlt:
      "Open tangerine mailer box with ivory tissue paper and chilled beverage can on wooden kitchen counter",
    deliverableCaption:
      "Deliverable — modular 9:16 and 4:5 edits with swappable opening hooks and burned-in accessible captions.",
    suitsWho: [
      "E-commerce and D2C teams needing fresh video creative for product pages and paid social tests.",
      "Brands whose studio ads look polished but get scrolled past in favour of honest hands-on demos.",
      "Performance marketers who want modular opening hooks filmed in a single cost-effective shoot.",
    ],
    scopeItems: [
      {
        title: "Hook & script architecture",
        detail:
          "Write three distinct opening 3-second hooks per concept so you can test what stops the scroll without refilming the whole spot.",
      },
      {
        title: "Creator casting",
        detail:
          "Match on-camera presenters and hands-only demonstrators to your real customer demographic.",
      },
      {
        title: "Filming, pacing & edits",
        detail:
          "Clean daylight capture, tight B-roll cuts, natural room sound and readable subtitle pacing.",
      },
      {
        title: "Aspect ratios & usage rights",
        detail:
          "Deliver 9:16, 4:5 and 16:9 exports alongside clean written commercial usage rights.",
      },
    ],
    faqs: [
      {
        question: "Does UGC mean the creator has to post it on their own channel?",
        answer:
          "No. UGC is produced specifically for your brand’s channels, landing pages and ad accounts — the creator doesn’t need a large personal following, just strong filming craft.",
      },
      {
        question: "How many variations come out of one shoot?",
        answer:
          "A typical batch pairs one core product body with 3 opening hooks and 2 calls to action, giving you 6 testable cuts from one shooting day.",
      },
      {
        question: "Can we review the storyboard before filming?",
        answer:
          "Always. You approve the hook wording, key visual beats and captions before the camera rolls.",
      },
    ],
    adjacentSlug: "ai-influencer-videos",
  },
  {
    number: "07",
    slug: "ai-influencer-videos",
    name: "AI Influencer Videos",
    familyId: "content-and-discovery",
    headline: "Direct a character from the first line to the last frame.",
    italicWord: "character",
    promise:
      "Develop a clearly disclosed, art-directed AI presenter for rapid multilingual explainers, recurring product drops and controlled brand storytelling.",
    shortDesc:
      "Character direction, authorised voices, tone-matched storyboards, clear AI disclosure and multi-format delivery.",
    previewLine:
      "Switch prepared script tones to compare matching captioned storyboard sequences for an AI presenter.",
    ctaLabel: "Develop an AI presenter",
    contactCategory: "content",
    keywords: [
      "ai",
      "ai influencer",
      "ai video",
      "presenter",
      "avatar",
      "character",
      "synthetic",
      "storyboard",
      "content",
    ],
    heroImage: "/images/svc-ai-video.webp",
    heroAlt:
      "Overhead director storyboard desk in guava pink and charcoal with blank storyboard cards, coloured lighting gels, clapperboard and studio microphone",
    heroCaption:
      "Studio concept — guava-and-ink storyboard desk showing script pacing, lighting gels and clear synthetic-media production notes.",
    detailImage: "/images/det-podcast-mic.webp",
    detailAlt:
      "Sparkling citrus drink pouring over ice in crisp summer daylight",
    detailCaption:
      "Detail frame — real product photography composited beside the synthetic presenter so the physical product stays truthful.",
    deliverableImage: "/images/det-video-edit.webp",
    deliverableAlt:
      "Creator hands framing a product shot in crisp natural window light",
    deliverableCaption:
      "Deliverable — captioned multi-aspect video masters labelled clearly as AI-generated presenter content.",
    suitsWho: [
      "Brands publishing frequent product explainers, seasonal offers or multilingual updates where reshooting every week isn’t practical.",
      "Studios wanting a consistent fictional brand mascot or host with locked wardrobe, lighting and tone.",
      "Teams who insist on authorised voices, transparent audience disclosure and tasteful art direction.",
    ],
    scopeItems: [
      {
        title: "Character & visual bible",
        detail:
          "Define consistent look, lighting, colour wardrobe and framing rules so every episode belongs to the same world.",
      },
      {
        title: "Authorised voice & likeness",
        detail:
          "Use licensed synthetic voices or explicitly contracted talent likenesses — never unauthorised lookalikes.",
      },
      {
        title: "Script approval & disclosure",
        detail:
          "Line-by-line review plus clear, tasteful ‘AI-generated presenter’ disclosure integrated into credits or captions.",
      },
      {
        title: "Format & caption delivery",
        detail:
          "Lip-synced vertical, square and landscape exports paired with clean SRT transcripts.",
      },
    ],
    faqs: [
      {
        question: "Do you label AI presenters clearly for viewers?",
        answer:
          "Yes, without exception. Every synthetic presenter asset includes clear disclosure so trust with your audience is never compromised.",
      },
      {
        question: "Where do the voices and faces come from?",
        answer:
          "Only original fictional character designs and properly authorised commercial voices or contracted talent models.",
      },
      {
        question: "Should AI videos replace real creators?",
        answer:
          "No. Real creators carry lived taste and social proof; AI presenters excel at structured explainers, multilingual variants and rapid catalogue updates.",
      },
    ],
    adjacentSlug: "pr-and-meme-marketing",
  },
  {
    number: "08",
    slug: "pr-and-meme-marketing",
    name: "PR & Meme Marketing",
    familyId: "content-and-discovery",
    headline: "One launch, two very different conversations.",
    italicWord: "two",
    promise:
      "Turn one sharp launch detail into both an editor-ready press pitch and a genuinely funny, shareable social joke — without muddling their tone.",
    shortDesc:
      "Angle development, journalist outreach, original meme concepts, brand review and coverage tracking.",
    previewLine:
      "Flip an editorial proof sheet between a press pitch and an original social joke from the same launch.",
    ctaLabel: "Pitch us the launch",
    contactCategory: "content",
    keywords: [
      "pr",
      "press",
      "meme",
      "memes",
      "editorial",
      "media outreach",
      "public relations",
      "launch",
      "viral",
      "social",
    ],
    heroImage: "/images/svc-pr-meme.webp",
    heroAlt:
      "Neatly folded blank cream broadsheet newspaper proof beside fresh halved blood oranges and a pink highlighter on a guava-pink backdrop",
    heroCaption:
      "Studio concept — editorial proof sheet pairing newsroom discipline with sharp pop-culture timing.",
    detailImage: "/images/det-editorial-press.webp",
    detailAlt:
      "Condensation-covered matte guava soda can on tangerine-and-ivory striped terrycloth beside blood oranges",
    detailCaption:
      "Detail frame — press-kit hero photograph supplied cleanly alongside the story pitch (zero text baked in).",
    deliverableImage: "/images/det-influencer-flatlay.webp",
    deliverableAlt:
      "Orange-stained market pop-up receipt on warm ivory board with blood orange peel",
    deliverableCaption:
      "Deliverable — press outreach log kept strictly separate from confirmed editorial coverage and meme share metrics.",
    suitsWho: [
      "Brands launching something with an unusual hook, pop-up moment or cultural quirk worth talking about.",
      "Founders who want press pitches editors actually open rather than bloated press releases.",
      "Marketing teams who want internet-literate humour that stays safely inside brand taste.",
    ],
    scopeItems: [
      {
        title: "Hook & angle development",
        detail:
          "Distil the single concrete detail that makes a journalist take notes and a group chat hit forward.",
      },
      {
        title: "Targeted media outreach",
        detail:
          "Bespoke notes to relevant food, design, retail and business writers with high-res press assets ready to drop in.",
      },
      {
        title: "Original meme concepts",
        detail:
          "Bespoke, brand-reviewed visual jokes and captions timed to the launch window rather than stale recycled templates.",
      },
      {
        title: "Transparent monitoring",
        detail:
          "Clear tracking distinguishing pitches sent, replies received and confirmed published coverage.",
      },
    ],
    faqs: [
      {
        question: "Do you guarantee press placements?",
        answer:
          "Never — editorial independence is what makes earned coverage credible. We guarantee sharp angles, clean press kits, thorough outreach and honest reporting separating outreach from confirmed clips.",
      },
      {
        question: "How do you keep meme marketing from feeling forced?",
        answer:
          "We write jokes from a real customer truth or launch detail, review every draft with your team, and kill anything that reads like a brand trying too hard.",
      },
      {
        question: "Can PR and meme assets launch alongside creators?",
        answer:
          "Yes. Synchronising the press embargo, creator posts and social jokes creates a cohesive 48-hour launch window.",
      },
    ],
    adjacentSlug: "seo",
  },
  {
    number: "09",
    slug: "seo",
    name: "SEO",
    familyId: "content-and-discovery",
    headline: "Meet the question before you ask for the click.",
    italicWord: "question",
    promise:
      "Map real buyer questions to fast, well-structured pages with honest titles, clean technical foundations and purposeful internal links.",
    shortDesc:
      "Technical audits, search-intent topic maps, on-page title/copy rewrites and search console reporting.",
    previewLine:
      "Trace a sample search (‘where to buy blood orange soda’) from intent to revised title and internal link.",
    ctaLabel: "Scope an SEO review",
    contactCategory: "content",
    keywords: [
      "seo",
      "search",
      "organic",
      "google",
      "keywords",
      "technical seo",
      "on-page",
      "traffic",
      "discovery",
    ],
    heroImage: "/images/svc-seo.webp",
    heroAlt:
      "Archival metal index-card filing box filled with tangerine, citron, guava and warm ivory index cards with divider tabs and a red grease pencil",
    heroCaption:
      "Studio concept — archival topic-card index illustrating how search intent maps cleanly to page hierarchy.",
    detailImage: "/images/det-editorial-press.webp",
    detailAlt:
      "Physical layout proof sheet on an ultramarine studio table beside a brass loupe and laptop edge",
    detailCaption:
      "Detail frame — inspecting page structure, heading order and metadata before publishing.",
    deliverableImage: "/images/det-wireframe-sketch.webp",
    deliverableAlt:
      "Overhead studio worktable with shot lists, colour proof swatches and sketched architecture flows",
    deliverableCaption:
      "Deliverable — prioritised technical fix list, rewritten title/meta proofs and monthly search-intent report.",
    suitsWho: [
      "Brands paying rising ad costs who want evergreen organic traffic from people actively searching.",
      "Businesses with a good website whose pages target vague slogans instead of real customer queries.",
      "Founders launching a redesigned site who want clean URLs, redirects and structured schema from day one.",
    ],
    scopeItems: [
      {
        title: "Technical health review",
        detail:
          "Crawlability, canonicals, sitemap hygiene, Core Web Vitals and indexation checks without bloated vanity scores.",
      },
      {
        title: "Search-intent topic mapping",
        detail:
          "Group real customer queries by intent — stockist lookups, comparisons, specs and how-tos — and assign one clear page per topic.",
      },
      {
        title: "On-page titles & internal linking",
        detail:
          "Rewrite vague headings and meta titles into specific answers, then connect related pages into logical reader journeys.",
      },
      {
        title: "Plain-English measurement",
        detail:
          "Sampled monthly readouts tying search impressions, clicks and enquiry conversions to specific page updates.",
      },
    ],
    faqs: [
      {
        question: "How quickly does SEO work show results?",
        answer:
          "Technical fixes and title rewrites on existing pages often move impressions within 3–6 weeks; brand-new content hubs typically compound over 3–6 months.",
      },
      {
        question: "Do you publish AI-churned filler blog posts?",
        answer:
          "Never. We build useful pages grounded in actual product details, stockist locations and genuine customer questions.",
      },
      {
        question: "Can you implement the technical fixes directly?",
        answer:
          "Yes. Because we also build websites, we can ship metadata, schema, sitemaps and speed improvements straight into your codebase.",
      },
    ],
    adjacentSlug: "website-development",
  },

  // =========================================================================
  // FAMILY 3 — WEBSITES AND AUTOMATION
  // =========================================================================
  {
    number: "10",
    slug: "website-development",
    name: "Website Development",
    familyId: "websites-and-automation",
    headline: "A beautiful first impression with somewhere to go.",
    italicWord: "somewhere",
    promise:
      "Design and engineer fast, responsive websites that look unmistakable on launch day and route every interested visitor cleanly to the next step.",
    shortDesc:
      "Discovery, editorial UI design, responsive front-end engineering, CMS handoff and performance testing.",
    previewLine:
      "Toggle desktop, tablet and mobile viewports on a live HTML Peel Session launch page.",
    ctaLabel: "Plan my website",
    contactCategory: "software",
    keywords: [
      "website",
      "web development",
      "web design",
      "landing page",
      "next.js",
      "responsive",
      "cms",
      "storefront",
    ],
    heroImage: "/images/svc-website.webp",
    heroAlt:
      "Physical geometric layout proof sheet laid flat on an ultramarine studio table beside a brass loupe and aluminum laptop corner",
    heroCaption:
      "Studio concept — pairing print-proof editorial precision with live responsive web layout.",
    detailImage: "/images/det-design-system.webp",
    detailAlt:
      "Wrinkled ultramarine race bib with citron tape beside a dusty running shoe on sunlit gravel",
    detailCaption:
      "Detail frame — carrying physical campaign colour and typography straight into responsive UI without losing legibility.",
    deliverableImage: "/images/det-mobile-ui.webp",
    deliverableAlt:
      "Chilled matte guava beverage can on striped towel beside blood oranges",
    deliverableCaption:
      "Deliverable — tested multi-viewport website connected directly to your enquiry form, CRM or booking flow.",
    suitsWho: [
      "Brands launching a new product or campaign whose current site doesn’t reflect the quality of their work.",
      "Founders whose website collects enquiries into an unread inbox instead of routing them cleanly.",
      "Teams needing a fast, accessible, easy-to-edit site built without bloated page builders.",
    ],
    scopeItems: [
      {
        title: "Discovery & page architecture",
        detail:
          "Map visitor decisions, service hierarchy and conversion paths before drawing a single layout.",
      },
      {
        title: "Art-directed UI design",
        detail:
          "Bespoke typography, colour systems and responsive states built around your real photography and copy.",
      },
      {
        title: "Modern front-end engineering",
        detail:
          "Semantic HTML, fast static or hybrid Next.js delivery, accessible keyboard navigation and form integrations.",
      },
      {
        title: "CMS handoff & performance testing",
        detail:
          "Structured content schemas, mobile/360px QA, Lighthouse speed checks and a calm handover walkthrough.",
      },
    ],
    faqs: [
      {
        question: "Will our team be able to edit text and projects without a developer?",
        answer:
          "Yes. We separate structured content from layout code — either in clean structured content files or a headless CMS — so routine edits take minutes.",
      },
      {
        question: "Do you handle hosting setup on Vercel or Hostinger?",
        answer:
          "Yes. We configure clean builds, SSL, redirects, caching headers and custom 404 handling for whichever host fits your team.",
      },
      {
        question: "Can our website connect directly to our CRM or workflow automations?",
        answer:
          "That’s one of our core strengths — every form submission can trigger clean assignment, notifications and CRM record creation.",
      },
    ],
    adjacentSlug: "software-development",
  },
  {
    number: "11",
    slug: "software-development",
    name: "Custom Software Development",
    familyId: "websites-and-automation",
    headline: "Show us the spreadsheet you’ve outgrown.",
    italicWord: "outgrown.",
    promise:
      "Replace fragile multi-tab spreadsheets and WhatsApp sign-offs with focused, role-based internal tools your team actually enjoys opening.",
    shortDesc:
      "Workflow discovery, role-based web apps, approvals, audit trails, integrations and clean handover.",
    previewLine:
      "Submit a fictional request as a requester, switch to manager view, approve it and inspect the audit trail.",
    ctaLabel: "Map my workflow",
    contactCategory: "software",
    keywords: [
      "software",
      "custom software",
      "internal tool",
      "spreadsheet",
      "approvals",
      "web app",
      "portal",
      "audit trail",
    ],
    heroImage: "/images/svc-software.webp",
    heroAlt:
      "Overhead view of an operations desk with wooden clipboard, vintage wood-and-brass rubber stamp, cobalt ink pad and paper stacks",
    heroCaption:
      "Studio concept — translating messy paper clipboards and rubber-stamp sign-offs into auditable digital workflows.",
    detailImage: "/images/det-code-review.webp",
    detailAlt:
      "Three colour-coded metal desktop letter trays in tangerine, ultramarine and citron holding crisp ivory routing slips",
    detailCaption:
      "Detail frame — clear handoff stages ensuring every request has one owner and one status.",
    deliverableImage: "/images/det-design-system.webp",
    deliverableAlt:
      "Sunlit conference table with three espresso cups, colour-coded wooden blocks and an open brass-bound ledger",
    deliverableCaption:
      "Deliverable — role-authenticated web application with full change history and CSV/PDF exports.",
    suitsWho: [
      "Founders and operations leads running core approvals, dispatch or billing through colour-coded spreadsheets.",
      "Teams where off-the-shelf SaaS forces twenty clicks to do a two-minute job.",
      "Growing businesses needing role permissions and an immutable history of who approved what.",
    ],
    scopeItems: [
      {
        title: "Workflow & edge-case mapping",
        detail:
          "Shadow the real spreadsheet, paper slips and exceptions before writing code so nothing gets lost.",
      },
      {
        title: "Role-based interfaces",
        detail:
          "Clean views tailored to each role — requester, approver, finance, admin — with zero unnecessary clutter.",
      },
      {
        title: "Audit trails & integrations",
        detail:
          "Every status change records who acted and when, synced cleanly with email, Slack or accounting exports.",
      },
      {
        title: "Testing, docs & handover",
        detail:
          "Automated checks on core business rules, plain-language documentation and full repository ownership.",
      },
    ],
    faqs: [
      {
        question: "Do we own the source code when the project wraps?",
        answer:
          "Yes. Everything lives in your repository with clean documentation so your team or any future engineer can maintain it.",
      },
      {
        question: "Can we start with one painful workflow instead of rebuilding everything?",
        answer:
          "Strongly recommended. We scope a focused first release that solves your biggest bottleneck in weeks, then expand once your team relies on it.",
      },
      {
        question: "What happens to our existing spreadsheet history?",
        answer:
          "We clean, validate and migrate historical records during rollout so nobody has to flip back to old tabs.",
      },
    ],
    adjacentSlug: "workflow-automations",
  },
  {
    number: "12",
    slug: "workflow-automations",
    name: "Workflow Automations",
    familyId: "websites-and-automation",
    headline: "What happens after someone clicks submit?",
    italicWord: "after",
    promise:
      "Connect your forms, phone enquiries, inbox and sheets into reliable, duplicate-safe automations with clear ownership when an exception happens.",
    shortDesc:
      "Trigger-to-action pipelines, duplicate protection, ownership routing, exception alerts and monitoring.",
    previewLine:
      "Route a sample pop-up enquiry through capture, assignment and follow-up — then test a duplicate.",
    ctaLabel: "Automate a repeat task",
    contactCategory: "software",
    keywords: [
      "automation",
      "workflow",
      "workflows",
      "zapier",
      "make",
      "webhook",
      "n8n",
      "duplicate",
      "routing",
      "enquiry",
    ],
    heroImage: "/images/svc-automation.webp",
    heroAlt:
      "Three colour-coded desktop letter trays in tangerine, ultramarine and citron arranged in diagonal steps holding ivory routing slips",
    heroCaption:
      "Studio concept — three physical routing trays representing capture, owner assignment and scheduled follow-up.",
    detailImage: "/images/det-automation-flow.webp",
    detailAlt:
      "Orange-stained market pop-up receipt resting on ivory board with blood orange peel",
    detailCaption:
      "Detail frame — matching incoming enquiry references so repeat submissions merge cleanly instead of creating clutter.",
    deliverableImage: "/images/det-server-monitor.webp",
    deliverableAlt:
      "Sculptural ultramarine desk telephone beside a guava-pink message slip and brass pen on ivory table",
    deliverableCaption:
      "Deliverable — documented automation flow with idempotency keys, retry handling and plain-language alert logs.",
    suitsWho: [
      "Teams copying leads by hand from website forms, Instagram DMs or phone logs into spreadsheets and WhatsApp.",
      "Operations managers burned by brittle automations that double-email customers or fail silently.",
      "Founders wanting instant enquiry acknowledgement and clean team assignment within 30 seconds.",
    ],
    scopeItems: [
      {
        title: "Triggers & reliable actions",
        detail:
          "Connect forms, call transcripts, payment events and CRMs with deterministic field mapping.",
      },
      {
        title: "Duplicate & exception handling",
        detail:
          "Deduplicate repeat enquiries automatically and route malformed or ambiguous inputs to a human review queue.",
      },
      {
        title: "Ownership & SLA nudges",
        detail:
          "Assign every item to a named owner and send a gentle reminder if it stays untouched past your target window.",
      },
      {
        title: "Visibility & monitoring",
        detail:
          "Simple run logs and failure alerts so nothing drops silently over a busy launch weekend.",
      },
    ],
    faqs: [
      {
        question: "What happens if someone submits the same enquiry twice?",
        answer:
          "We design idempotent matching on email, phone or reference ID so the second submission appends a note to the existing record instead of creating duplicate follow-ups.",
      },
      {
        question: "Do you build on no-code tools or custom code?",
        answer:
          "Whichever is simpler to maintain for your volume. Low-volume teams often love managed automation tools; higher-volume or complex business rules run more reliably as lightweight hosted scripts.",
      },
      {
        question: "What if an API goes down mid-campaign?",
        answer:
          "Every critical step includes automatic retries and a fallback alert to a named owner with the original payload preserved.",
      },
    ],
    adjacentSlug: "ai-voice-caller",
  },
  {
    number: "13",
    slug: "ai-voice-caller",
    name: "AI Voice Caller for Inbound Enquiries",
    familyId: "websites-and-automation",
    headline: "Hear the call. See the enquiry land.",
    italicWord: "land.",
    promise:
      "Answer missed and after-hours inbound calls with a calm, approved voice assistant that captures clean details, escalates to a human when asked, and files the record straight into your CRM.",
    shortDesc:
      "Approved inbound call scripts, structured detail capture, human escalation handoff and CRM delivery.",
    previewLine:
      "Play or read a scripted Peel Session call as enquiry type, time and callback land in real time — plus a human handoff.",
    ctaLabel: "Design my call flow",
    contactCategory: "voice",
    keywords: [
      "ai voice",
      "voice caller",
      "ai receptionist",
      "receptionist",
      "phone",
      "inbound",
      "call",
      "calls",
      "enquiry",
      "handoff",
    ],
    heroImage: "/images/svc-voice.webp",
    heroAlt:
      "Sculptural ultramarine cobalt desk telephone photographed against a vivid citron yellow studio paper backdrop",
    heroCaption:
      "Studio concept — ultramarine handset against citron sweep representing instant inbound answer and structured capture.",
    detailImage: "/images/det-podcast-mic.webp",
    detailAlt:
      "Ultramarine desk telephone beside a guava-pink message slip and brass pen on warm ivory worktable",
    detailCaption:
      "Detail frame — translating natural spoken questions into structured enquiry type, requested time and callback preference.",
    deliverableImage: "/images/det-voice-call.webp",
    deliverableAlt:
      "Overhead open linen sales notebook with citron and tangerine page tabs and kraft enquiry cards",
    deliverableCaption:
      "Deliverable — verified transcript and structured enquiry record pushed directly to your CRM or team inbox.",
    suitsWho: [
      "Pop-ups, clinics, showrooms, real estate and local service businesses missing high-intent calls during busy hours.",
      "Campaign teams running creator or store-visit pushes that spark sudden bursts of ‘where are you located?’ calls.",
      "Founders who want transparent AI disclosure and instant warm transfer whenever a caller asks for a real person.",
    ],
    scopeItems: [
      {
        title: "Approved business answers",
        detail:
          "Lock verified facts — hours, location landmarks, stockists, booking rules — so the assistant never invents answers.",
      },
      {
        title: "Structured information capture",
        detail:
          "Extract caller name, enquiry type, preferred visit/callback time and any ambiguous note into clean fields.",
      },
      {
        title: "Human escalation rules",
        detail:
          "Immediate handoff or urgent callback ticket whenever a caller requests a person, complains or asks an off-script question.",
      },
      {
        title: "CRM & alert delivery",
        detail:
          "Push the summary, transcript and audio link straight into your CRM, dashboard or team channel within seconds.",
      },
    ],
    faqs: [
      {
        question: "What if the caller asks for a real person?",
        answer:
          "We build an immediate, polite escalation path: live transfer during open hours or a priority human callback ticket with full context already captured.",
      },
      {
        question: "Will the assistant make up prices or stock availability?",
        answer:
          "No. It is constrained strictly to approved business answers and flags anything outside scope for a team member to confirm.",
      },
      {
        question: "Does the caller know they’re speaking to an automated assistant?",
        answer:
          "Yes — clear, friendly upfront framing sets expectations immediately and keeps callers comfortable sharing their question.",
      },
    ],
    adjacentSlug: "crm-development",
  },
  {
    number: "14",
    slug: "website-maintenance-dashboards",
    name: "Website Maintenance & Monitoring Dashboards",
    familyId: "websites-and-automation",
    headline: "Open the dashboard and know what needs attention.",
    italicWord: "know",
    promise:
      "Keep your site fast, backed up and quietly monitored — with a plain-language log showing what happened, what changed and how recovery was checked.",
    shortDesc:
      "Uptime monitoring, dependency updates, backup verification, incident timelines and maintenance dashboards.",
    previewLine:
      "Select a sample incident on the live-style maintenance log to trace impact, fix and recovery check.",
    ctaLabel: "Plan my maintenance dashboard",
    contactCategory: "software",
    keywords: [
      "website maintenance",
      "maintenance",
      "monitoring",
      "dashboard",
      "dashboards",
      "uptime",
      "backups",
      "incidents",
      "sla",
      "retainer",
    ],
    heroImage: "/images/svc-maintenance.webp",
    heroAlt:
      "Close-up of a technician's ruled paper checklist with crisp checkmarks, neon sticky tabs and a steel ruler on an ultramarine surface",
    heroCaption:
      "Studio concept — disciplined maintenance checks paired with timestamped, plain-English operational logs.",
    detailImage: "/images/det-server-monitor.webp",
    detailAlt:
      "Physical layout proof sheet on an ultramarine studio table beside a brass loupe and laptop corner",
    detailCaption:
      "Detail frame — verifying visual integrity and form submission paths after every scheduled dependency release.",
    deliverableImage: "/images/det-code-review.webp",
    deliverableAlt:
      "Three colour-coded desktop routing trays on warm ivory table",
    deliverableCaption:
      "Deliverable — shared maintenance dashboard tracking uptime checks, SSL expiry, backup age and release history.",
    suitsWho: [
      "Marketing leads running paid campaigns or creator drops who cannot afford a broken checkout or enquiry form.",
      "Founders tired of discovering an expired SSL certificate or broken page from a customer DM.",
      "Teams wanting calm monthly upkeep with transparent logs instead of mysterious ‘maintenance hours’.",
    ],
    scopeItems: [
      {
        title: "Synthetic & uptime monitoring",
        detail:
          "Continuous checks on key pages, SSL certificates and real form-submission paths — not just homepage pings.",
      },
      {
        title: "Scheduled updates & patching",
        detail:
          "Tested framework, CMS and dependency updates rolled out on staging before touching production.",
      },
      {
        title: "Backup status & restore drills",
        detail:
          "Automated daily backups with visible timestamps and periodic verified restore checks.",
      },
      {
        title: "Plain-language incident log",
        detail:
          "Clear timeline showing start time, visitor impact, exact fix deployed and how recovery was verified.",
      },
    ],
    faqs: [
      {
        question: "Do you maintain sites that Wolvora didn’t originally build?",
        answer:
          "Yes, after a short onboarding audit so we understand your stack, hosting, backups and deployment path.",
      },
      {
        question: "Why a maintenance dashboard instead of just email alerts?",
        answer:
          "Email alerts get buried. A single shared view lets founders and marketing teams verify backup age, recent updates and incident resolutions in ten seconds.",
      },
      {
        question: "What happens during a high-traffic launch weekend?",
        answer:
          "We pre-check caching, rate limits and form webhooks 48 hours ahead and tighten alert thresholds throughout the launch window.",
      },
    ],
    adjacentSlug: "company-dashboards",
  },

  // =========================================================================
  // FAMILY 4 — BUSINESS SYSTEMS AND DASHBOARDS
  // =========================================================================
  {
    number: "15",
    slug: "crm-development",
    name: "CRM Development",
    familyId: "business-systems-and-dashboards",
    headline: "Give every enquiry an owner and a next step.",
    italicWord: "owner",
    promise:
      "Build a lightweight, tailored CRM where web leads, creator enquiries and inbound calls arrive with full context — and nothing slips between shifts.",
    shortDesc:
      "Custom lead pipelines, enquiry capture, owner assignment, follow-up reminders, permissions and data migration.",
    previewLine:
      "Assign the incoming Peel Session enquiry, set a follow-up date and reopen its full activity timeline.",
    ctaLabel: "Design my CRM",
    contactCategory: "software",
    keywords: [
      "crm",
      "leads",
      "pipeline",
      "enquiries",
      "sales",
      "follow-up",
      "customers",
      "contacts",
      "dashboard",
    ],
    heroImage: "/images/dash-crm.webp",
    heroAlt:
      "Anonymised production Sales CRM workspace showing leads table, stage tags, follow-up alerts and quick Call/WhatsApp controls",
    heroCaption:
      "Real CRM build (client logos, names and exact values blurred for confidentiality) — leads, owners and follow-ups in one clean queue.",
    detailImage: "/images/det-crm-sales.webp",
    detailAlt:
      "Ultramarine desk telephone beside a guava-pink message slip and brass pen on ivory surface",
    detailCaption:
      "Detail frame — connecting inbound phone slips and campaign source tags directly onto each CRM record.",
    deliverableImage: "/images/enquiry-desk-hero.webp",
    deliverableAlt:
      "Sunlit conference table with three espresso cups, colour-coded wooden blocks and an open brass-bound ledger",
    deliverableCaption:
      "Deliverable — clean pipeline board, automated follow-up reminders and source-to-sale reporting.",
    suitsWho: [
      "Founders whose enquiries currently scatter across Gmail, WhatsApp, Instagram DMs and sticky notes.",
      "Sales teams paying for bloated enterprise CRMs that nobody remembers to update.",
      "Brands wanting to see which creator post or ad actually turned into a signed order.",
    ],
    scopeItems: [
      {
        title: "Unified lead capture",
        detail:
          "Route website briefs, AI voice calls and manual walk-in entries into one consistent record schema.",
      },
      {
        title: "Pipelines & owner accountability",
        detail:
          "Simple stages reflecting how you actually sell, with mandatory owner and next-action date on active deals.",
      },
      {
        title: "Role permissions & reminders",
        detail:
          "Daily digest of overdue follow-ups and clear visibility controls between sales reps and managers.",
      },
      {
        title: "Migration & reporting",
        detail:
          "Clean import from existing spreadsheets plus conversion reporting by campaign source and owner.",
      },
    ],
    faqs: [
      {
        question: "Why build a tailored CRM instead of buying an off-the-shelf seat?",
        answer:
          "If a standard tool fits cleanly, we’ll tell you. A tailored CRM shines when your pricing, multi-branch handoffs or campaign attribution don’t fit rigid SaaS templates — and avoids compounding per-seat fees.",
      },
      {
        question: "Can it link back to the campaign post that drove the enquiry?",
        answer:
          "Yes. Every record preserves the referring campaign, creator code or inbound call reference so marketing and sales share one truth.",
      },
      {
        question: "How long does it take to move off our spreadsheets?",
        answer:
          "We clean and test-import your sheet early in the build so your team can verify real records before switching over.",
      },
    ],
    adjacentSlug: "applicant-tracking-systems",
  },
  {
    number: "16",
    slug: "applicant-tracking-systems",
    name: "ATS / Applicant Tracking Systems",
    familyId: "business-systems-and-dashboards",
    headline: "Follow one application all the way to interview.",
    italicWord: "all the way",
    promise:
      "Keep job openings, candidate stages, interview slots and hiring-manager scorecards in one calm workspace — keeping every hiring decision firmly in human hands.",
    shortDesc:
      "Job requisitions, candidate pipelines, interview scheduling, role-based access and recruiter task lists.",
    previewLine:
      "Advance a fictional applicant from review to interview, pick a time slot and inspect the recruiter’s task list.",
    ctaLabel: "Map my hiring process",
    contactCategory: "software",
    keywords: [
      "ats",
      "applicant tracking",
      "hiring",
      "recruitment",
      "recruiter",
      "candidates",
      "interviews",
      "hr",
      "jobs",
    ],
    heroImage: "/images/dash-ats.webp",
    heroAlt:
      "Anonymised production Applicant Tracking System workspace showing ATS Assistant, quick-action cards, CV timeline chart and hiring funnel KPIs",
    heroCaption:
      "Real ATS build (company branding, recruiter names and exact figures blurred for confidentiality) — keeping hiring organised and human-led.",
    detailImage: "/images/det-interview-notes.webp",
    detailAlt:
      "Operations desk with wooden clipboard, rubber stamp and neatly sorted paper stacks",
    detailCaption:
      "Detail frame — consistent structured feedback checklists so hiring managers compare candidates fairly.",
    deliverableImage: "/images/det-automation-flow.webp",
    deliverableAlt:
      "Sunlit conference table with three espresso cups and open ledger books",
    deliverableCaption:
      "Deliverable — stage-by-stage hiring board with role-scoped visibility and candidate communication logs.",
    suitsWho: [
      "Growing studios, retail groups and startups hiring across multiple roles via overflowing email folders.",
      "Founders and department leads losing promising candidates because interview scheduling stalls.",
      "Teams who want transparent, human-reviewed hiring workflows without opaque automated rejection bots.",
    ],
    scopeItems: [
      {
        title: "Requisitions & role intake",
        detail:
          "Structured role briefs, required criteria and public application forms feeding straight into the right pipeline.",
      },
      {
        title: "Clear hiring stages",
        detail:
          "Track every applicant from Applied → Review → Interview → Offer with visible time-in-stage cues.",
      },
      {
        title: "Interview scheduling & scorecards",
        detail:
          "Pick slots, assign interviewers and collect structured human notes before the debrief call.",
      },
      {
        title: "Role-based access & reporting",
        detail:
          "Limit compensation notes to authorised leads while giving hiring managers a clear view of their own open roles.",
      },
    ],
    faqs: [
      {
        question: "Do you use AI to automatically reject candidates?",
        answer:
          "No. We build systems that organise applications, remove scheduling friction and surface structured notes so human reviewers make every hiring call.",
      },
      {
        question: "Can department leads review only their own open role?",
        answer:
          "Yes — role-based permissions ensure interviewers see only the candidates and fields relevant to their requisition.",
      },
      {
        question: "Does it connect to our website’s careers page?",
        answer:
          "Yes. Open roles can publish directly from the ATS to your website and route submitted applications straight into the board.",
      },
    ],
    adjacentSlug: "company-dashboards",
  },
  {
    number: "17",
    slug: "company-dashboards",
    name: "Company Dashboards",
    familyId: "business-systems-and-dashboards",
    headline: "One Monday meeting. Three different questions.",
    italicWord: "Three",
    promise:
      "Give Sales, Operations and Leadership one shared source of truth — where each view answers its actual Monday decision and drills straight into the underlying records.",
    shortDesc:
      "Data mapping, shared KPI definitions, role-tailored views, drill-down records and scheduled refresh cadence.",
    previewLine:
      "Switch between Sales, Operations and Leadership views on one fictional company dataset and drill into late orders.",
    ctaLabel: "Plan my company dashboard",
    contactCategory: "software",
    keywords: [
      "company dashboard",
      "dashboard",
      "dashboards",
      "kpi",
      "analytics",
      "reporting",
      "leadership",
      "operations",
      "sales",
      "executive",
    ],
    heroImage: "/images/dash-verification.webp",
    heroAlt:
      "Anonymised production Operations & Verification dashboard showing case status pipeline, company progress bars and MIS billing controls",
    heroCaption:
      "Real operations dashboard build (client company names and case counts blurred for confidentiality) — live status tracking and one-click MIS exports.",
    detailImage: "/images/det-server-monitor.webp",
    detailAlt:
      "Kraft shipping carton with citron stockroom tag beside carbonless receipt pad",
    detailCaption:
      "Detail frame — every headline KPI links back to real operational records so questions get resolved in the meeting.",
    deliverableImage: "/images/det-crm-sales.webp",
    deliverableAlt:
      "Technician's neatly ruled paper checklist with sticky flags on an ultramarine surface",
    deliverableCaption:
      "Deliverable — live role-scoped web dashboard with clear units, date ranges and last-refreshed timestamps.",
    suitsWho: [
      "Founders spending Sunday evening stitching together four CSV exports before the Monday stand-up.",
      "Operations and sales leads arguing over whose spreadsheet has the right order count.",
      "Businesses that want crisp, decision-focused dashboards instead of thirty unread charts.",
    ],
    scopeItems: [
      {
        title: "Data source mapping",
        detail:
          "Connect your CRM, orders, inventory and accounting exports into one reconciled reporting layer.",
      },
      {
        title: "Agreed KPI definitions",
        detail:
          "Document exact formulas, date windows and units so ‘active order’ or ‘margin’ means the same thing to everyone.",
      },
      {
        title: "Role views & record drill-down",
        detail:
          "Tailor Sales, Operations and Leadership screens so clicking any exception opens the exact underlying records and owners.",
      },
      {
        title: "Access & refresh cadence",
        detail:
          "Visible data-freshness timestamps, role permissions and scheduled exports.",
      },
    ],
    faqs: [
      {
        question: "What if our data still lives in multiple tools and spreadsheets?",
        answer:
          "That is normal. We start by mapping where each authoritative figure lives and building clean automated syncs before designing the interface.",
      },
      {
        question: "Why include underlying records instead of just big KPI cards?",
        answer:
          "A red number without a list of who owns the problem just creates another meeting. Clicking ‘4 late orders’ immediately shows the four order IDs and owners.",
      },
      {
        question: "Can we view the dashboard cleanly on a phone?",
        answer:
          "Yes — every key summary and exception list is engineered for readable mobile inspection as well as conference-room screens.",
      },
    ],
    adjacentSlug: "sales-purchase-tracking",
  },
  {
    number: "18",
    slug: "sales-purchase-tracking",
    name: "Sales, Purchase & Record-Tracking Dashboards",
    familyId: "business-systems-and-dashboards",
    headline: "Follow a carton from delivery to sale.",
    italicWord: "carton",
    promise:
      "Track purchase receipts, stock on hand and sales entries in one clean ledger — where every number links back to its source document, party and date.",
    shortDesc:
      "Purchase orders, sales entries, stock movement ledgers, reconciliation, document history and exports.",
    previewLine:
      "Receive 24 cartons, sell 6, verify 18 on hand and inspect either entry’s source document — then reset.",
    ctaLabel: "Build my tracking dashboard",
    contactCategory: "software",
    keywords: [
      "sales",
      "purchase",
      "stock",
      "inventory",
      "tracking",
      "ledger",
      "dashboard",
      "dashboards",
      "cartons",
      "reconciliation",
      "records",
    ],
    heroImage: "/images/svc-sales-purchase.webp",
    heroAlt:
      "Close-up of a kraft corrugated shipping carton tagged with a bright citron stockroom label beside a carbonless receipt pad and barcode scanner",
    heroCaption:
      "Studio concept — tying physical stockroom labels and carbon-copy delivery slips directly into a live stock ledger.",
    detailImage: "/images/det-inventory-shelf.webp",
    detailAlt:
      "Orange-stained market pop-up paper receipt resting on ivory board with blood orange peel",
    detailCaption:
      "Detail frame — preserving source party, slip reference and date on every stock movement.",
    deliverableImage: "/images/det-packaging-box.webp",
    deliverableAlt:
      "Sunlit conference table with ceramic espresso cups and open ledger books",
    deliverableCaption:
      "Deliverable — phone-ready ledger for stockroom receiving, daily sales logging and accountant-ready CSV exports.",
    suitsWho: [
      "Beverage, retail, wholesale and distribution teams reconciling stockroom shelves against paper invoices.",
      "Shopkeepers and ops managers who want to record a delivery or sale on a phone in fifteen seconds.",
      "Founders needing clean monthly purchase-vs-sales reconciliation without complex ERP overhead.",
    ],
    scopeItems: [
      {
        title: "Purchase orders & receiving",
        detail:
          "Log incoming cartons against supplier delivery notes, batch references and unit costs.",
      },
      {
        title: "Sales & dispatch entries",
        detail:
          "Record retail, pop-up or wholesale outflows with immediate stock-on-hand recalculation.",
      },
      {
        title: "Movement history & reconciliation",
        detail:
          "Append-only movement ledger so adjustments are transparent and every entry opens its source document.",
      },
      {
        title: "Clean exports & permissions",
        detail:
          "Filter by SKU, party or date range and export reconciled sheets for bookkeeping.",
      },
    ],
    faqs: [
      {
        question: "Can stockroom staff log deliveries on their phones?",
        answer:
          "Yes — the entry flow is designed for fast, large-target mobile use right beside the loading bay or counter.",
      },
      {
        question: "What happens if someone enters the wrong carton count?",
        answer:
          "Instead of silently overwriting history, the ledger records a clear adjustment entry with reason and timestamp so reconciliation stays honest.",
      },
      {
        question: "Can this feed into our wider Company Dashboard?",
        answer:
          "Yes. Stock on hand, low-stock alerts and daily gross sales flow directly into your leadership and operations views.",
      },
    ],
    adjacentSlug: "barter-influencer-marketing",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getFamilyById(id: FamilyId): ServiceFamily {
  const family = SERVICE_FAMILIES.find((f) => f.id === id);
  if (!family) {
    throw new Error(`Unknown family id: ${id}`);
  }
  return family;
}

export function getServicesByFamily(familyId: FamilyId): ServiceItem[] {
  return SERVICES.filter((s) => s.familyId === familyId);
}
