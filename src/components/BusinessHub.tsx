"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import {
  BUSINESS_PATHWAYS,
  type BusinessPathway,
} from "@/data/business";
import { DetailDialog } from "@/components/DetailDialog";
import { useEnquiryInterest } from "@/components/EnquiryInterestContext";

export function BusinessHub() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dialogPathway, setDialogPathway] = useState<BusinessPathway | null>(
    null
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const { selectInterest } = useEnquiryInterest();

  const activePathway = BUSINESS_PATHWAYS[activeIndex];

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLDivElement>
  ) => {
    const activeEl = document.activeElement;
    const currentIndex = tabRefs.current.findIndex((el) => el === activeEl);
    if (currentIndex === -1) return;

    const total = BUSINESS_PATHWAYS.length;
    let nextIndex: number | undefined;

    if (e.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % total;
    } else if (e.key === "ArrowUp") {
      nextIndex = (currentIndex + total - 1) % total;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = total - 1;
    }

    if (nextIndex !== undefined) {
      e.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section className="business section" id="business">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">04 / THE BEACH SPORT ECONOMY</p>
            <h2>
              BEYOND THE GAMES.
              <br />
              <span>A WORLD OF OPPORTUNITY.</span>
            </h2>
          </div>
          <div>
            <p>
              A meeting point for sport, destinations and enterprise. Find where
              your organisation fits into the beach games ecosystem.
            </p>
            <span className="concept-label">PROPOSED BUSINESS PLATFORM</span>
          </div>
        </div>

        <div className="business-layout">
          <div
            className="business-tabs"
            role="tablist"
            aria-label="Business opportunities"
            aria-orientation="vertical"
            id="business-tabs"
            onKeyDown={handleTabKeyDown}
          >
            {BUSINESS_PATHWAYS.map((pathway, index) => {
              const isSelected = activeIndex === index;
              return (
                <button
                  key={pathway.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  id={`business-tab-${index}`}
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="business-detail"
                  tabIndex={isSelected ? 0 : -1}
                  className={isSelected ? "active" : undefined}
                  onClick={() => setActiveIndex(index)}
                >
                  <span>{pathway.indexLabel}</span>
                  {pathway.title}
                  <b aria-hidden="true">↗</b>
                </button>
              );
            })}
          </div>

          <div
            className="business-detail"
            id="business-detail"
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`business-tab-${activeIndex}`}
          >
            <p className="eyebrow">
              BUSINESS PATHWAY / {activePathway.indexLabel}
            </p>
            <h3>{activePathway.headline}</h3>
            <p>{activePathway.intro}</p>
            <div className="service-tags">
              {activePathway.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <button
              type="button"
              className="text-link scope-open"
              onClick={() => setDialogPathway(activePathway)}
            >
              Explore this pathway <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        <div className="business-note">
          <span aria-hidden="true">↳</span>
          <p>
            Opportunities are proposed from the supplied memorandum. Service
            availability and the responsible operating entity are subject to
            confirmation.
          </p>
        </div>
      </div>

      <DetailDialog
        open={Boolean(dialogPathway)}
        titleId="business-dialog-title"
        onClose={() => setDialogPathway(null)}
      >
        {dialogPathway ? (
          <>
            <p className="eyebrow">PROPOSED BUSINESS PATHWAY</p>
            <h2 id="business-dialog-title">
              {dialogPathway.title.toUpperCase()}
            </h2>
            <p>{dialogPathway.scope}</p>
            <p>
              <strong>Source coverage:</strong> Memorandum main-object clauses{" "}
              {dialogPathway.clauses.join(", ")}.
            </p>
            <p>
              The supplied memorandum names Bharitya Beach Games Organization
              Private Limited. Its operating relationship with IBGF and approval
              to offer these services must be confirmed.
            </p>
            <button
              type="button"
              className="button red"
              onClick={(e) => {
                const dialog = e.currentTarget.closest("dialog");
                if (dialog?.open) {
                  dialog.close();
                }
                document.body.classList.remove("menu-open");
                setDialogPathway(null);
                selectInterest("Business partnership", {
                  navigateToConnect: true,
                  focusName: true,
                });
              }}
            >
              Discuss a partnership ↗
            </button>
          </>
        ) : null}
      </DetailDialog>
    </section>
  );
}
