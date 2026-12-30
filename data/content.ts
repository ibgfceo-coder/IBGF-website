export const INTEREST_OPTIONS = [
  "Federation membership",
  "Athlete & coaching development",
  "Host destination",
  "Business partnership",
  "Media & commercial rights",
  "Games updates",
  "General enquiry",
] as const;

export type InterestOption = (typeof INTEREST_OPTIONS)[number];

export const HOST_PILLARS = [
  {
    index: "01",
    title: "Sport meets place",
    description: "Beach competition with a distinctive local identity.",
  },
  {
    index: "02",
    title: "Community at the centre",
    description: "Participation, local enterprise and cultural exchange.",
  },
  {
    index: "03",
    title: "A longer-lasting ambition",
    description:
      "Explore pathways for tourism, skills and coastal stewardship.",
  },
] as const;

export const STRUCTURE_CARDS = [
  {
    eyebrow: "01 / ABOUT IBGF",
    title: "A shared direction",
    description:
      "A home for the federation's mission, leadership, constitution and transparent governance.",
    summary: "Governance information",
    detail:
      "Leadership profiles, the constitution, policies and registration details are awaiting verified documents from IBGF.",
  },
  {
    eyebrow: "02 / MEMBER NETWORK",
    title: "Connected by the coast",
    description:
      "Explore a proposed pathway for national organisations and beach sport communities to connect.",
    summary: "Membership pathway",
    detail:
      "Introduce your organisation • discuss eligibility • provide documentation • federation review. Categories, fees and eligibility need IBGF approval.",
  },
  {
    eyebrow: "03 / PEOPLE & PLANET",
    title: "Progress with purpose",
    description:
      "Make space for inclusive participation, youth development, safer activity and care for our beaches.",
    summary: "Our design priorities",
    detail:
      "Proposed content priorities include accessible sport, safeguarding, water safety, clean beaches and community participation. Formal policies are pending approval.",
  },
] as const;

export const FAQS = [
  {
    question: "How can my organisation connect with IBGF?",
    answer:
      "Choose “Federation membership” in the enquiry form and introduce your organisation. Eligibility and affiliation terms will be shared by the federation.",
  },
  {
    question: "Can a destination propose hosting beach games?",
    answer:
      "Yes, this site includes a hosting enquiry route for tourism bodies, cities, destinations and organisers. Event formats, bids, requirements and dates will need agreement with the federation.",
  },
  {
    question: "What does the business hub include?",
    answer:
      "It covers events, athlete development, destinations, commerce, media, technology and partnerships. Use the enquiry form to connect with our team on any pathway.",
  },
  {
    question: "Where can I find event dates and registration?",
    answer:
      "No verified future calendar has been provided. Confirmed dates, locations, entry criteria and results should be published after official approval.",
  },
] as const;

export const NAV_LINKS = [
  { href: "/#federation", label: "About" },
  { href: "/#sports", label: "Beach sports" },
  { href: "/#games", label: "Games & hosting" },
  { href: "/beach-festival", label: "Beach Festival" },
  { href: "/#business", label: "Business hub" },
] as const;

export const FOOTER_COLUMN_ONE = [
  { href: "/#federation", label: "About IBGF" },
  { href: "/#about-beach-games", label: "About Beach Games" },
  { href: "/#sports", label: "Beach sports" },
  { href: "/#games", label: "Games & hosting" },
] as const;

export const FOOTER_COLUMN_TWO = [
  { href: "/beach-festival", label: "Beach Festival" },
  { href: "/#business", label: "Business hub" },
  { href: "/#structure", label: "Member network" },
  { href: "/#connect", label: "Connect with us" },
] as const;
