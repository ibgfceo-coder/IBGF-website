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

export function SportsExplorer() {
  const [filter, setFilter] = useState<SportFilter>("all");
  const [expanded, setExpanded] = useState(false);
  const [selectedSport, setSelectedSport] = useState<SportItem | null>(null);
  const { selectInterest } = useEnquiryInterest();

  const filtered = SPORTS.filter(
    (sport) => filter === "all" || sport.category === filter
  );
  const visible =
    filter === "all" && !expanded ? filtered.slice(0, 3) : filtered;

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
            Explore the sports that bring the shoreline to life.
          </p>
        </div>

        <div
          className="filter-row"
          role="group"
          aria-label="Filter beach sports"
        >
          {SPORT_FILTERS.map((item) => {
            const isActive = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                className={isActive ? "chip active" : "chip"}
                aria-pressed={isActive}
                onClick={() => setFilter(item.value)}
              >
                {item.label}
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
                  Explore the sport <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="sports-foot">
          <p>One shoreline. Many ways to play.</p>
          <button
            type="button"
            className="text-link"
            id="all-sports"
            onClick={() => {
              setExpanded((prev) => !prev);
              setFilter("all");
            }}
          >
            {expanded ? "Show featured disciplines" : "Explore all disciplines"}{" "}
            <span aria-hidden="true">↗</span>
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
            <p>{selectedSport.detail}</p>
            <p>
              Programme dates, entry requirements and technical documents are
              awaiting confirmation. This is an introduction, not an event
              registration.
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
              Ask about participation ↗
            </a>
          </>
        ) : null}
      </DetailDialog>
    </section>
  );
}
