export interface BusinessPathway {
  readonly id: string;
  readonly indexLabel: string;
  readonly title: string;
  readonly headline: string;
  readonly intro: string;
  readonly tags: ReadonlyArray<string>;
  readonly clauses: ReadonlyArray<number>;
  readonly scope: string;
}

export const BUSINESS_PATHWAYS: ReadonlyArray<BusinessPathway> = [
  {
    id: "events-leagues-festivals",
    indexLabel: "01",
    title: "Events, leagues & festivals",
    headline: "CREATE THE NEXT BEACH SPORT EXPERIENCE.",
    intro:
      "Explore competitions, leagues and festivals that bring sport together with culture, entertainment and local participation.",
    tags: [
      "Championships & leagues",
      "Club & team formats",
      "Corporate & community sport",
      "Festivals & exhibitions",
      "Ticketing & event logistics",
    ],
    clauses: [1, 2, 3, 4, 5, 6, 7, 15, 17, 18, 26, 54, 55, 64, 65, 66],
    scope:
      "Beach and allied multi-sport events; festivals; professional and semi-professional leagues; clubs and teams; federation support; corporate programmes; traditional and adventure sport; event infrastructure; recreation; expos; logistics; ticketing, accreditation and awards.",
  },
  {
    id: "athletes-education-wellbeing",
    indexLabel: "02",
    title: "Athletes, education & wellbeing",
    headline: "INVEST IN THE PEOPLE BEHIND THE PERFORMANCE.",
    intro:
      "Explore athlete pathways and the knowledge, training and support that make meaningful sporting development possible.",
    tags: [
      "Athlete & talent development",
      "Academies & coaching",
      "Para & inclusive sport",
      "Water safety & lifesaving",
      "Sports science & education",
    ],
    clauses: [8, 9, 10, 11, 12, 13, 14, 16, 20, 33, 34, 45, 47, 48, 67],
    scope:
      "Athlete development and scouting; high-performance centres; coach and official education; para and youth sport; community programmes; water safety; wellness and fitness; sports science; education; research; skills and publications. Accreditation and regulated services require applicable approvals.",
  },
  {
    id: "destinations-infrastructure",
    indexLabel: "03",
    title: "Destinations & infrastructure",
    headline: "TURN A SHORELINE INTO A SPORTING DESTINATION.",
    intro:
      "Connect the beach games experience with tourism, hospitality and venues rooted in the character of a place.",
    tags: [
      "Sports & wellness tourism",
      "Team travel coordination",
      "Beach destination planning",
      "Venues & accommodation",
      "Hospitality & facilities",
    ],
    clauses: [19, 21, 22, 23, 24, 25, 53, 63],
    scope:
      "Water sports; sports, beach, adventure, wellness, cultural and eco-tourism; team travel; destination development; sports and tourism infrastructure; hotels, resorts and food outlets; sports-related property. Permissions and operational availability require confirmation.",
  },
  {
    id: "equipment-retail-trade",
    indexLabel: "04",
    title: "Equipment, retail & trade",
    headline: "BUILD THE SUPPLY SIDE OF BEACH SPORT.",
    intro:
      "Explore product, retail and sourcing opportunities across equipment, apparel and the wider coastal lifestyle economy.",
    tags: [
      "Sports & marine equipment",
      "Apparel & merchandise",
      "Nutrition & wellness products",
      "Retail & e-commerce",
      "Local products & international trade",
    ],
    clauses: [27, 28, 29, 30, 31, 32, 38, 51, 52, 59],
    scope:
      "Sports and beach equipment; marine equipment; apparel, footwear and accessories; fashion and lifestyle; nutrition; physical and online commerce; agriculture linkages and local products; import, export and sourcing. Product and food requirements remain applicable.",
  },
  {
    id: "media-brands-commercial-rights",
    indexLabel: "05",
    title: "Media, brands & commercial rights",
    headline: "GIVE BEACH SPORT A BIGGER STAGE.",
    intro:
      "Explore storytelling, sponsorship and commercial concepts that connect sport with audiences and aligned brands.",
    tags: [
      "Content & broadcasting",
      "Sponsorship & hospitality",
      "Marketing & brand campaigns",
      "Licensing & IP",
      "Franchising & commercial formats",
    ],
    clauses: [39, 40, 41, 42, 43, 44, 69],
    scope:
      "Sports media and publishing; broadcasting and streaming; marketing and advertising; sponsorship, naming, hospitality, merchandise and media rights; intellectual property; franchising and licensing. No rights inventory or rights ownership has yet been verified.",
  },
  {
    id: "technology-innovation",
    indexLabel: "06",
    title: "Technology & innovation",
    headline: "CONNECT EVERY PART OF THE SPORTING EXPERIENCE.",
    intro:
      "Explore digital systems that can support the way sport is organised, experienced and understood.",
    tags: [
      "Registration & scoring",
      "Digital sports platforms",
      "AI & performance analytics",
      "Data & information services",
    ],
    clauses: [35, 36, 37, 68],
    scope:
      "Sports technology; registration, timing, scoring and administration; AI and analytics; websites, apps and digital platforms; lawful sports, tourism, performance and business data services. This prototype does not provide these operational services.",
  },
  {
    id: "partnerships-sustainable-growth",
    indexLabel: "07",
    title: "Partnerships & sustainable growth",
    headline: "GROW THROUGH SHARED AMBITION.",
    intro:
      "Explore collaboration across communities, enterprise and institutions to shape responsible beach sport projects.",
    tags: [
      "MSMEs & entrepreneurship",
      "CSR & coastal sustainability",
      "International collaboration",
      "Public-private projects",
      "Consultancy & business development",
    ],
    clauses: [46, 49, 50, 56, 57, 58, 60, 61, 62, 70],
    scope:
      "Consultancy; employment and entrepreneurship; MSME support; CSR; sustainability and beach cleanliness; international business; strategic and public-private projects; sports business investment and allied activities. Project structures and operating entities need confirmation.",
  },
];
