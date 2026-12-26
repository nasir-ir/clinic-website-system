import { Hero } from "@/components/sections/hero";
import {
  homeSectionConfig,
  homeSectionRegistry,
} from "@/config/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      {homeSectionConfig
        .filter((section) => section.enabled)
        .map((section) => (
          <div key={section.id}>{homeSectionRegistry[section.id]()}</div>
        ))}
    </>
  );
}
