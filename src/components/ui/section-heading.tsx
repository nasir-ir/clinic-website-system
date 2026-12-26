import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("section-heading", `section-heading-${align}`, className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="heading-lg">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
