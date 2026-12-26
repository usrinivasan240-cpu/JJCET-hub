import TopBar from "@/components/TopBar";
import BrandHeader from "@/components/BrandHeader";
import MainNavigation from "@/components/MainNavigation";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { PageHero } from "@/components/Shared";

export const metadata = { title: "Policies | JJCET-STIF" };

type Policy = {
  name: string;
  meta?: string;
  href?: string;
};

const policies: Policy[] = [
  {
    name: "JJCET Startup Incubation and Entrepreneurship Policy",
    meta: "Version 2.0 · July 2026 · PDF",
    href: "/policies/jjcet-startup-incubation-entrepreneurship-policy-ver-2-july-2026.pdf",
  },
  { name: "Privacy Policy" },
  { name: "Terms & Conditions" },
  { name: "Pre-Incubation Policy" },
  { name: "Intellectual Property Policy" },
];

export default function PoliciesPage() {
  return (
    <>
      <TopBar /><BrandHeader /><MainNavigation />
      <main>
        <PageHero
          crumb="Policies"
          title="Policies"
          text="Official policies and terms governing JJCET-STIF programmes, applications and incubation support."
        />
        <section className="section">
          <div className="container">
            <Reveal className="center">
              <div style={{ display: "flex", justifyContent: "center" }}><span className="pill">Governance</span></div>
              <h2 className="h2">Official <span className="accent">Policies</span></h2>
              <p className="lead">Policy documents are published only after official approval.</p>
            </Reveal>
            <ul className="prose-list" style={{ marginTop: 30 }}>
              {policies.map((p) => (
                <li key={p.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                  <span>
                    <b>{p.name}</b>
                    {p.meta && <><br /><span style={{ fontSize: 13, color: "#5b6b84" }}>{p.meta}</span></>}
                  </span>
                  {p.href ? (
                    <span style={{ display: "inline-flex", gap: 10, flexWrap: "wrap" }}>
                      <a
                        className="btn btn--navy"
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ padding: "8px 16px", fontSize: 13 }}
                      >
                        View PDF
                      </a>
                      <a
                        className="btn btn--outline"
                        href={p.href}
                        download
                        style={{ padding: "8px 16px", fontSize: 13 }}
                      >
                        Download
                      </a>
                    </span>
                  ) : (
                    <span style={{ color: "#5b6b84", fontStyle: "italic" }}>Details will be announced soon.</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
