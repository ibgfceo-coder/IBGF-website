import Link from "next/link";

export function FederationIntro() {
  return (
    <section id="federation" className="section wrap intro">
      <div>
        <p className="eyebrow">01 / THE FEDERATION</p>
        <h2>
          A GLOBAL VISION.
          <br />A BEACH AT HEART.
          <br />
          <span>BEACH SPORT FOR ALL.</span>
        </h2>
      </div>
      <div className="intro-copy">
        <p className="lead">
          Sport belongs to everyone.
          <br />
          And the beach is where we come together.
        </p>
        <p>
          The International Beach Games Federation brings a shared focus to
          beach games, bringing together sporting ambition, active lifestyles
          and community connection.
        </p>
        <p>
          Our vision connects the energy of competition with the character of
          coastal places — creating room for athletes, local communities and a
          new generation of beach sport.
        </p>
        <div className="intro-links">
          <Link className="text-link" href="/about">
            About Beach Games
          </Link>
          <a className="text-link" href="#structure">
            Meet the federation structure
          </a>
        </div>
      </div>
    </section>
  );
}
