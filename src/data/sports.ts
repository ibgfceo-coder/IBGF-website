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

export interface HeroSlide {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly discipline: string;
}

export const HERO_SLIDES: ReadonlyArray<HeroSlide> = [
  {
    id: "hero-volleyball",
    src: "/images/hero.webp",
    alt: "A beach volleyball on the sand beside a competition net",
    discipline: "Beach Volleyball & Sand Sports",
  },
  {
    id: "hero-lifesaving",
    src: "/images/sports/life-saving-sports.webp",
    alt: "Life saving sport athletes sprinting into ocean surf with rescue boards",
    discipline: "Life Saving, Surf Ski & Ocean Racing",
  },
  {
    id: "hero-water",
    src: "/images/water-sports.webp",
    alt: "A surfer riding an ocean wave",
    discipline: "Surfing, Kayaking, Kite & Paddle Sports",
  },
  {
    id: "hero-tennis",
    src: "/images/sports/beach-tennis.webp",
    alt: "Athletes playing beach tennis beside turquoise ocean waves",
    discipline: "Beach Tennis, Handball, Cricket & Hockey",
  },
  {
    id: "hero-dragon",
    src: "/images/sports/dragon-boat-racing.webp",
    alt: "Dragon boat crews racing across sunlit coastal water",
    discipline: "Dragon Boat, Vaa Racing & Traditional Games",
  },
];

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
    image: "/images/sports/beach-handball.webp",
    alt: "Beach handball athlete leaping for an aerial shot on a sand court",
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
    image: "/images/sports/beach-tennis.webp",
    alt: "Beach tennis players rallying across a net beside turquoise surf",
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
    image: "/images/sports/beach-wrestling.webp",
    alt: "Two athletes competing in beach wrestling inside a circular sand ring",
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
    image: "/images/sports/beach-kabaddi.webp",
    alt: "Athletes competing in beach kabaddi on golden coastal sand",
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
    image: "/images/sports/beach-archery.webp",
    alt: "Archer drawing a competition recurve bow toward coastal beach targets",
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
    image: "/images/sports/beach-cricket.webp",
    alt: "Beach cricket batter swinging on a sandy pitch beside turquoise water",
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
    image: "/images/sports/beach-rugby.webp",
    alt: "Beach rugby players sprinting and passing across a sand pitch",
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
    image: "/images/sports/beach-basketball.webp",
    alt: "Athletes playing 3x3 beach basketball on a palm-lined coastal court",
    description: "Teamwork and ball skills in a beachside format.",
    detail:
      "Beach basketball appears in existing IBGF material. Court arrangements, format and programme details are subject to event approval.",
  },
  {
    id: "martial-arts",
    indexLabel: "12",
    name: "Martial Arts",
    category: "traditional",
    label: "TRADITIONAL & COMBAT",
    image: "/images/sports/martial-arts.webp",
    alt: "Martial artists practicing disciplined grappling and stances on coastal sand",
    description: "Discipline, skill and respect, brought to the beach.",
    detail:
      "Existing IBGF material includes beach judo, karate, boxing and combat jujitsu. Discipline-specific rules and qualified supervision are required for approved programmes.",
  },
  {
    id: "life-saving-sports",
    indexLabel: "13",
    name: "Life Saving Sports",
    category: "water",
    label: "WATER & ADVENTURE",
    image: "/images/sports/life-saving-sports.webp",
    alt: "Coastal lifesaving sport athletes running into ocean surf with rescue boards",
    description:
      "Rescue skill, endurance and water safety united in coastal competition.",
    detail:
      "Life saving sports showcase surf rescue, board, swim and beach relay disciplines. Technical rules, safety oversight and event eligibility await programme confirmation.",
  },
  {
    id: "surf-ski",
    indexLabel: "14",
    name: "Surf Ski",
    category: "water",
    label: "WATER & ADVENTURE",
    image: "/images/sports/surf-ski.webp",
    alt: "Surf ski athletes paddling sleek racing surf skis across turquoise ocean swells",
    description:
      "High-speed ocean paddling across swells, bays and open coastlines.",
    detail:
      "Surf ski racing tests endurance and wave-riding craft across coastal and open-water courses. Distances, safety craft and race formats are subject to event confirmation.",
  },
  {
    id: "beach-sprint",
    indexLabel: "15",
    name: "Beach Sprint",
    category: "sand",
    label: "SAND & SPEED",
    image: "/images/sports/beach-sprint.webp",
    alt: "Sprinters launching explosively out of a beach sprint start on golden sand",
    description:
      "Explosive speed on the shoreline connecting sand starts and water transitions.",
    detail:
      "Beach sprint formats combine short-course sand acceleration with coastal relay or water-entry transitions, subject to approved competition rules.",
  },
  {
    id: "open-water-swimming",
    indexLabel: "16",
    name: "Open Water Swimming",
    category: "water",
    label: "WATER & ADVENTURE",
    image: "/images/sports/open-water-swimming.webp",
    alt: "Open water swimmers swimming freestyle side by side in clear blue coastal sea",
    description:
      "Endurance swimming across seas, rivers, lakes and backwaters.",
    detail:
      "Open water swimming brings distance and relay events to natural water bodies, subject to water-quality testing, course safety and programme approval.",
  },
  {
    id: "surf-board-race",
    indexLabel: "17",
    name: "Surf Board Race",
    category: "water",
    label: "WATER & ADVENTURE",
    image: "/images/sports/surf-board-race.webp",
    alt: "Athletes paddling prone racing surfboards across turquoise surf waves",
    description:
      "Prone and knee paddling through surf breaks and coastal buoys.",
    detail:
      "Surf board racing challenges athletes across wave zones and open turns. Equipment specifications and race categories await confirmation.",
  },
  {
    id: "vaa-racing",
    indexLabel: "18",
    name: "Vaa Racing",
    category: "water",
    label: "WATER & ADVENTURE",
    image: "/images/sports/vaa-racing.webp",
    alt: "Outrigger canoe crew paddling a Vaa racing canoe across turquoise water",
    description:
      "Outrigger canoe heritage powered by rhythm, balance and crew unity.",
    detail:
      "Va'a outrigger racing connects coastal paddling heritage with sprint and distance courses across oceans, rivers and backwaters, subject to programme confirmation.",
  },
  {
    id: "sea-kayaking",
    indexLabel: "19",
    name: "Sea Kayaking",
    category: "water",
    label: "WATER & ADVENTURE",
    image: "/images/sports/sea-kayaking.webp",
    alt: "Sea kayakers paddling touring kayaks along clear coastal bay waters",
    description:
      "Coastal touring and marathon craft built for distance and open waters.",
    detail:
      "Sea kayaking brings navigation, endurance and team or solo racing to coastlines, estuaries and lakes under approved safety arrangements.",
  },
  {
    id: "kayak-surfing",
    indexLabel: "20",
    name: "Kayak Surfing",
    category: "water",
    label: "WATER & ADVENTURE",
    image: "/images/sports/kayak-surfing.webp",
    alt: "Athlete carving inside a curling turquoise ocean wave in a surf kayak",
    description:
      "Carving ocean waves with paddle agility and surf-zone precision.",
    detail:
      "Kayak surfing adapts wave riding to surf-specific kayaks, with heat formats and safety protocols subject to programme approval.",
  },
  {
    id: "kite-surfing",
    indexLabel: "21",
    name: "Kite Surfing",
    category: "water",
    label: "WATER & ADVENTURE",
    image: "/images/sports/kite-surfing.webp",
    alt: "Kite surfers riding across turquoise ocean waves under colorful kites",
    description:
      "Wind-powered speed, aerial control and dynamic coastal racing.",
    detail:
      "Kite surfing blends wind-sport racing and freestyle expression across suitable coastal venues, subject to wind-corridor safety and federation rules.",
  },
  {
    id: "dragon-boat-racing",
    indexLabel: "22",
    name: "Dragon Boat Racing",
    category: "water",
    label: "WATER & ADVENTURE",
    image: "/images/sports/dragon-boat-racing.webp",
    alt: "Two dragon boats with synchronized crews racing across calm coastal bay water",
    description:
      "Synchronised crew power across rivers, lakes, backwaters and shorelines.",
    detail:
      "Dragon boat racing unites large paddling crews in sprint and distance races across calm and coastal waterways, subject to event programme confirmation.",
  },
  {
    id: "stand-up-paddling",
    indexLabel: "23",
    name: "Stand Up Paddling",
    category: "water",
    label: "WATER & ADVENTURE",
    image: "/images/sports/stand-up-paddling.webp",
    alt: "Stand-up paddleboard athletes racing side by side across turquoise ocean water",
    description:
      "Balance, endurance and technical turns on ocean swells and flat water.",
    detail:
      "Stand up paddling spans sprint, technical and long-distance racing across beaches, rivers, lakes and ponds, subject to confirmed event formats.",
  },
  {
    id: "coastal-rowing",
    indexLabel: "24",
    name: "Coastal Rowing",
    category: "water",
    label: "WATER & ADVENTURE",
    image: "/images/sports/coastal-rowing.webp",
    alt: "Coastal rowing athletes sculling wide-beam shells through turquoise ocean swells",
    description:
      "Beach-launched sculling and endurance rowing through open swells.",
    detail:
      "Coastal rowing combines shoreline starts, buoy turns and rough-water crew stamina, subject to approved boat classes and venue conditions.",
  },
  {
    id: "waveski-racing",
    indexLabel: "25",
    name: "Waveski Racing",
    category: "water",
    label: "WATER & ADVENTURE",
    image: "/images/sports/waveski-racing.webp",
    alt: "Waveski athlete carving across a sunlit ocean wave face with a paddle",
    description:
      "Seated paddle surfing built for speed and sharp manoeuvres in the break.",
    detail:
      "Waveski racing pairs paddle propulsion with surf-zone manoeuvres. Judging criteria and safety standards await programme confirmation.",
  },
  {
    id: "motor-boat-racing",
    indexLabel: "26",
    name: "Motor Boat Racing",
    category: "water",
    label: "WATER & MOTORSPORT",
    image: "/images/sports/motor-boat-racing.webp",
    alt: "Sleek offshore racing powerboats speeding across bright blue coastal sea water",
    description:
      "High-precision marine racing across designated coastal and inland circuits.",
    detail:
      "Motor boat racing requires strict marine safety corridors, environmental compliance, licensing and regulatory permissions prior to any confirmed programme.",
  },
  {
    id: "darts",
    indexLabel: "27",
    name: "Darts",
    category: "traditional",
    label: "PRECISION & TRADITION",
    image: "/images/sports/darts.webp",
    alt: "Athlete throwing a dart toward a sisal dartboard in a coastal pavilion",
    description:
      "Steady focus and precision play for beachside festival arenas and clubs.",
    detail:
      "Darts expands community, club and festival participation alongside shoreline competition, with event formats awaiting programme confirmation.",
  },
  {
    id: "lagori",
    indexLabel: "28",
    name: "Lagori",
    category: "traditional",
    label: "TRADITIONAL & HERITAGE",
    image: "/images/sports/lagori.webp",
    alt: "Athletes playing Lagori with stacked flat stones on golden coastal sand",
    description:
      "Heritage team agility, aim and strategy reimagined on sand and grounds.",
    detail:
      "Lagori celebrates traditional team sport heritage across sand courts and open grounds, with standardised rules subject to federation confirmation.",
  },
  {
    id: "traditional-sports",
    indexLabel: "29",
    name: "Traditional Sports",
    category: "traditional",
    label: "TRADITIONAL & HERITAGE",
    image: "/images/sports/traditional-sports.webp",
    alt: "Teams competing in traditional coastal tug-of-war on golden shoreline sand",
    description:
      "Regional sporting heritage connecting local culture with shared competition.",
    detail:
      "Traditional sports showcase cultural games from coastal and inland communities worldwide, with recognised disciplines and rules subject to IBGF programme approval.",
  },
  {
    id: "beach-hockey",
    indexLabel: "30",
    name: "Beach Hockey",
    category: "sand",
    label: "SAND & TEAM",
    image: "/images/sports/beach-hockey.webp",
    alt: "Barefoot athletes playing 5-a-side beach hockey on a sand pitch beside the sea",
    description:
      "Fast stickwork, compact pitches and high-tempo coastal team play.",
    detail:
      "Beach hockey adapts field hockey skills to sand pitches and waterfront venues, with pitch dimensions and event formats awaiting confirmation.",
  },
  {
    id: "yoga",
    indexLabel: "31",
    name: "Yoga",
    category: "traditional",
    label: "WELLNESS & MINDFULNESS",
    image: "/images/sports/yoga.webp",
    alt: "Athletes practicing Warrior II beach yoga poses beside calm morning waves",
    description:
      "Breath, balance and mindful movement along shorelines, lakes and grounds.",
    detail:
      "Yoga programmes support athlete wellbeing, community participation and coastal wellness gatherings across beaches, riversides and open grounds.",
  },
];
