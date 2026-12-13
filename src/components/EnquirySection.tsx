import { EnquiryForm } from "@/components/EnquiryForm";

export function EnquirySection() {
  return (
    <section className="connect section" id="connect">
      <div className="wrap connect-grid">
        <div>
          <p className="eyebrow light">06 / START A CONVERSATION</p>
          <h2>
            THE NEXT WAVE
            <br />
            <span>STARTS WITH YOU.</span>
          </h2>
          <p>
            Tell us where you see possibility.
            <br />
            Let&apos;s find your place in the beach games movement.
          </p>
          <div className="connect-types">
            <span>Athletes &amp; communities</span>
            <span>Federations &amp; institutions</span>
            <span>Destinations &amp; business partners</span>
          </div>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
