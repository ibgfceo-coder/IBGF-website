import { AttributionCapture } from "@/components/AttributionCapture";
import { EnquiryInterestProvider } from "@/components/EnquiryInterestContext";
import { ScrollAnimations } from "@/components/ScrollAnimations";
import { HeroSection } from "@/components/HeroSection";
import { ShoreStrip } from "@/components/ShoreStrip";
import { FederationIntro } from "@/components/FederationIntro";
import { AboutBeachGames } from "@/components/AboutBeachGames";
import { SportsExplorer } from "@/components/SportsExplorer";
import { HostSection } from "@/components/HostSection";
import { GamesCalendarStrip } from "@/components/GamesCalendarStrip";
import { BusinessHub } from "@/components/BusinessHub";
import { FederationStructure } from "@/components/FederationStructure";
import { FeatureStory } from "@/components/FeatureStory";
import { FaqSection } from "@/components/FaqSection";
import { EnquirySection } from "@/components/EnquirySection";

export default function HomePage() {
  return (
    <EnquiryInterestProvider>
      <AttributionCapture />
      <ScrollAnimations />
      <main id="main">
        <HeroSection />
        <ShoreStrip />
        <FederationIntro />
        <AboutBeachGames />
        <SportsExplorer />
        <HostSection />
        <GamesCalendarStrip />
        <BusinessHub />
        <FederationStructure />
        <FeatureStory />
        <FaqSection />
        <EnquirySection />
      </main>
    </EnquiryInterestProvider>
  );
}
