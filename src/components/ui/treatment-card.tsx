import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Treatment } from "@/config/content";

export function TreatmentCard({ treatment }: { treatment: Treatment }) {
  return (
    <Link href={`/treatments/${treatment.slug}/`} className="treatment-card">
      <div className="treatment-card-image">
        <Image
          src={treatment.image}
          alt=""
          fill
          sizes="(max-width: 700px) 85vw, (max-width: 1100px) 45vw, 25vw"
        />
        <span className="image-index">{treatment.number}</span>
        <span className="image-arrow" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="treatment-card-copy">
        <p className="eyebrow">{treatment.category}</p>
        <h3>{treatment.name}</h3>
        <p>{treatment.shortDescription}</p>
      </div>
    </Link>
  );
}
