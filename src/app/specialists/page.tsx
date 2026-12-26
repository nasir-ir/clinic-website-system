import { specialists } from "@/config/content";
import { SpecialistCard } from "@/components/ui/specialist-card";

export const metadata = {
  title: "Our specialists",
  description: "Meet the people behind Auréle's thoughtful approach to care.",
};

export default function SpecialistsPage() {
  return (
    <>
      <section className="page-hero page-hero-centered">
        <p className="eyebrow">Good people. Good hands.</p>
        <h1>Meet your<br /><em>people.</em></h1>
        <p className="page-lede">A team of thoughtful specialists who take the time to understand you.</p>
      </section>
      <section className="specialists-section section-pad">
        <div className="specialist-grid">
          {specialists.map((specialist) => (
            <SpecialistCard key={specialist.name} specialist={specialist} />
          ))}
        </div>
      </section>
    </>
  );
}
