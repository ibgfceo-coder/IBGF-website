export interface HeroSlide {
  readonly id: string;
  readonly indexLabel: string;
  readonly sportName: string;
  readonly src: string;
  readonly alt: string;
  readonly objectPosition?: string;
}

/**
 * 15 hero slides in verified source order from https://beachgamesfederationofindia.com/
 * (Divi et_pb_slide_0 through et_pb_slide_14), locally optimized to WebP.
 * Spelling/spacing normalized (e.g., "Beach  Kabbadi" -> "Beach Kabaddi",
 * "Beach Life Saving" -> "Beach Lifesaving").
 */
export const HERO_SLIDES: ReadonlyArray<HeroSlide> = [
  {
    id: "hero-beach-wrestling",
    indexLabel: "01",
    sportName: "Beach Wrestling",
    src: "/images/hero/beach-wrestling.webp",
    alt: "Two athletes competing in beach wrestling inside a circular sand ring beside the water",
    objectPosition: "50% 45%",
  },
  {
    id: "hero-beach-volleyball",
    indexLabel: "02",
    sportName: "Beach Volleyball",
    src: "/images/hero/beach-volleyball.webp",
    alt: "Athletes competing in beach volleyball on a coastal sand court",
    objectPosition: "55% 45%",
  },
  {
    id: "hero-beach-karate",
    indexLabel: "03",
    sportName: "Beach Karate",
    src: "/images/hero/beach-karate.webp",
    alt: "Martial artists demonstrating beach karate kata along the shoreline",
    objectPosition: "55% 40%",
  },
  {
    id: "hero-beach-yoga",
    indexLabel: "04",
    sportName: "Beach Yoga",
    src: "/images/hero/beach-yoga.webp",
    alt: "Participants practicing beach yoga along the sandy coast",
    objectPosition: "55% 45%",
  },
  {
    id: "hero-beach-archery",
    indexLabel: "05",
    sportName: "Beach Archery",
    src: "/images/hero/beach-archery.webp",
    alt: "Archers aiming bows during a coastal beach archery session",
    objectPosition: "55% 45%",
  },
  {
    id: "hero-beach-tennis",
    indexLabel: "06",
    sportName: "Beach Tennis",
    src: "/images/hero/beach-tennis.webp",
    alt: "Players competing in beach tennis across a sand-court net",
    objectPosition: "55% 45%",
  },
  {
    id: "hero-beach-badminton",
    indexLabel: "07",
    sportName: "Beach Badminton",
    src: "/images/hero/beach-badminton.webp",
    alt: "Athletes playing beach badminton over a net on the sand",
    objectPosition: "55% 45%",
  },
  {
    id: "hero-beach-cricket",
    indexLabel: "08",
    sportName: "Beach Cricket",
    src: "/images/hero/beach-cricket.webp",
    alt: "Players batting and fielding in a beach cricket match on the sand",
    objectPosition: "55% 45%",
  },
  {
    id: "hero-beach-kabaddi",
    indexLabel: "09",
    sportName: "Beach Kabaddi",
    src: "/images/hero/beach-kabaddi.webp",
    alt: "Teams competing in beach kabaddi on a coastal sand court",
    objectPosition: "55% 45%",
  },
  {
    id: "hero-beach-athletics",
    indexLabel: "10",
    sportName: "Beach Athletics",
    src: "/images/hero/beach-athletics.webp",
    alt: "Runners racing across coastal sand in a beach athletics event",
    objectPosition: "55% 45%",
  },
  {
    id: "hero-beach-hockey",
    indexLabel: "11",
    sportName: "Beach Hockey",
    src: "/images/hero/beach-hockey.webp",
    alt: "Athletes playing beach hockey on a sand pitch",
    objectPosition: "55% 45%",
  },
  {
    id: "hero-kite-festival",
    indexLabel: "12",
    sportName: "Kite Festival",
    src: "/images/hero/kite-festival.webp",
    alt: "Colourful kites flying in the sky above a coastal beach festival",
    objectPosition: "50% 40%",
  },
  {
    id: "hero-beach-dragon-boat",
    indexLabel: "13",
    sportName: "Beach Dragon Boat",
    src: "/images/hero/beach-dragon-boat.webp",
    alt: "Synchronised dragon boat crew paddling across open water",
    objectPosition: "55% 48%",
  },
  {
    id: "hero-beach-paddle",
    indexLabel: "14",
    sportName: "Beach Paddle",
    src: "/images/hero/beach-paddle.webp",
    alt: "Doubles players competing in beach paddle on a sunny coastal court",
    objectPosition: "55% 42%",
  },
  {
    id: "hero-beach-lifesaving",
    indexLabel: "15",
    sportName: "Beach Lifesaving",
    src: "/images/hero/beach-lifesaving.webp",
    alt: "Lifesaving athletes sprinting into coastal surf with rescue equipment",
    objectPosition: "55% 38%",
  },
];
