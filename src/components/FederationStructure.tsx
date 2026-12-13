import { STRUCTURE_CARDS } from "@/data/content";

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
        {STRUCTURE_CARDS.map((card) => (
          <article key={card.eyebrow}>
            <span>{card.eyebrow}</span>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <details>
              <summary>
                {card.summary} <span aria-hidden="true">+</span>
              </summary>
              <p>{card.detail}</p>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
