import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { manrope, outfit } from "@/app/fonts";
import { AudioToggle } from "@/components/AudioToggle";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const SITE_TITLE = "IBGF — A world of sport. One shared shore.";
const SITE_DESCRIPTION =
  "Discover a new horizon for beach sport. Explore the International Beach Games Federation website design, sports, hosting and business opportunities.";

// Keep review deployments noindex and omit metadataBase / canonical / sitemap
// until the production origin is confirmed by the client.
export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: {
    icon: "/images/ibgf-logo.webp",
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    images: [
      {
        url: "/images/hero.webp",
        width: 2200,
        height: 1467,
        alt: "A beach volleyball on the sand beside a competition net",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/hero.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#092f3a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${outfit.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="utility">
          <div className="wrap utility-inner">
            <span>INTERNATIONAL BEACH GAMES FEDERATION</span>
            <div className="utility-actions">
              <a href="#connect">
                A shared shore. A global community.{" "}
                <span aria-hidden="true">↗</span>
              </a>
              <AudioToggle />
            </div>
          </div>
        </div>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
