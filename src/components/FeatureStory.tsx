import Image from "next/image";

export function FeatureStory() {
  return (
    <section className="feature-story">
      <div className="story-image">
        <Image
          src="/images/water-sports.webp"
          alt="A surfer riding an ocean wave"
          width={1000}
          height={667}
          sizes="(max-width: 600px) 100vw, 50vw"
        />
        <span>THE SPIRIT OF BEACH SPORT</span>
      </div>
      <div className="story-copy">
        <p className="eyebrow">A MOVEMENT WITH ROOM FOR YOU</p>
        <h2>
          NOT JUST
          <br />A PLACE TO PLAY.
          <br />A PLACE TO BELONG.
        </h2>
        <p>
          Athletes. Coaches. Coastal communities. Visionary partners. Beach
          sport has a place for every kind of ambition.
        </p>
        <a href="#connect" className="text-link">
          Find your way into the movement <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
