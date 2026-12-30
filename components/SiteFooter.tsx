import Image from "next/image";
import Link from "next/link";
import { FOOTER_COLUMN_ONE, FOOTER_COLUMN_TWO } from "@/data/content";

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <Link className="brand" href="/" aria-label="IBGF home">
            <Image
              src="/images/ibgf-logo.webp"
              alt="IBGF logo"
              width={110}
              height={97}
            />
            <span>
              IBGF
              <small>
                INTERNATIONAL BEACH
                <br />
                GAMES FEDERATION
              </small>
            </span>
          </Link>
          <p>
            A world of sport.
            <br />
            One shared shore.
          </p>
          <div>
            {FOOTER_COLUMN_ONE.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
          <div>
            {FOOTER_COLUMN_TWO.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 International Beach Games Federation</span>
          <span>A world of sport · One shared shore</span>
          <a href="#main">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
