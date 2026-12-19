export interface ProcessStage {
  step: string;
  name: string;
  wolvoraDoes: string;
  clientReviews: string;
  handedOver: string;
  artefactTitle: string;
  artefactType: string;
  artefactSummary: string;
  artefactRows: { label: string; value: string; note?: string }[];
}

export interface ProcessTrack {
  id: "campaign" | "build";
  label: string;
  accentColor: string;
  accentInk: string;
  subtitle: string;
  stages: ProcessStage[];
}

export const PROCESS_TRACKS: ProcessTrack[] = [
  {
    id: "campaign",
    label: "Campaign",
    accentColor: "#FF681D",
    accentInk: "#141311",
    subtitle:
      "For influencer seeding, regional launches, store visits, UGC, PR & meme campaigns.",
    stages: [
      {
        step: "01",
        name: "Audience brief",
        wolvoraDoes:
          "Clarify who needs to stop scrolling, the single product truth worth remembering, and where interested people should go next.",
        clientReviews:
          "One-page campaign brief, target persona cues and agreed non-negotiable product facts.",
        handedOver: "Locked Campaign Brief & Channel Map (PDF / shared doc).",
        artefactTitle: "One-Page Audience Brief — Peel Session (Studio concept)",
        artefactType: "Campaign Brief",
        artefactSummary:
          "Shared single-sheet brief aligning brand manager, creators and the inbound enquiry desk.",
        artefactRows: [
          { label: "Audience", value: "Local Saturday morning market-goers & coffee-walk regulars (22–38)." },
          { label: "Single key fact", value: "Small-batch blood orange citrus soda poured cold at Corner Stall 4." },
          { label: "Next step for viewer", value: "Walk in via corner landmark pin or call the pop-up info line." },
          { label: "Commercial scope", value: "Agreed per campaign scope before creator outreach starts." },
        ],
      },
      {
        step: "02",
        name: "Creator shortlist",
        wolvoraDoes:
          "Manually vet creators for audience authenticity, lighting taste, local credibility and comment quality — then negotiate clear terms.",
        clientReviews:
          "Annotated creator roster with rationale, proposed angle per voice and transparent commercial/usage terms.",
        handedOver: "Approved Creator Roster & Signed Deliverable Terms.",
        artefactTitle: "Vetted Shortlist Sheet — 3 Perspectives (Studio concept)",
        artefactType: "Shortlist & Terms",
        artefactSummary:
          "Every shortlisted creator carries a concrete reason for inclusion and locked usage terms.",
        artefactRows: [
          { label: "Rhea K. · Neighbourhood food", value: "Store visit reel + 2 stills", note: "30-day organic repost" },
          { label: "Arjun D. · Run club lead", value: "Post-run cooldown pour story", note: "Location pin + offer slip" },
          { label: "Meera S. · Home kitchen", value: "Barter unboxing + first pour", note: "Delivered pre-Saturday" },
        ],
      },
      {
        step: "03",
        name: "Production proof",
        wolvoraDoes:
          "Coordinate product dispatch, store-visit schedules, shot lists and draft review — checking facts, framing and disclosure.",
        clientReviews:
          "Draft edits, caption proofs (with English review notes for regional languages) and thumbnail crop picks.",
        handedOver: "Approved Draft Register & Locked Caption Sheet.",
        artefactTitle: "Draft & Crop Proof Checklist — PS-104 (Studio concept)",
        artefactType: "Production Proof",
        artefactSummary:
          "Factual accuracy and visual legibility checked 72 hours before launch without sanding off creator voice.",
        artefactRows: [
          { label: "Visual beat (0:00–0:03)", value: "Tight vertical pour over ice — verified readable muted." },
          { label: "Factual check", value: "Saturday 10:00–17:00 hours & street corner landmark confirmed." },
          { label: "Disclosure tag", value: "Clear partnership/barter disclosure positioned above fold." },
        ],
      },
      {
        step: "04",
        name: "Release",
        wolvoraDoes:
          "Sequence teaser, launch-day posts and follow-up stories while verifying tracking links, location pins and inbound enquiry routing.",
        clientReviews:
          "Live launch-day tracker confirming every post, link, pin and enquiry alert is firing cleanly.",
        handedOver: "Live Release Calendar & Active Link/Enquiry Log.",
        artefactTitle: "Launch-Day Release Sequence (Studio concept)",
        artefactType: "Release Calendar",
        artefactSummary:
          "Coordinated publishing order so morning footfall builds smoothly across the day.",
        artefactRows: [
          { label: "Friday 18:00 · Teaser", value: "Barter unboxing & weekend stall pin goes live." },
          { label: "Saturday 09:30 · Lead", value: "Store-visit reel opens with corner sign & chilled pour." },
          { label: "Saturday 10:15 · Inbound", value: "Voice assistant logs PS-104 call & hands off to stall owner." },
        ],
      },
      {
        step: "05",
        name: "Readout",
        wolvoraDoes:
          "Compile reach, saves, shares, comments, enquiries and redemptions by creative angle — plus raw asset archive and usage expiry calendar.",
        clientReviews:
          "Plain-English campaign readout highlighting what worked, what to cut and what to repeat next.",
        handedOver: "Final Readout Deck, Raw Asset Archive & Usage Expiry Schedule.",
        artefactTitle: "Post-Campaign Readout Summary (Studio concept)",
        artefactType: "Campaign Readout",
        artefactSummary:
          "Qualitative audience questions paired cleanly with engagement and attributed enquiries.",
        artefactRows: [
          { label: "Top-performing hook", value: "Tight vertical pour + street landmark outperformed studio still." },
          { label: "Recurring audience question", value: "“Can I order a 6-pack for Monday?” → fed directly into website FAQ." },
          { label: "Asset archive", value: "12 high-res masters + captions filed with usage end dates." },
        ],
      },
    ],
  },
  {
    id: "build",
    label: "Build",
    accentColor: "#2848E8",
    accentInk: "#FFF5E7",
    subtitle:
      "For launch websites, custom internal tools, automations, AI voice callers, CRMs, ATS and dashboards.",
    stages: [
      {
        step: "01",
        name: "Workflow map",
        wolvoraDoes:
          "Audit existing spreadsheets, forms, phone handoffs and team roles to map the exact data model and edge cases before coding.",
        clientReviews:
          "Visual workflow diagram, field schema, role permission matrix and agreed first-release scope.",
        handedOver: "Signed-off Workflow Map & Data Dictionary.",
        artefactTitle: "Enquiry-to-Stock Workflow Map (Studio concept)",
        artefactType: "System Blueprint",
        artefactSummary:
          "Tracing every trigger, duplicate rule, owner handoff and exception state on one page.",
        artefactRows: [
          { label: "Entry points", value: "Web project brief + Inbound AI voice call + Counter manual log." },
          { label: "Duplicate protection", value: "Match on phone/email + 24h window → append note, never clone." },
          { label: "Human escalation", value: "Off-script or wholesale quote → priority amber flag to owner." },
        ],
      },
      {
        step: "02",
        name: "Clickable prototype",
        wolvoraDoes:
          "Build interactive HTML/UI screens using your real terminology, sample records and phone/desktop viewports so the team can test the feel early.",
        clientReviews:
          "Clickable prototype tested against real daily tasks (e.g. approving a request or logging 24 cartons on a phone).",
        handedOver: "Approved Interactive Prototype & Component Spec.",
        artefactTitle: "Interactive Prototype Review Notes (Studio concept)",
        artefactType: "Clickable Prototype",
        artefactSummary:
          "Catching friction before database engineering starts — tested at 360px and desktop.",
        artefactRows: [
          { label: "Stockroom phone test", value: "Enlarged carton +/- controls to 48px touch targets." },
          { label: "CRM card check", value: "Moved ‘Next follow-up date’ above notes so overdue items pop." },
          { label: "Voice transcript view", value: "Split caller words vs structured fields side by side." },
        ],
      },
      {
        step: "03",
        name: "Implementation",
        wolvoraDoes:
          "Engineer the front end, data layer, integrations, error handling and accessible UI — sharing working staging builds regularly.",
        clientReviews:
          "Live staging URL populated with representative sample records and real form/webhook flows.",
        handedOver: "Staging Environment, Integration Tests & Migration Dry-Run.",
        artefactTitle: "Staging Build & Integration Checklist (Studio concept)",
        artefactType: "Engineering Milestone",
        artefactSummary:
          "Transparent build verification across responsive layouts, permissions and failure states.",
        artefactRows: [
          { label: "Auth & roles", value: "Requester vs Manager permissions verified on every endpoint." },
          { label: "Resilience", value: "Form preserves typed copy on error; webhook retries 3x cleanly." },
          { label: "Performance", value: "Responsive WebP imagery, explicit dimensions, zero layout shift." },
        ],
      },
      {
        step: "04",
        name: "Acceptance checks",
        wolvoraDoes:
          "Walk through every critical user path end to end across phones, tablets and desktops, checking keyboard access, slow networks and edge cases.",
        clientReviews:
          "Joint sign-off checklist running real scenarios with your team before switching traffic.",
        handedOver: "Signed QA & Accessibility Acceptance Report.",
        artefactTitle: "End-to-End Acceptance Matrix (Studio concept)",
        artefactType: "QA & Launch Check",
        artefactSummary:
          "Real-world tasks verified before go-live — never ‘works on my laptop’.",
        artefactRows: [
          { label: "Viewports", value: "360px, 390px, 768px & wide desktop checked at 100% and 200% zoom." },
          { label: "Keyboard & motion", value: "Full Tab/Escape navigation + reduced-motion parity verified." },
          { label: "Data integrity", value: "Stock received (24) − sold (6) = 18 verified with source drill-down." },
        ],
      },
      {
        step: "05",
        name: "Handover",
        wolvoraDoes:
          "Deploy to production (Vercel, Hostinger or your infrastructure), migrate historical records, train your team and leave plain-English runbooks.",
        clientReviews:
          "Recorded walkthrough, admin access confirmation and optional ongoing maintenance cadence.",
        handedOver: "Production Deployment, Source Repository & Team Runbook.",
        artefactTitle: "Handover & Operations Kit (Studio concept)",
        artefactType: "Production Handover",
        artefactSummary:
          "Everything your team needs to own, edit and monitor the system calmly from day one.",
        artefactRows: [
          { label: "Code & content", value: "Full Git repo access + structured content schema for quick edits." },
          { label: "Monitoring", value: "Uptime checks, backup timestamp log and clear escalation contact." },
          { label: "Timelines & pricing", value: "Always scoped transparently to the agreed stages — zero surprises." },
        ],
      },
    ],
  },
];
