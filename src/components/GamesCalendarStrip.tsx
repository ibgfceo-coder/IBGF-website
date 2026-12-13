import { InterestLink } from "@/components/InterestLink";

export function GamesCalendarStrip() {
  return (
    <section className="section wrap games-note">
      <div>
        <span className="status-dot" /> GAMES CALENDAR
      </div>
      <p>
        New horizons are taking shape. Confirmed editions, destinations and
        entry information will appear here after official announcement.
      </p>
      <InterestLink
        className="text-link"
        href="#connect"
        interest="Games updates"
      >
        Express your interest <span aria-hidden="true">↗</span>
      </InterestLink>
    </section>
  );
}
