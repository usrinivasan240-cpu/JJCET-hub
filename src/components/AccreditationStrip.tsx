"use client";

import { imageSources } from "@/config/imageSources";
import { SmartLogo } from "./SmartImage";

type Accreditation = {
  src: string;
  alt: string;
  label: string;
  height: number;
};

/**
 * Full-length accreditation / recognition row rendered directly under the
 * brand header (NBA, NAAC, AICTE, UGC, Anna University, ISO 9001:2015,
 * National Cyber Security Standards, 30 Years of Excellence, EC-Council,
 * Career360 AAA). Missing files fall back to neutral placeholders —
 * official logos are never redrawn.
 */
const ACCREDITATIONS: readonly Accreditation[] = [
  {
    src: imageSources.nbaLogo,
    alt: "National Board of Accreditation (NBA) — UG: ECE, CSE, EEE, IT · PG: MBA",
    label: "NBA",
    height: 66,
  },
  {
    src: imageSources.naacLogo,
    alt: "NAAC — National Assessment and Accreditation Council",
    label: "NAAC",
    height: 58,
  },
  {
    src: imageSources.aicteLogo,
    alt: "AICTE — All India Council for Technical Education",
    label: "AICTE",
    height: 64,
  },
  {
    src: imageSources.ugcLogo,
    alt: "UGC — University Grants Commission",
    label: "UGC",
    height: 62,
  },
  {
    src: imageSources.annaUniversityLogo,
    alt: "Anna University — Progress Through Knowledge",
    label: "Anna University",
    height: 68,
  },
  {
    src: imageSources.iso9001Logo,
    alt: "ISO 9001:2015 certified",
    label: "ISO 9001:2015",
    height: 60,
  },
  {
    src: imageSources.cyberSecurityLogo,
    alt: "National Cyber Security Standards",
    label: "Cyber Security",
    height: 66,
  },
  {
    src: imageSources.excellence30Logo,
    alt: "30 Years of Excellence",
    label: "30 Years",
    height: 58,
  },
  {
    src: imageSources.ecCouncilLogo,
    alt: "EC-Council",
    label: "EC-Council",
    height: 66,
  },
  {
    src: imageSources.career360Logo,
    alt: "Career360 AAA Rating",
    label: "AAA Rating",
    height: 62,
  },
];

export default function AccreditationStrip() {
  return (
    <section className="accred" aria-label="Accreditations and recognitions">
      <div className="accred__inner" role="list">
        {ACCREDITATIONS.map((a) => (
          <span className="accred__item" role="listitem" key={a.label} title={a.alt}>
            <SmartLogo src={a.src} alt={a.alt} height={a.height} fallbackLabel={a.label} />
          </span>
        ))}
      </div>
    </section>
  );
}
