export type Treatment = {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  duration: string;
  image: string;
  number: string;
};

export const treatments: Treatment[] = [
  {
    slug: "skin-rejuvenation",
    name: "Skin rejuvenation",
    category: "Skin health",
    shortDescription: "Restore luminosity and support your skin's natural rhythm.",
    description:
      "A considered approach to skin renewal, tailored to your skin, goals and comfort. Your specialist will recommend an appropriate treatment plan after a consultation.",
    duration: "45–60 min",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85",
    number: "01",
  },
  {
    slug: "advanced-facials",
    name: "Advanced facials",
    category: "Skin rituals",
    shortDescription: "Targeted treatments with a little room to exhale.",
    description:
      "Thoughtful, results-led facial treatments that combine professional techniques with a restorative experience. Each session is adapted to your skin on the day.",
    duration: "50–75 min",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85",
    number: "02",
  },
  {
    slug: "laser-treatments",
    name: "Laser treatments",
    category: "Technology",
    shortDescription: "Precision-led technology, guided by expert care.",
    description:
      "A consultation-led range of laser treatments for selected skin concerns. Suitability, expected outcomes and aftercare are discussed before treatment.",
    duration: "30–60 min",
    image:
      "https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=1200&q=85",
    number: "03",
  },
  {
    slug: "injectables",
    name: "Injectables",
    category: "Aesthetic care",
    shortDescription: "Subtle, considered enhancements. Always personal.",
    description:
      "Aesthetic consultations and treatments delivered by qualified practitioners, with an emphasis on individual assessment, informed consent and natural-looking outcomes.",
    duration: "30–45 min",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
    number: "04",
  },
];

export const specialists = [
  {
    name: "Dr. Elise Morgan",
    role: "Medical Director",
    focus: "Skin health & aesthetic medicine",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Amara Ellis",
    role: "Aesthetic Practitioner",
    focus: "Laser & skin rejuvenation",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Mia Bennett",
    role: "Lead Skin Therapist",
    focus: "Advanced facials & skin rituals",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=85",
  },
];

export const articles = [
  {
    slug: "getting-to-know-your-skin",
    category: "Skin notes",
    date: "May 14, 2026",
    title: "Getting to know your skin, before treating it",
    excerpt:
      "Good skin decisions start with curiosity, a little patience and a plan made for you.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1200&q=85",
    readTime: "5 min read",
  },
  {
    slug: "the-case-for-consistency",
    category: "The essentials",
    date: "April 28, 2026",
    title: "The case for consistency over complicated routines",
    excerpt:
      "A thoughtful routine is one you can actually live with. Here's where to begin.",
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1200&q=85",
    readTime: "4 min read",
  },
  {
    slug: "a-more-personal-approach",
    category: "Inside Auréle",
    date: "April 09, 2026",
    title: "A more personal approach to aesthetic care",
    excerpt:
      "Why the best treatment plan is a conversation, not a checklist.",
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1200&q=85",
    readTime: "6 min read",
  },
];

export const testimonials = [
  {
    quote:
      "From the first consultation, I felt listened to. Everything was explained clearly and the whole experience felt considered.",
    name: "Olivia R.",
    detail: "Auréle client",
  },
  {
    quote:
      "The space is beautiful, but it is the people who make it. I never feel rushed and my treatment plan feels genuinely personal.",
    name: "Sophie L.",
    detail: "Auréle client",
  },
  {
    quote:
      "A calm, thoughtful experience from beginning to end. I finally have a routine that makes sense for my skin.",
    name: "Maya T.",
    detail: "Auréle client",
  },
];
