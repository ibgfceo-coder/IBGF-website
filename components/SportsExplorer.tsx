"use client";

import Image from "next/image";
import { useState } from "react";
import {
  SPORT_FILTERS,
  SPORTS,
  type SportFilter,
  type SportItem,
} from "@/data/sports";
import { DetailDialog } from "@/components/DetailDialog";
import { useEnquiryInterest } from "@/components/EnquiryInterestContext";

const INITIAL_VISIBLE_SPORTS = 3;

export function SportsExplorer() {
  const [filter, setFilter] = useState<SportFilter>("all");
  const [expanded, setExpanded] = useState(false);
  const [selectedSport, setSelectedSport] = useState<SportItem | null>(null);
  const { selectInterest } = useEnquiryInterest();

  const totalSportsCount = SPORTS.length;
  const filtered = SPORTS.filter(
    (sport) => filter === "all" || sport.category === filter,
  );
  const visible =
    filter === "all" && !expanded
      ? filtered.slice(0, INITIAL_VISIBLE_SPORTS)
      : filtered;

  return (
    <section className="sports section" id="sports">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / FIND YOUR GAME</p>
            <h2>
              DIFFERENT GAMES.
              <br />
              THE SAME SPIRIT.
            </h2>
          </div>
          <p>
            From the first serve to the final whistle.
            <br />
            Explore {totalSportsCount} disciplines that bring the shoreline to
            life.
          </p>
        </div>

        <div
          className="filter-row"
          role="group"
          aria-label="Filter beach sports"
        >
          {SPORT_FILTERS.map((item) => {
            const isActive = filter === item.value;
            const count =
              item.value === "all"
                ? totalSportsCount
                : SPORTS.filter((s) => s.category === item.value).length;
            return (
              <button
                key={item.value}
                type="button"
                className={isActive ? "chip active" : "chip"}
                aria-pressed={isActive}
                onClick={() => setFilter(item.value)}
              >
                {item.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="sport-grid" id="sport-grid">
          {visible.map((sport) => (
            <article key={sport.id} className="sport-card">
              <div className="sport-photo">
                {sport.image ? (
                  <Image
                    src={sport.image}
                    alt={sport.alt ?? sport.name}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 1100px) 33vw, 412px"
                  />
                ) : (
                  <div className="plain-sport" aria-hidden="true">
                    {sport.symbol}
                  </div>
                )}
                <span className="sport-index">
                  {sport.indexLabel} / BEACH SPORTS
                </span>
                <span className="sport-category">{sport.label}</span>
              </div>
              <div className="sport-card-content">
                <h3>{sport.name}</h3>
                <p>{sport.description}</p>
                <button
                  type="button"
                  className="text-link sport-open"
                  onClick={() => setSelectedSport(sport)}
                >
                  Read more
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="sports-foot">
          <p>
            Showing {visible.length} of {filtered.length} disciplines — one
            shoreline, many ways to play.
          </p>
          <button
            type="button"
            className="text-link"
            id="all-sports"
            aria-expanded={expanded || filter !== "all"}
            aria-controls="sport-grid"
            onClick={() => {
              setExpanded((prev) => !prev);
              setFilter("all");
            }}
          >
            {expanded
              ? "Show featured disciplines"
              : `Explore all ${totalSportsCount} disciplines`}
          </button>
        </div>
      </div>

      <DetailDialog
        open={Boolean(selectedSport)}
        titleId="sport-dialog-title"
        onClose={() => setSelectedSport(null)}
      >
        {selectedSport ? (
          <>
            <p className="eyebrow">DISCOVER BEACH SPORT</p>
            <h2 id="sport-dialog-title">{selectedSport.name.toUpperCase()}</h2>
            {selectedSport.detailParagraphs &&
            selectedSport.detailParagraphs.length > 0 ? (
              selectedSport.detailParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))
            ) : (
              <p>{selectedSport.detail}</p>
            )}
            <p className="dialog-disclaimer">
              This overview introduces the discipline in general terms and does
              not represent finalised IBGF competition regulations. Official
              rules, entry requirements and programme dates await federation
              confirmation.
            </p>
            <a
              className="button red"
              href="#connect"
              id="sport-enquire"
              onClick={(e) => {
                const dialog = e.currentTarget.closest("dialog");
                if (dialog?.open) {
                  dialog.close();
                }
                document.body.classList.remove("menu-open");
                setSelectedSport(null);
                selectInterest("Athlete & coaching development");
              }}
            >
              Ask about participation
            </a>
          </>
        ) : null}
      </DetailDialog>
    </section>
  );
}
