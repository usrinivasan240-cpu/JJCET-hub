import TopBar from "@/components/TopBar";
import BrandHeader from "@/components/BrandHeader";
import MainNavigation from "@/components/MainNavigation";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { PageHero } from "@/components/Shared";

export const metadata = { title: "Resources | JJCET-STIF" };

export default function ResourcesPage() {
  return (
    <>
      <TopBar /><BrandHeader /><MainNavigation />
      <main>
        <PageHero
          crumb="Resources"
          title="Resources"
          text="Official guidelines, forms, downloads and announcements for JJCET-STIF applicants and ventures."
        />
        <section className="section">
          <div className="container">
            <Reveal className="center">
              <div style={{ display: "flex", justifyContent: "center" }}><span className="pill">Document Library</span></div>
              <h2 className="h2">Official <span className="accent">Documents</span></h2>
              <p className="lead">Only approved public documents are published here.</p>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
