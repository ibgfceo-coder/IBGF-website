import type { Metadata } from "next";
import { AttributionCapture } from "@/components/AttributionCapture";
import { BeachFestivalSection } from "@/components/BeachFestivalSection";
import { ScrollAnimations } from "@/components/ScrollAnimations";

export const metadata: Metadata = {
  title: "Beach Festival — IBGF",
  description:
    "Explore curated third-party Beach Festival video previews across coastal music, beach fashion and dance showcases on YouTube.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function BeachFestivalPage() {
  return (
    <>
      <AttributionCapture />
      <ScrollAnimations />
      <main id="main">
        <BeachFestivalSection isDedicatedPage />
      </main>
    </>
  );
}
