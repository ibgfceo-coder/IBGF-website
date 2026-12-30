export interface AssetProvenanceEntry {
  readonly localPath: string;
  readonly subject: string;
  readonly sourcePage: string;
  readonly sourceUrl: string;
  readonly notes?: string;
}

/**
 * Provenance manifest for BGFI-sourced imagery locally optimized to WebP.
 * Source website: https://beachgamesfederationofindia.com/ (authorised reuse
 * for the IBGF landing page; no external hotlinking in production).
 */
export const BGFI_ASSET_MANIFEST: ReadonlyArray<AssetProvenanceEntry> = [
  {
    localPath: "/images/hero/beach-wrestling.webp",
    subject: "Beach Wrestling (Hero slide 01)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/06/WR.jpg",
  },
  {
    localPath: "/images/hero/beach-volleyball.webp",
    subject: "Beach Volleyball (Hero slide 02)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/08/beach-volleyball.jpg",
  },
  {
    localPath: "/images/hero/beach-karate.webp",
    subject: "Beach Karate (Hero slide 03)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/08/beach-kata.jpg",
  },
  {
    localPath: "/images/hero/beach-yoga.webp",
    subject: "Beach Yoga (Hero slide 04)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/06/yog.jpg",
  },
  {
    localPath: "/images/hero/beach-archery.webp",
    subject: "Beach Archery (Hero slide 05)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/06/20-archery_900.jpg",
  },
  {
    localPath: "/images/hero/beach-tennis.webp",
    subject: "Beach Tennis (Hero slide 06)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/08/beach-tennis.jpg",
  },
  {
    localPath: "/images/hero/beach-badminton.webp",
    subject: "Beach Badminton (Hero slide 07)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/07/badminton.jpg",
  },
  {
    localPath: "/images/hero/beach-cricket.webp",
    subject: "Beach Cricket (Hero slide 08)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/06/crrr.jpg",
    notes: "Normalized double space from source title 'Beach  Cricket'.",
  },
  {
    localPath: "/images/hero/beach-kabaddi.webp",
    subject: "Beach Kabaddi (Hero slide 09)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/06/kab.jpg",
    notes: "Corrected typo and spacing from source title 'Beach  Kabbadi'.",
  },
  {
    localPath: "/images/hero/beach-athletics.webp",
    subject: "Beach Athletics (Hero slide 10)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/06/ath.jpg",
    notes: "Normalized double space from source title 'Beach  Athletics '.",
  },
  {
    localPath: "/images/hero/beach-hockey.webp",
    subject: "Beach Hockey (Hero slide 11)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/07/hockey1.jpg",
  },
  {
    localPath: "/images/hero/kite-festival.webp",
    subject: "Kite Festival (Hero slide 12)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/06/20kites.jpg",
  },
  {
    localPath: "/images/hero/beach-dragon-boat.webp",
    subject: "Beach Dragon Boat (Hero slide 13)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2026/05/ChatGPT-Image-May-27-2026-12_20_48-PM.png",
    notes: "Optimized from 1.7 MB PNG to WebP.",
  },
  {
    localPath: "/images/hero/beach-paddle.webp",
    subject: "Beach Paddle (Hero slide 14)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2026/05/ChatGPT-Image-May-27-2026-12_45_32-PM.png",
    notes: "Optimized from 2.3 MB PNG to WebP.",
  },
  {
    localPath: "/images/hero/beach-lifesaving.webp",
    subject: "Beach Lifesaving (Hero slide 15)",
    sourcePage: "https://beachgamesfederationofindia.com/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2026/05/ChatGPT-Image-May-27-2026-12_55_26-PM.png",
    notes:
      "Normalized from source title 'Beach Life Saving'; optimized from 2.2 MB PNG to WebP.",
  },
  {
    localPath: "/images/sports/beach-football.webp",
    subject: "Beach Football (Sport card 02)",
    sourcePage: "https://beachgamesfederationofindia.com/about/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/08/WhatsApp-Image-2023-08-07-at-5.18.13-PM.jpeg",
    notes: "Replaced generic /images/coast.webp coastline photo.",
  },
  {
    localPath: "/images/sports/kurash.webp",
    subject: "Kurash (Sport card 32)",
    sourcePage: "https://beachgamesfederationofindia.com/about/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/08/Kurash-121.jpg",
  },
  {
    localPath: "/images/sports/bodybuilding-competitions.webp",
    subject: "Bodybuilding Competitions (Sport card 33)",
    sourcePage: "https://beachgamesfederationofindia.com/about/",
    sourceUrl:
      "https://beachgamesfederationofindia.com/wp-content/uploads/2023/08/body-building.jpeg",
    notes: "Normalized heading from source 'Body Builder Competitions'.",
  },
];
