import Image from "next/image";

type Specialist = {
  name: string;
  role: string;
  focus: string;
  image: string;
};

export function SpecialistCard({ specialist }: { specialist: Specialist }) {
  return (
    <article className="specialist-card">
      <div className="specialist-image">
        <Image src={specialist.image} alt={specialist.name} fill sizes="(max-width: 700px) 85vw, 30vw" />
      </div>
      <div className="specialist-copy">
        <div>
          <h3>{specialist.name}</h3>
          <p>{specialist.role}</p>
        </div>
        <span>{specialist.focus}</span>
      </div>
    </article>
  );
}
