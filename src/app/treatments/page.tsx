import { treatments } from "@/config/content";
import { TreatmentCard } from "@/components/ui/treatment-card";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = {
  title: "Treatments",
  description: "Explore the skin and aesthetic treatments at Auréle.",
};

export default function TreatmentsPage() {
  return (
    <>
      <section className="page-hero page-hero-centered">
        <p className="eyebrow">A considered collection</p>
        <h1>Find what feels<br /><em>right for you.</em></h1>
        <p className="page-lede">
          Thoughtful treatments, selected with care and tailored to your skin.
        </p>
      </section>
      <section className="catalogue-section section-pad">
        <div className="catalogue-topline">
          <span>Our treatments</span>
          <span>{String(treatments.length).padStart(2, "0")} treatments</span>
        </div>
        <div className="treatment-grid catalogue-grid">
          {treatments.map((treatment) => (
            <TreatmentCard key={treatment.slug} treatment={treatment} />
          ))}
        </div>
      </section>
    </>
  );
}
