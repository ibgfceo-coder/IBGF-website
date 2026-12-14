import { FAQS } from "@/data/content";

export function FaqSection() {
  return (
    <section className="section wrap faq">
      <div>
        <p className="eyebrow">BEFORE YOU TAKE THE NEXT STEP</p>
        <h2>
          A LITTLE MORE
          <br />
          CLARITY.
        </h2>
      </div>
      <div className="faq-list">
        {FAQS.map((item) => (
          <details key={item.question}>
            <summary>
              {item.question}
              <span aria-hidden="true">+</span>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
