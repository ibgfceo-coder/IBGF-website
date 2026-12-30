export type FestivalVideoGroup =
  | "Music & Festival"
  | "Beach Fashion"
  | "Dance Showcase";

export interface FestivalVideoLink {
  readonly id: string;
  readonly indexLabel: string;
  readonly title: string;
  readonly channel: string;
  readonly group: FestivalVideoGroup;
  readonly watchUrl: string;
  readonly thumbnail: string;
}

export const FESTIVAL_VIDEO_GROUPS: ReadonlyArray<
  "all" | FestivalVideoGroup
> = ["all", "Music & Festival", "Beach Fashion", "Dance Showcase"];

/**
 * 21 verified external YouTube links sourced in original order from
 * https://beachgamesfederationofindia.com/beach-festival/
 *
 * These are third-party festival reference uploads (music, fashion, dance),
 * not IBGF-produced footage or evidence of IBGF partnerships.
 * Rendered as visual preview cards linking directly to YouTube with zero
 * embedded YouTube iframes.
 */
export const FESTIVAL_VIDEOS: ReadonlyArray<FestivalVideoLink> = [
  {
    id: "Pj3zqkZROAc",
    indexLabel: "01",
    title: "ULTRA WORLDWIDE 2017 - 4K Aftermovie Yearmix",
    channel: "UMF TV",
    group: "Music & Festival",
    watchUrl: "https://www.youtube.com/watch?v=Pj3zqkZROAc",
    thumbnail: "/images/festival/Pj3zqkZROAc.webp",
  },
  {
    id: "rzLcLFjSTfs",
    indexLabel: "02",
    title: "ULTRA BEACH Costa del Sol 2022 (Official Aftermovie)",
    channel: "UMF TV",
    group: "Music & Festival",
    watchUrl: "https://www.youtube.com/watch?v=rzLcLFjSTfs",
    thumbnail: "/images/festival/rzLcLFjSTfs.webp",
  },
  {
    id: "JzkKfAo81nk",
    indexLabel: "03",
    title:
      "Space Motion - Live @ Radio Intense, Bohemia FIVE Palm Jumeirah, Dubai, UAE / Melodic Techno Mix",
    channel: "Radio Intense",
    group: "Music & Festival",
    watchUrl: "https://www.youtube.com/watch?v=JzkKfAo81nk",
    thumbnail: "/images/festival/JzkKfAo81nk.webp",
  },
  {
    id: "WdMjWg3E_e4",
    indexLabel: "04",
    title:
      "IBIZA SUMMER PARTY ♫ RETRO 90s HIT ELECTRO HOUSE MUSIC №3 #vdjsmile",
    channel: "VDJ Smile Music",
    group: "Music & Festival",
    watchUrl: "https://www.youtube.com/watch?v=WdMjWg3E_e4",
    thumbnail: "/images/festival/WdMjWg3E_e4.webp",
  },
  {
    id: "z3mzvJiUZao",
    indexLabel: "05",
    title: "Haddaway - What Is Love (Moreno J Remix)",
    channel: "Moreno J Remixes",
    group: "Music & Festival",
    watchUrl: "https://www.youtube.com/watch?v=z3mzvJiUZao",
    thumbnail: "/images/festival/z3mzvJiUZao.webp",
  },
  {
    id: "83Wv3I5pLt8",
    indexLabel: "06",
    title: "Azimov - Deep Breath (Original Mix)",
    channel: "AZIMOV",
    group: "Music & Festival",
    watchUrl: "https://www.youtube.com/watch?v=83Wv3I5pLt8",
    thumbnail: "/images/festival/83Wv3I5pLt8.webp",
  },
  {
    id: "X1vIbUmSy8Y",
    indexLabel: "07",
    title:
      "Pakistan’s first ever Fashion Show on Beach - Noor Zafar Khan - Juvaria Abbasi",
    channel: "ETRENDS PK",
    group: "Beach Fashion",
    watchUrl: "https://www.youtube.com/watch?v=X1vIbUmSy8Y",
    thumbnail: "/images/festival/X1vIbUmSy8Y.webp",
  },
  {
    id: "ZA51Ts_AZ84",
    indexLabel: "08",
    title:
      "FASHION SHOW | TROPICAL THEME | CUTE KIDS | RAMP WALK | YASH DANCE ACADEMY",
    channel: "Yash Heda",
    group: "Beach Fashion",
    watchUrl: "https://www.youtube.com/watch?v=ZA51Ts_AZ84",
    thumbnail: "/images/festival/ZA51Ts_AZ84.webp",
  },
  {
    id: "LDFW3yYrbQU",
    indexLabel: "09",
    title: "ETAM 2023 BEACH FASHION SHOW",
    channel: "Way of Fashion",
    group: "Beach Fashion",
    watchUrl: "https://www.youtube.com/watch?v=LDFW3yYrbQU",
    thumbnail: "/images/festival/LDFW3yYrbQU.webp",
  },
  {
    id: "dXao0vKWc0Y",
    indexLabel: "10",
    title: "Evita Swimwear Full Show | New York Swim Week 2023",
    channel: "Alain Moise",
    group: "Beach Fashion",
    watchUrl: "https://www.youtube.com/watch?v=dXao0vKWc0Y",
    thumbnail: "/images/festival/dXao0vKWc0Y.webp",
  },
  {
    id: "WMmHNn77oJI",
    indexLabel: "11",
    title: "OLIVIA LONDON - Miami Swim Week The Shows 2023 | Full Show 4k",
    channel: "FilmsByJosh",
    group: "Beach Fashion",
    watchUrl: "https://www.youtube.com/watch?v=WMmHNn77oJI",
    thumbnail: "/images/festival/WMmHNn77oJI.webp",
  },
  {
    id: "JS9xqJ0zXqk",
    indexLabel: "12",
    title: "LM Swimwear FULL SHOW | Miami Swim Week 2023",
    channel: "Alain Moise",
    group: "Beach Fashion",
    watchUrl: "https://www.youtube.com/watch?v=JS9xqJ0zXqk",
    thumbnail: "/images/festival/JS9xqJ0zXqk.webp",
  },
  {
    id: "t4Q8OhAIXZ4",
    indexLabel: "13",
    title:
      "BROTHERHOOD | CANADA | Dancers Paradise 2018 | [@VIBRVNCY Front Row 4K]",
    channel: "Dancers Paradise",
    group: "Dance Showcase",
    watchUrl: "https://www.youtube.com/watch?v=t4Q8OhAIXZ4",
    thumbnail: "/images/festival/t4Q8OhAIXZ4.webp",
  },
  {
    id: "q_4HCjfxweE",
    indexLabel: "14",
    title:
      "Nachda Punjab Bhangra Academy - First Place Senior Category @ Our Virsa Bhangra Competition 2018",
    channel: "Gabroo Tv",
    group: "Dance Showcase",
    watchUrl: "https://www.youtube.com/watch?v=q_4HCjfxweE",
    thumbnail: "/images/festival/q_4HCjfxweE.webp",
  },
  {
    id: "xriANcfoLKo",
    indexLabel: "15",
    title:
      "Rangla Punjab - First Place Junior Live Category @ Bhangra World Cup 2022",
    channel: "Nachdi Jawani Gore",
    group: "Dance Showcase",
    watchUrl: "https://www.youtube.com/watch?v=xriANcfoLKo",
    thumbnail: "/images/festival/xriANcfoLKo.webp",
  },
  {
    id: "_qvESEhhRyk",
    indexLabel: "16",
    title: "Gabroo Gulab Wargey - First Place at Bruin Bhangra 2023",
    channel: "Gabroo Tv",
    group: "Dance Showcase",
    watchUrl: "https://www.youtube.com/watch?v=_qvESEhhRyk",
    thumbnail: "/images/festival/_qvESEhhRyk.webp",
  },
  {
    id: "mg6-SnUl0A0",
    indexLabel: "17",
    title: "Fik-Shun | FRONTROW | World of Dance Las Vegas 2014 #WODVEGAS",
    channel: "Official World of Dance",
    group: "Dance Showcase",
    watchUrl: "https://www.youtube.com/watch?v=mg6-SnUl0A0",
    thumbnail: "/images/festival/mg6-SnUl0A0.webp",
  },
  {
    id: "5CvwgC-WQlo",
    indexLabel: "18",
    title: "Dytto | FRONTROW | World of Dance Bay Area 2015 #WODBAY2015",
    channel: "Official World of Dance",
    group: "Dance Showcase",
    watchUrl: "https://www.youtube.com/watch?v=5CvwgC-WQlo",
    thumbnail: "/images/festival/5CvwgC-WQlo.webp",
  },
  {
    id: "ardtvdR28SQ",
    indexLabel: "19",
    title: "FAMOUS WEDDING SHOW (FULL) 2022 - Quick Style",
    channel: "TheQuickStyle",
    group: "Dance Showcase",
    watchUrl: "https://www.youtube.com/watch?v=ardtvdR28SQ",
    thumbnail: "/images/festival/ardtvdR28SQ.webp",
  },
  {
    id: "ZD0doCSkBY8",
    indexLabel: "20",
    title:
      "Golden Buzzer: Mayyas' Breathtaking Audition Captivates Sofia Vergara | AGT 2022",
    channel: "America's Got Talent",
    group: "Dance Showcase",
    watchUrl: "https://www.youtube.com/watch?v=ZD0doCSkBY8",
    thumbnail: "/images/festival/ZD0doCSkBY8.webp",
  },
  {
    id: "FFtzqqgE3kA",
    indexLabel: "21",
    title: "Waka Waka Biggest flashmob in the Netherlands",
    channel: "jbaijens",
    group: "Dance Showcase",
    watchUrl: "https://www.youtube.com/watch?v=FFtzqqgE3kA",
    thumbnail: "/images/festival/FFtzqqgE3kA.webp",
  },
];
