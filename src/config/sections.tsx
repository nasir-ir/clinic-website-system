import type { ReactNode } from "react";
import {
  HomeCtaSection,
  IntroSection,
  JournalSection,
  PhilosophySection,
  ProofSection,
  SpecialistsSection,
  TestimonialSection,
  TreatmentSection,
} from "@/components/sections/home-sections";

export type HomeSectionId =
  | "intro"
  | "treatments"
  | "philosophy"
  | "proof"
  | "specialists"
  | "testimonials"
  | "journal"
  | "closing-cta";

// Change `enabled` or reorder these entries to adapt the homepage per clinic.
export const homeSectionConfig: Array<{
  id: HomeSectionId;
  enabled: boolean;
}> = [
  { id: "intro", enabled: true },
  { id: "treatments", enabled: true },
  { id: "philosophy", enabled: true },
  { id: "proof", enabled: true },
  { id: "specialists", enabled: true },
  { id: "testimonials", enabled: true },
  { id: "journal", enabled: true },
  { id: "closing-cta", enabled: true },
];

export const homeSectionRegistry: Record<HomeSectionId, () => ReactNode> = {
  intro: () => <IntroSection />,
  treatments: () => <TreatmentSection />,
  philosophy: () => <PhilosophySection />,
  proof: () => <ProofSection />,
  specialists: () => <SpecialistsSection />,
  testimonials: () => <TestimonialSection />,
  journal: () => <JournalSection />,
  "closing-cta": () => <HomeCtaSection />,
};
