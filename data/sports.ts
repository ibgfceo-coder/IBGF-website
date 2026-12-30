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
  readonly detailParagraphs?: ReadonlyArray<string>;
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
      "Beach volleyball is a team sport played by two teams of two players on a sand court divided by a net.",
    detailParagraphs: [
      "Beach volleyball is a team sport played by two teams of two players on a sand court divided by a net, and has featured as an Olympic discipline since 1996.",
      "The object of the game is to send the ball over the net and ground it on the opponent’s court while preventing the opponent from doing the same. Play begins with a serve from behind the rear boundary and continues through controlled rallies until the ball touches the sand, goes out of play, or cannot be returned cleanly.",
    ],
  },
  {
    id: "beach-football",
    indexLabel: "02",
    name: "Beach Football",
    category: "sand",
    label: "SAND & TEAM",
    image: "/images/sports/beach-football.webp",
    alt: "Young athletes playing beach football on a sandy pitch beside the sea",
    description: "Creativity on the sand. Teamwork at its most expressive.",
    detail:
      "Beach football, also known as beach soccer, adapts association football to a sandy coastal playing surface.",
    detailParagraphs: [
      "Beach football, also known as beach soccer, is a coastal variant of association football played on soft sand. Built on a long tradition of informal shoreline play, the sport has grown rapidly in popularity around the world.",
      "The shifting, irregular sand surface rewards close ball control, agility, creative improvisation and accurate shooting toward goal, giving matches a distinctive, fast-paced rhythm.",
    ],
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
    description: "Quick decisions, aerial skill and a new rhythm on the sand.",
    detail:
      "Beach handball brings fast passing, athletic movement and creative scoring to a coastal sand court.",
    detailParagraphs: [
      "Beach handball is a team sport adapted from indoor handball, played on sand rather than inside a sports hall. Two teams pass and move the ball toward the opposing goal while defending their own shooting area.",
      "Matches are typically contested in short sets with tie-break formats when scores are level, and the sand format is well known for encouraging agile teamwork and creative aerial finishes. Confirmed match formats and scoring rules follow official IBGF event regulations.",
    ],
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
      "Beach tennis blends the shoreline setting of beach volleyball with the volley speed of racquet sport.",
    detailParagraphs: [
      "Beach tennis merges elements of beach volleyball and tennis on a sand court divided by a raised net.",
      "Players compete with paddles or racquets and a slightly depressurised tennis ball, producing crisp volleys, quick reflexes and energetic rallies across the shoreline. Official court dimensions and equipment standards follow confirmed event regulations.",
    ],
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
      "Beach wrestling is a competitive sand-based grappling sport built on balance, throws and positional control.",
    detailParagraphs: [
      "Beach wrestling is a competitive combat sport grounded in standing grappling, balance, throws and takedowns on a sand surface.",
      "Two competitors face off in a fair physical contest to gain and maintain superior position under structured sporting rules. Weight divisions, bout durations and technical standards await confirmed IBGF competition regulations.",
    ],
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
      "Beach kabaddi adapts the high-energy contact team sport of kabaddi to a sandy coastal court.",
    detailParagraphs: [
      "Beach kabaddi brings the traditional contact team sport of kabaddi to a sand court. On offence, a single raider enters the opposing half to tag defenders and return safely across the centre line without being tackled.",
      "Defending teams earn points by coordinating stops and tackles, combining agility, breath control and team tactics. Team sizes and beach-specific scoring formats are confirmed separately under IBGF competition rules.",
    ],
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
      "Beach archery brings calm focus, consistent form and target accuracy to a coastal venue.",
    detailParagraphs: [
      "Beach archery adapts target archery to an open coastal environment where athletes align posture, eye dominance and a smooth, repeatable release for consistent arrow flight.",
      "Any coastal archery programme requires a designated range, qualified technical oversight and strict safety zones aligned with confirmed event regulations.",
    ],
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
      "Beach cricket adapts the bat-and-ball format of cricket for energetic shoreline competition.",
    detailParagraphs: [
      "Beach cricket brings bat-and-ball competition to the sand, with teams taking turns to bat and score runs while the opposing side bowls and fields around the shoreline.",
      "Because soft sand changes bounce, running speed and fielding angles, team sizes, pitch lengths and innings formats are confirmed specifically for each beach event rather than following grass-field dimensions.",
    ],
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
      "Beach rugby adapts rugby’s teamwork, passing and open running play to a compact sand pitch.",
    detailParagraphs: [
      "Beach rugby translates the team spirit, handling skill and open running play of rugby onto a coastal sand pitch.",
      "Soft sand encourages quick ball movement, compact team coordination and high-tempo phases that differ from traditional grass-field codes. Specific match formats and contact rules await confirmed IBGF competition regulations.",
    ],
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
  {
    id: "kurash",
    indexLabel: "32",
    name: "Kurash",
    category: "traditional",
    label: "TRADITIONAL & COMBAT",
    image: "/images/sports/kurash.webp",
    alt: "Two Kurash athletes competing in traditional upright jacket wrestling",
    description:
      "Upright traditional jacket wrestling built on balance, technique and respect.",
    detail:
      "Kurash is a traditional upright wrestling discipline with deep roots in Central Asian sporting heritage.",
    detailParagraphs: [
      "Kurash is a traditional upright jacket-wrestling discipline with a long sporting heritage rooted in Central Asia and practised internationally today.",
      "Athletes compete standing, aiming for clean throws through balance, leverage and mutual respect. Any coastal or festival competition format is subject to confirmed IBGF event rules.",
    ],
  },
  {
    id: "bodybuilding-competitions",
    indexLabel: "33",
    name: "Bodybuilding Competitions",
    category: "traditional",
    label: "STRENGTH & PHYSIQUE",
    image: "/images/sports/bodybuilding-competitions.webp",
    alt: "Athletes presenting physique conditioning on stage at a bodybuilding competition",
    description:
      "Athletic conditioning, symmetry and stage presentation in a beach festival setting.",
    detail:
      "Bodybuilding competitions showcase athletic physique conditioning and strength training alongside beach festival events.",
    detailParagraphs: [
      "Bodybuilding competitions bring physique conditioning, athletic symmetry and stage presentation into a vibrant beach festival environment.",
      "Sand training and coastal conditioning add a distinctive backdrop to festival showcases. Official competition categories, judging criteria and entry standards await federation confirmation.",
    ],
  },
];

/**
 * Ordered IDs of the 11 detailed sports featured in the visible "About Beach Games"
 * section, derived directly from the shared SPORTS dataset to prevent duplicate copy.
 */
export const ABOUT_BEACH_GAME_IDS: ReadonlyArray<string> = [
  "beach-volleyball",
  "beach-football",
  "beach-handball",
  "beach-rugby",
  "beach-tennis",
  "beach-kabaddi",
  "beach-wrestling",
  "beach-archery",
  "beach-cricket",
  "kurash",
  "bodybuilding-competitions",
];

const SPORTS_BY_ID = new Map(SPORTS.map((sport) => [sport.id, sport]));

export const ABOUT_BEACH_GAMES: ReadonlyArray<SportItem> =
  ABOUT_BEACH_GAME_IDS.map((id) => SPORTS_BY_ID.get(id)).filter(
    (sport): sport is SportItem => Boolean(sport),
  );

/**
 * Extended "Complete list of Sports" reference list supplied by client for the
 * dedicated /about page (deduplicated second "Cricket" entry and normalized
 * capitalization of "Skeleton"; original names preserved without prepending "Beach").
 */
export const COMPLETE_SPORTS_LIST: ReadonlyArray<string> = [
  "Aquatics",
  "Archery",
  "Athletics",
  "Badminton",
  "Basketball",
  "Boxing (amateur)",
  "Canoeing",
  "Biathlon",
  "Bobsleigh",
  "Skeleton",
  "American football",
  "Auto racing",
  "Bandy",
  "Baseball and softball",
  "Basque pelota",
  "Billiard sports",
  "Subaquatiques (CMAS)",
  "Water skiing",
  "Wrestling",
  "Cricket",
  "Cycling",
  "Equestrianism",
  "Fencing",
  "Football",
  "Golf",
  "Gymnastics",
  "Carom",
  "Pool",
  "Snooker",
  "Boules sports",
  "Bocce",
  "Bowls",
  "Boule Lyonnaise",
  "Pétanque",
  "Bowling",
  "Bridge",
  "Cheerleading",
  "Chess",
  "Squash",
  "Handball",
  "Hockey",
  "Judo",
  "Modern Pentathlon",
  "Rowing",
  "Rugby Union",
  "Sailing",
  "DanceSport",
  "Draughts",
  "Floorball",
  "Flying disc",
  "Korfball",
  "Life saving",
  "Motorcycle sports",
  "Muaythai",
  "Surfing and bodyboarding",
  "Tug-of-war",
  "Sumo",
  "Shooting",
  "Table Tennis",
  "Taekwondo",
  "Tennis",
  "Triathlon",
  "Volleyball and Beach Volleyball",
  "Weightlifting",
  "Netball",
  "Orienteering",
  "Polo",
  "Powerboating",
  "Roller Sports",
  "All winter & Ski mountaineering Games",
  "All Olympic",
  "Non Olympic games",
  "All Deaf and Para Games",
  "All Underwater sports",
  "All Traditional and Cultural Games",
  "All Martial Arts Games & Combat Games",
  "All Master Games",
  "All LGBT (Gay Games)",
];
