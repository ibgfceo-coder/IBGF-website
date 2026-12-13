import Image from "next/image";
import { HOST_PILLARS } from "@/data/content";
import { InterestLink } from "@/components/InterestLink";

export function HostSection() {
  return (
    <section className="host" id="games">
      <Image
        src="/images/coast.webp"
        alt="A palm-lined sandy beach beside turquoise water"
        fill
        sizes="100vw"
      />
      <div className="host-shade" />
      <div className="wrap host-content">
        <div>
          <p className="eyebrow light">03 / GAMES &amp; HOST DESTINATIONS</p>
          <h2>
            YOUR COAST.
            <br />
            THE WORLD&apos;S
            <br />
            <span>NEXT STAGE.</span>
          </h2>
          <p>
            Bring competition, culture and community to your shoreline. Explore
            a beach games concept shaped around your destination.
          </p>
          <InterestLink
            href="#connect"
            className="button red"
            interest="Host destination"
          >
            Explore hosting opportunities <span aria-hidden="true">↗</span>
          </InterestLink>
        </div>
        <div className="host-panel">
          <p className="eyebrow light">MORE THAN A SPORTING EVENT</p>
          {HOST_PILLARS.map((pillar) => (
            <div key={pillar.index}>
              <span>{pillar.index}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
