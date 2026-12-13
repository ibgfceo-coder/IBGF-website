export type SportCategory = "sand" | "water" | "traditional";

export type SportFilter = "all" | SportCategory;

export interface SportItem {
  readonly id: string;
  readonly indexLabel: string;
  readonly name: string;
  readonly category: SportCategory;
  readonly label: string;
  readonly image?: string;
  readonly alt?: string;
  readonly symbol?: string;
  readonly description: string;
  readonly detail: string;
}

export const SPORT_FILTERS: ReadonlyArray<{
  readonly value: SportFilter;
  readonly label: string;
}> = [
  { value: "all", label: "All beach sports" },
  { value: "sand", label: "Sand & team" },
  { value: "water", label: "Water & adventure" },
  { value: "traditional", label: "Traditional & combat" },
];

export const SPORTS: ReadonlyArray<SportItem> = [
  {
    id: "beach-volleyball",
    indexLabel: "01",
    name: "Beach Volleyball",
    category: "sand",
    label: "SAND & TEAM",
    image: "/images/volleyball.webp",
    alt: "A volleyball on a sand court",
    description:
      "Fast rallies. Shared ambition. A game that captures the energy of the beach.",
    detail:
      "A team sport played across a net on a sand court. Explore participation, coaching and competition enquiries through IBGF.",
  },
  {
    id: "beach-football",
    indexLabel: "02",
    name: "Beach Football",
    category: "sand",
    label: "SAND & TEAM",
    image: "/images/coast.webp",
    alt: "A palm-lined sandy beach beside the ocean",
    description: "Creativity on the sand. Teamwork at its most expressive.",
    detail:
      "Football adapted to the sand, combining technique, teamwork and a coastal setting. Event formats and participation criteria will be provided for confirmed competitions.",
  },
  {
    id: "surfing-paddle-sports",
    indexLabel: "03",
    name: "Surfing & Paddle Sports",
    category: "water",
    label: "WATER & ADVENTURE",
    image: "/images/water-sports.webp",
    alt: "A surfer on an ocean wave",
    description:
      "Find a new perspective where sporting adventure meets the ocean.",
    detail:
      "Proposed water sport pathways include surfing, kayaking, canoeing and stand-up paddleboarding, subject to suitable conditions, safety requirements and programme approval.",
  },
  {
    id: "beach-handball",
    indexLabel: "04",
    name: "Beach Handball",
    category: "sand",
    label: "SAND & TEAM",
    symbol: "04",
    description:
      "Quick decisions, aerial skill and a new rhythm on the sand.",
    detail:
      "A beach adaptation of handball. Ask about future opportunities for teams, technical officials and event organisers.",
  },
  {
    id: "beach-tennis",
    indexLabel: "05",
    name: "Beach Tennis",
    category: "sand",
    label: "SAND & TEAM",
    symbol: "05",
    description:
      "Racquet skill and fast exchanges with the shoreline as your backdrop.",
    detail:
      "Beach tennis brings racquet competition to a sand court. Training formats and event requirements await programme confirmation.",
  },
  {
    id: "beach-wrestling",
    indexLabel: "06",
    name: "Beach Wrestling",
    category: "traditional",
    label: "TRADITIONAL & COMBAT",
    symbol: "06",
    description:
      "Balance, strength and respect in a timeless sporting contest.",
    detail:
      "Sand-based wrestling provides a route for traditional and combat sport participation. Technical rules and eligibility will follow the approved event programme.",
  },
  {
    id: "beach-kabaddi",
    indexLabel: "07",
    name: "Beach Kabaddi",
    category: "traditional",
    label: "TRADITIONAL & COMBAT",
    symbol: "07",
    description: "A traditional team game, reimagined for the shoreline.",
    detail:
      "A beach adaptation of kabaddi connecting traditional sporting culture with sand-based competition.",
  },
  {
    id: "beach-archery",
    indexLabel: "08",
    name: "Beach Archery",
    category: "traditional",
    label: "PRECISION & TRADITION",
    symbol: "08",
    description: "Focus and precision in a distinctive coastal setting.",
    detail:
      "Archery features in the supplied federation sport information. Any coastal programme requires a suitable venue, technical oversight and appropriate safety arrangements.",
  },
  {
    id: "beach-cricket",
    indexLabel: "09",
    name: "Beach Cricket",
    category: "sand",
    label: "SAND & TEAM",
    symbol: "09",
    description: "A familiar team game with a fresh coastal character.",
    detail:
      "A beach adaptation of cricket for community and competitive programmes, with formats to be confirmed for each event.",
  },
  {
    id: "beach-rugby",
    indexLabel: "10",
    name: "Beach Rugby",
    category: "sand",
    label: "SAND & TEAM",
    symbol: "10",
    description: "Team spirit and open play meet the challenge of the sand.",
    detail:
      "Beach rugby appears in the existing IBGF sports offering. Details of future activities require programme confirmation.",
  },
  {
    id: "beach-basketball",
    indexLabel: "11",
    name: "Beach Basketball",
    category: "sand",
    label: "SAND & TEAM",
    symbol: "11",
    description: "Teamwork and ball skills in a beachside format.",
    detail:
      "Beach basketball appears in existing IBGF material. Court arrangements, format and programme details are subject to event approval.",
  },
  {
    id: "beach-martial-arts",
    indexLabel: "12",
    name: "Beach Martial Arts",
    category: "traditional",
    label: "TRADITIONAL & COMBAT",
    symbol: "12",
    description: "Discipline, skill and respect, brought to the beach.",
    detail:
      "Existing IBGF material includes beach judo, karate, boxing and combat jujitsu. Discipline-specific rules and qualified supervision are required for approved programmes.",
  },
];
