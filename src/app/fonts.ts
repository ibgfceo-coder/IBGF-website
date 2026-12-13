import localFont from "next/font/local";

export const manrope = localFont({
  src: [
    { path: "../fonts/manrope-400.ttf", weight: "400", style: "normal" },
    { path: "../fonts/manrope-700.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-manrope",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Arial", "sans-serif"],
});

export const outfit = localFont({
  src: [
    { path: "../fonts/outfit-400.ttf", weight: "400", style: "normal" },
    { path: "../fonts/outfit-600.ttf", weight: "600", style: "normal" },
    { path: "../fonts/outfit-800.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-outfit",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Arial", "sans-serif"],
});
