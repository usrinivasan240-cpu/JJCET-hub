"use client";

import { imageSources } from "@/config/imageSources";
import { SmartLogo } from "./SmartImage";
import AssociationStrip from "./AssociationStrip";

export function JjcetLogos() {
  return (
    <div className="brand__logos">
      <span className="logo-slot logo-slot--jjcet">
        <SmartLogo src={imageSources.jjcetLogo} alt="J.J. College of Engineering and Technology — official logo" height={74} fallbackLabel="JJCET logo" />
      </span>
      <span className="logo-slot logo-slot--stif">
        <SmartLogo src={imageSources.jjcetStifLogo} alt="JJCET-STIF — official logo" height={74} fallbackLabel="JJCET-STIF logo" />
      </span>
    </div>
  );
}

export default function BrandHeader() {
  return (
    <>
      <header className="brand">
        <div className="brand__inner">
          <div className="brand__left">
            <div className="brand__logos">
              <span className="logo-slot logo-slot--jjcet">
                <SmartLogo src={imageSources.jjcetLogo} alt="J.J. College of Engineering and Technology — official logo" height={74} fallbackLabel="JJCET logo" />
              </span>
            </div>
            <div className="brand__divider" aria-hidden="true" />
            <div className="brand__title">
              <span className="logo-slot logo-slot--stif brand__stif">
                <SmartLogo src={imageSources.jjcetStifLogo} alt="JJCET-STIF — official logo" height={74} fallbackLabel="JJCET-STIF logo" />
              </span>
              <div className="brand__title-text">
                <h1>JJCET <span>Sowdambikaa</span> Technology Incubation Foundation</h1>
                <p><span className="assoc">Section 8 Company</span> – A Pre-Incubation Center sanctioned by StartupTN</p>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* Full-length "In Association with" logo row directly under the header */}
      <AssociationStrip />
    </>
  );
}
