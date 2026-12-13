import Image from "next/image";

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image
        className="hero-image"
        src="/images/hero.webp"
        alt="A beach volleyball on the sand beside a competition net"
        fill
        preload
        sizes="100vw"
      />
      <div className="hero-shade" />
      <div className="wrap hero-content">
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
          <br className="desktop" /> across the world&apos;s coastlines.
        </p>
        <div className="actions">
          <a className="button red" href="#sports">
            Discover beach sports <span aria-hidden="true">↗</span>
          </a>
          <a className="text-link white" href="#business">
            Explore the business hub <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-bottom">
          <span>COMPETITION. CULTURE. CONNECTION.</span>
          <a href="#federation">
            Explore IBGF <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <div className="hero-side" aria-hidden="true">
        THE BEACH IS JUST THE BEGINNING
      </div>
    </section>
  );
}
