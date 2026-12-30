"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ABOUT_BEACH_GAMES,
  COMPLETE_SPORTS_LIST,
  SPORTS,
} from "@/data/sports";

interface AboutBeachGamesProps {
  isDedicatedPage?: boolean;
}

export function AboutBeachGames({
  isDedicatedPage = false,
}: AboutBeachGamesProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleSport = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="about-beach-games"
      className={
        isDedicatedPage
          ? "about-games about-page section"
          : "about-games section"
      }
      aria-labelledby="about-beach-games-heading"
    >
      <div className="wrap">
        {isDedicatedPage ? (
          <div className="about-page-crumb">
            <Link href="/" className="text-link">
              Back to IBGF home
            </Link>
          </div>
        ) : null}

        <div className="section-heading">
          <div>
            <p className="eyebrow">ABOUT BEACH GAMES</p>
            {isDedicatedPage ? (
              <h1 id="about-beach-games-heading" className="about-page-title">
                THE SPORTS BEHIND
                <br />
                <span>THE SHORELINE.</span>
              </h1>
            ) : (
              <h2 id="about-beach-games-heading">
                THE SPORTS BEHIND
                <br />
                <span>THE SHORELINE.</span>
              </h2>
            )}
          </div>
          <p>
            Explore {ABOUT_BEACH_GAMES.length} featured disciplines drawn from
            the supplied beach-games overview, introducing how each sport adapts
            to coastal sand and festival settings.
          </p>
        </div>

        <div className="about-games-grid">
          {ABOUT_BEACH_GAMES.map((sport, index) => {
            const paragraphs =
              sport.detailParagraphs && sport.detailParagraphs.length > 0
                ? sport.detailParagraphs
                : [sport.detail];
            const previewParagraph = paragraphs[0] ?? sport.description;
            const extraParagraphs = paragraphs.slice(1);
            const hasMore = extraParagraphs.length > 0;
            const isExpanded = Boolean(expandedIds[sport.id]);
            const extraRegionId = `about-sport-extra-${sport.id}`;

            return (
              <article key={sport.id} className="about-sport-card">
                <div className="about-sport-media">
                  {sport.image ? (
                    <Image
                      src={sport.image}
                      alt={sport.alt ?? sport.name}
                      fill
                      priority={isDedicatedPage && index < 2}
                      sizes="(max-width: 768px) 100vw, 48vw"
                    />
                  ) : null}
                  <span className="about-sport-num">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(ABOUT_BEACH_GAMES.length).padStart(2, "0")}
                  </span>
                  <span className="about-sport-tag">{sport.label}</span>
                </div>

                <div className="about-sport-body">
                  <h3>{sport.name}</h3>
                  <p className="about-sport-preview">{previewParagraph}</p>

                  {hasMore && isExpanded ? (
                    <div id={extraRegionId} className="about-sport-more">
                      {extraParagraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                      ))}
                      <p className="about-sport-note">
                        General discipline overview only; finalised IBGF
                        competition regulations, event formats and entry
                        criteria await federation confirmation.
                      </p>
                    </div>
                  ) : null}

                  {hasMore ? (
                    <button
                      type="button"
                      className="text-link about-read-more"
                      aria-expanded={isExpanded}
                      aria-controls={extraRegionId}
                      onClick={() => toggleSport(sport.id)}
                    >
                      {isExpanded ? "Show less" : "Read more"}
                    </button>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>

        <div className="about-games-foot">
          <p>
            General discipline overviews — official IBGF technical rules and
            competition formats await federation confirmation.
          </p>
          <Link className="text-link" href="/#sports">
            Browse all {SPORTS.length} disciplines
          </Link>
        </div>

        <section
          id="complete-sports-list"
          className="complete-sports-panel"
          aria-labelledby="complete-sports-heading"
        >
          <div className="complete-sports-head">
            <div>
              <p className="eyebrow">REFERENCE DIRECTORY</p>
              <h2 id="complete-sports-heading">Complete list of Sports</h2>
            </div>
            <p>
              Extended reference directory ({COMPLETE_SPORTS_LIST.length}{" "}
              entries) spanning coastal, international, multi-sport and
              traditional categories. Inclusion here is informational and does
              not confirm IBGF competition governance.
            </p>
          </div>

          <ul className="complete-sports-grid">
            {COMPLETE_SPORTS_LIST.map((sportName) => (
              <li key={sportName}>{sportName}</li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
