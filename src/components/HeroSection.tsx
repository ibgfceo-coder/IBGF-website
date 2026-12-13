import { HeroShowcase } from "@/components/HeroShowcase";
import { InterestLink } from "@/components/InterestLink";

export function HeroSection() {
  return (
    <HeroShowcase
      footer={
        <div className="hero-bottom">
          <span>COMPETITION. CULTURE. CONNECTION.</span>
          <a href="#federation">
            Explore IBGF <span aria-hidden="true">↓</span>
          </a>
        </div>
      }
    >
      <p className="eyebrow light">
        <span className="dot" /> SPORT WITHOUT BOUNDARIES
      </p>
      <h1 id="hero-title">
        ONE WORLD.
        <br />
        ONE SHORE.
        <br />
        <span>ENDLESS POSSIBILITIES.</span>
      </h1>
      <p className="hero-description">
        Where beach sport brings people together.
        <br />
        Connecting athletes, communities and opportunity
        <br className="desktop" /> across the world&apos;s coastlines, rivers,
        lakes, backwaters, ponds and grounds.
      </p>
      <div className="actions">
        <a className="button red" href="#sports">
          Discover beach sports <span aria-hidden="true">↗</span>
        </a>
        <InterestLink
          className="button membership-btn"
          href="#connect"
          interest="Federation membership"
        >
          Federation membership <span aria-hidden="true">↗</span>
        </InterestLink>
        <a className="text-link white" href="#business">
          Explore the business hub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </HeroShowcase>
  );
}
