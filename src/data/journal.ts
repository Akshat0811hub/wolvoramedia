export type JournalCategory = "Creator practice" | "Design" | "Systems";

export interface JournalArticle {
  slug: string;
  title: string;
  category: JournalCategory;
  categoryColor: string;
  categoryInk: string;
  author: string;
  date: string;
  readingTime: string;
  excerpt: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  heroCaption: string;
  relevantServiceSlug: string;
  nextArticleSlug: string;
  interactiveModule: "crop-study" | "brief-template" | "receptionist-handoff";
  sections: {
    heading: string;
    paragraphs: string[];
    callout?: string;
  }[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "which-frame-makes-you-stop",
    title: "Which frame makes you stop?",
    category: "Design",
    categoryColor: "#FFA2BA",
    categoryInk: "#141311",
    author: "Wolvora Editorial Desk",
    date: "Studio concept · Issue 01",
    readingTime: "4 min read",
    excerpt:
      "Three crops from the same Peel Session pour shot — where the eye lands first in each, and why we chose the tight vertical pour over the wide table scene.",
    intro:
      "A photograph that feels generous on a studio monitor can turn invisible inside a 390px phone feed. During our Peel Session studio concept, we tested three crops of the exact same first-pour frame to see where a viewer’s eye lands inside the first half-second.",
    heroImage: "/images/peel-pour-detail.webp",
    heroAlt:
      "Dynamic close-up of sparkling blood-orange citrus soda pouring from a matte guava can into a ribbed glass over ice",
    heroCaption:
      "Master horizontal pour frame before crop testing — wide enough to support street poster, square feed and 9:16 vertical cuts.",
    relevantServiceSlug: "ugc-content",
    nextArticleSlug: "what-belongs-in-a-creator-brief",
    interactiveModule: "crop-study",
    sections: [
      {
        heading: "1. Wide table crop (4:3 poster) — atmosphere first, action second",
        paragraphs:
          [
            "In the full 4:3 frame, the eye scans the sunlit ivory background and table edge before reaching the glass. That breathing room works brilliantly on a printed café poster or desktop hero where someone stands back and takes in the scene.",
            "On a moving social feed, however, the actual pour occupies less than a fifth of the screen. The colour reads warm, but the motion feels far away.",
          ],
      },
      {
        heading: "2. Centred square crop (1:1 feed) — balanced, yet slightly polite",
        paragraphs:
          [
            "Trimming into a centred 1:1 pulls the guava can and ribbed glass into comfortable equilibrium. The eye lands squarely on the midpoint of the pour arc.",
            "It is clean and legible for carousel covers or catalogue grids, yet the symmetry settles the image down — it feels posed rather than caught mid-second.",
          ],
      },
      {
        heading: "3. Tight vertical crop (9:16 reel cover) — the decision we shipped",
        paragraphs:
          [
            "By cropping tightly around the can rim, the glowing blood-orange stream and the splash against the ice cubes, the diagonal arc cuts straight across the vertical screen. The first point of attention becomes physical motion and cold condensation.",
            "We kept the bottom third clear of busy texture so live HTML captions and the Saturday pop-up street tag stay effortless to read without heavy drop shadows.",
          ],
        callout:
          "Studio rule of thumb: shoot wide enough to breathe on desktop, compose the hero action on a tight diagonal so a 9:16 phone crop gains urgency instead of losing context.",
      },
    ],
  },
  {
    slug: "what-belongs-in-a-creator-brief",
    title: "What belongs in a creator brief?",
    category: "Creator practice",
    categoryColor: "#FF681D",
    categoryInk: "#141311",
    author: "Wolvora Creator Practice",
    date: "Studio concept · Issue 02",
    readingTime: "5 min read",
    excerpt:
      "An annotated one-page brief covering objective, key fact, creator freedom, deliverables, usage and review date — plus a blank version you can copy right now.",
    intro:
      "Most creator briefs fail for opposite reasons: either a twelve-slide deck that suffocates the creator’s natural cadence, or a three-line DM that forgets usage rights and review dates. A good brief fits on one printed page and draws a sharp line between what is fixed and what is free.",
    heroImage: "/images/svc-barter.webp",
    heroAlt:
      "Open tangerine mailer box with ivory tissue paper, blank brief card and chilled citrus can on a wooden kitchen counter",
    heroCaption:
      "A one-page brief tucked right beside the product gives creators everything they need without opening four attachments.",
    relevantServiceSlug: "barter-influencer-marketing",
    nextArticleSlug: "what-should-an-ai-receptionist-hand-over",
    interactiveModule: "brief-template",
    sections: [
      {
        heading: "Lock the single fact; leave the sentence structure to the creator",
        paragraphs:
          [
            "When a brand insists on five talking points inside a 25-second reel, every creator ends up rushing like a radio disclaimer. Pick one true, memorable detail — for Peel Session, ‘pressed blood orange poured cold by the cup on Saturday morning’ — and protect it.",
            "Everything around that fact (the greeting, the kitchen table, the pacing, the joke) belongs in the creator-freedom column. That is why their audience trusts them.",
          ],
      },
      {
        heading: "Write deliverables, usage and review dates in plain words",
        paragraphs:
          [
            "Ambiguity creates awkward follow-up emails. Spell out the exact format (one 9:16 reel plus two still frames), whether paid ad whitelisting is included and for how many days, and the exact date the draft lands for factual review.",
            "Use the annotated brief below to see how all six blocks fit cleanly on one sheet — and copy the blank version straight into your next campaign.",
          ],
      },
    ],
  },
  {
    slug: "what-should-an-ai-receptionist-hand-over",
    title: "What should an AI receptionist hand over?",
    category: "Systems",
    categoryColor: "#DFFF59",
    categoryInk: "#141311",
    author: "Wolvora Systems Desk",
    date: "Studio concept · Issue 03",
    readingTime: "5 min read",
    excerpt:
      "Using a fictional Peel Session call transcript to separate the caller’s own words, a structured request and the team’s follow-up task — including one ambiguous answer that belongs to a human.",
    intro:
      "When teams test an inbound AI voice assistant, they usually listen to how natural the voice sounds and forget to inspect what arrives on the team’s desk after the caller hangs up. A fluent voice that dumps a wall of unformatted text into an inbox still leaves someone decoding every call by hand.",
    heroImage: "/images/enquiry-desk-hero.webp",
    heroAlt:
      "Sculptural ultramarine desk telephone beside a guava-pink paper message slip and brass pen on ivory surface",
    heroCaption:
      "Good voice automation separates raw transcript, structured fields and human judgement into three clear layers.",
    relevantServiceSlug: "ai-voice-caller",
    nextArticleSlug: "which-frame-makes-you-stop",
    interactiveModule: "receptionist-handoff",
    sections: [
      {
        heading: "Never throw away the caller’s exact phrasing",
        paragraphs:
          [
            "Summaries are fast to scan, yet subtle nuances hide in the caller’s own words — urgency, tone, dietary questions or an aside about bringing ten friends. Always store the verbatim transcript beside the extracted fields so a team member can verify context in five seconds.",
          ],
      },
      {
        heading: "Know the exact moment to flag a human",
        paragraphs:
          [
            "In the fictional call below, the caller asks where the Saturday stall is (an approved, verifiable fact the assistant answers cleanly) and then asks whether we can set aside ‘a few cases for our studio shoot on Monday — maybe chilled?’",
            "Quantity, wholesale pricing and chilled Monday delivery are not approved pop-up rules. Instead of guessing or inventing a price, the assistant confirms the callback preference, flags the ambiguity clearly in amber and creates a priority task for the stall owner.",
          ],
        callout:
          "Design rule: automate verified answers and structured capture; escalate ambiguity, pricing exceptions and frustration immediately to a human owner.",
      },
    ],
  },
];

export function getJournalArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
