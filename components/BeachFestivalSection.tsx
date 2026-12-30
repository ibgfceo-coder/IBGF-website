"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FESTIVAL_VIDEO_GROUPS,
  FESTIVAL_VIDEOS,
  type FestivalVideoGroup,
} from "@/data/festival-videos";

const INITIAL_VISIBLE_COUNT = 6;

interface BeachFestivalSectionProps {
  isDedicatedPage?: boolean;
}

export function BeachFestivalSection({
  isDedicatedPage = false,
}: BeachFestivalSectionProps) {
  const [groupFilter, setGroupFilter] = useState<"all" | FestivalVideoGroup>(
    "all",
  );
  const [expanded, setExpanded] = useState(false);

  const totalCount = FESTIVAL_VIDEOS.length;
  const filteredVideos =
    groupFilter === "all"
      ? FESTIVAL_VIDEOS
      : FESTIVAL_VIDEOS.filter((v) => v.group === groupFilter);

  const visibleVideos =
    groupFilter === "all" && !expanded
      ? filteredVideos.slice(0, INITIAL_VISIBLE_COUNT)
      : filteredVideos;

  return (
    <section
      className={
        isDedicatedPage
          ? "festival festival-page section"
          : "festival section"
      }
      id="beach-festival"
      aria-labelledby="beach-festival-heading"
    >
      <div className="wrap">
        {isDedicatedPage ? (
          <div className="festival-page-crumb">
            <Link href="/" className="text-link">
              Back to IBGF home
            </Link>
          </div>
        ) : null}

        <div className="section-heading">
          <div>
            <p className="eyebrow">BEACH FESTIVAL · REFERENCE SHOWCASE</p>
            {isDedicatedPage ? (
              <h1 id="beach-festival-heading" className="festival-page-title">
                BEACH FESTIVAL.
                <br />
                <span>ENERGY BEYOND COMPETITION.</span>
              </h1>
            ) : (
              <h2 id="beach-festival-heading">
                BEACH FESTIVAL.
                <br />
                <span>ENERGY BEYOND COMPETITION.</span>
              </h2>
            )}
          </div>
          <p>
            Explore festival atmosphere across coastal music, beach fashion and
            dance showcases through curated third-party YouTube video previews.
          </p>
        </div>

        <div className="festival-notice" role="note">
          <span className="note-dot" aria-hidden="true" />
          <p>
            <strong>Third-party festival references:</strong> These{" "}
            {totalCount} video previews link directly to original external
            YouTube uploads curated from supplied BGFI festival material. They
            are not IBGF-produced footage and do not indicate IBGF event
            partnerships.
          </p>
        </div>

        <div
          className="filter-row"
          role="group"
          aria-label="Filter festival video references"
        >
          {FESTIVAL_VIDEO_GROUPS.map((group) => {
            const isActive = groupFilter === group;
            const count =
              group === "all"
                ? totalCount
                : FESTIVAL_VIDEOS.filter((v) => v.group === group).length;
            return (
              <button
                key={group}
                type="button"
                className={isActive ? "chip active" : "chip"}
                aria-pressed={isActive}
                onClick={() => setGroupFilter(group)}
              >
                {group === "all" ? "All videos" : group} ({count})
              </button>
            );
          })}
        </div>

        <div className="festival-grid" id="festival-grid">
          {visibleVideos.map((video, index) => (
            <article key={video.id} className="festival-card">
              <a
                href={video.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="festival-preview"
                aria-label={`Watch ${video.title} on YouTube (opens in a new tab)`}
              >
                <Image
                  src={video.thumbnail}
                  alt={`Video preview for ${video.title}`}
                  fill
                  priority={index < 3}
                  sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 400px"
                />
                <span className="festival-preview-shade" aria-hidden="true" />
                <span className="festival-preview-index" aria-hidden="true">
                  {video.indexLabel} / {String(totalCount).padStart(2, "0")}
                </span>
                <span className="festival-preview-group" aria-hidden="true">
                  {video.group}
                </span>
                <span className="festival-play-badge" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="currentColor"
                    focusable="false"
                  >
                    <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
                  </svg>
                </span>
              </a>

              <div className="festival-card-content">
                <div className="festival-card-body">
                  <h3>{video.title}</h3>
                  <p className="festival-channel">
                    YouTube channel: <strong>{video.channel}</strong>
                  </p>
                </div>

                <div className="festival-card-actions">
                  <a
                    href={video.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="festival-watch-link"
                    aria-label={`Watch ${video.title} on YouTube (opens in a new tab)`}
                  >
                    Watch on YouTube
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="festival-foot">
          <p>
            Showing {visibleVideos.length} of {filteredVideos.length} external
            YouTube festival previews.
          </p>
          {groupFilter === "all" && totalCount > INITIAL_VISIBLE_COUNT ? (
            <button
              type="button"
              className="text-link"
              aria-expanded={expanded}
              aria-controls="festival-grid"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded
                ? `Show initial ${INITIAL_VISIBLE_COUNT} festival videos`
                : `View all ${totalCount} festival videos`}
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
