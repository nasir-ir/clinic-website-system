import Image from "next/image";
import { notFound } from "next/navigation";
import { treatments } from "@/config/content";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return treatments.map((treatment) => ({ slug: treatment.slug }));
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = treatments.find((item) => item.slug === slug);

  if (!treatment) {
    notFound();
  }

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero-copy">
          <p className="eyebrow">{treatment.category} / Treatment {treatment.number}</p>
          <h1>{treatment.name.split(" ").slice(0, -1).join(" ")} <em>{treatment.name.split(" ").slice(-1)}</em></h1>
          <p className="page-lede">{treatment.shortDescription}</p>
          <div className="detail-facts"><span>Appointment</span><strong>{treatment.duration}</strong></div>
          <Button href="/booking/" showArrow>Enquire about this treatment</Button>
        </div>
        <div className="detail-hero-image">
          <Image src={treatment.image} alt="" fill sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
      </section>
      <section className="detail-body section-pad">
        <p className="eyebrow">A little more detail</p>
        <div>
          <h2>Care, with<br /><em>you in mind.</em></h2>
          <p>{treatment.description}</p>
          <p>
            Your journey begins with a consultation. We will talk through your
            concerns, suitability, expected outcomes and aftercare before making
            any decisions together.
          </p>
          <Button href="/booking/" variant="outline" showArrow>Arrange a consultation</Button>
        </div>
      </section>
    </>
  );
}
