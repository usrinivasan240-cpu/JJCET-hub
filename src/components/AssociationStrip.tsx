"use client";

import { imageSources } from "@/config/imageSources";
import { SmartLogo } from "./SmartImage";

type Partner = {
  src: string;
  alt: string;
  label: string;
  title: string;
  height: number;
  msme?: boolean;
};

/**
 * Full-length "In Association with" logo row rendered directly under the
 * brand header. Every entry maps to a supplied official file in
 * /public/images — missing files fall back to neutral placeholders
 * (official logos are never redrawn).
 */
const PARTNERS: readonly Partner[] = [
  {
    src: imageSources.startupTNLogo,
    alt: "StartupTN — official logo",
    label: "StartupTN",
    title: "StartupTN",
    height: 58,
  },
  {
    src: imageSources.msmeLogo,
    alt: "Ministry of Micro, Small and Medium Enterprises (MSME) — official logo",
    label: "MSME",
    title: "Ministry of MSME",
    height: 52,
    msme: true,
  },
  {
    src: imageSources.nbaLogo,
    alt: "National Board of Accreditation (NBA) — official logo",
    label: "NBA",
    title: "National Board of Accreditation",
    height: 52,
  },
  {
    src: imageSources.naacLogo,
    alt: "National Assessment and Accreditation Council (NAAC) — official logo",
    label: "NAAC",
    title: "NAAC",
    height: 52,
  },
  {
    src: imageSources.aicteLogo,
    alt: "All India Council for Technical Education (AICTE) — official logo",
    label: "AICTE",
    title: "AICTE",
    height: 52,
  },
  {
    src: imageSources.ediiLogo,
    alt: "Entrepreneurship Development and Innovation Institute (EDII-TN), Government of Tamil Nadu — official logo",
    label: "EDII",
    title: "EDII-TN, Government of Tamil Nadu",
    height: 56,
  },
];

export default function AssociationStrip() {
  return (
    <section className="assoc-strip" aria-label="In association with">
      <div className="assoc-strip__inner">
        <small className="assoc-strip__label">In Association with</small>
        <div className="assoc-strip__logos" role="list">
          {PARTNERS.map((p) => (
            <span
              className={`logo-slot logo-slot--partner${p.msme ? " logo-slot--msme" : ""}`}
              role="listitem"
              key={p.label}
              title={p.title}
            >
              <SmartLogo src={p.src} alt={p.alt} height={p.height} fallbackLabel={p.label} />
              {p.msme && (
                <span className="partner-msme-name" aria-hidden="true">
                  Ministry of<br />Micro, Small &amp;<br />Medium Enterprises
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
