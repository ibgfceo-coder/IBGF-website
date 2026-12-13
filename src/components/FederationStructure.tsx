import { STRUCTURE_CARDS } from "@/data/content";
import { InterestLink } from "@/components/InterestLink";

export function FederationStructure() {
  return (
    <section className="section wrap structure" id="structure">
      <div className="section-heading">
        <div>
          <p className="eyebrow">05 / A CONNECTED FEDERATION</p>
          <h2>
            GLOBAL THINKING.
            <br />
            LOCAL CONNECTIONS.
          </h2>
        </div>
        <p>
          A clear place for the people, principles and organisations behind the
          movement.
        </p>
      </div>
      <div className="structure-grid">
        {STRUCTURE_CARDS.map((card, index) => (
          <article key={card.eyebrow}>
            <span>{card.eyebrow}</span>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <details>
              <summary>
                {card.summary} <span aria-hidden="true">+</span>
              </summary>
              <p>{card.detail}</p>
              {index === 1 ? (
                <InterestLink
                  className="text-link structure-cta"
                  href="#connect"
                  interest="Federation membership"
                >
                  Apply for federation membership{" "}
                  <span aria-hidden="true">↗</span>
                </InterestLink>
              ) : null}
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
