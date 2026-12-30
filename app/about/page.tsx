import type { Metadata } from "next";
import { AboutBeachGames } from "@/components/AboutBeachGames";
import { AttributionCapture } from "@/components/AttributionCapture";
import { ScrollAnimations } from "@/components/ScrollAnimations";

export const metadata: Metadata = {
  title: "About Beach Games — IBGF",
  description:
    "Explore the 11 featured beach and festival sports of the International Beach Games Federation, from beach volleyball and beach football to kurash and bodybuilding.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AboutPage() {
  return (
    <>
      <AttributionCapture />
      <ScrollAnimations />
      <main id="main">
        <AboutBeachGames isDedicatedPage />
      </main>
    </>
  );
}
