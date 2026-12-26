import { BookingForm } from "@/components/forms/booking-form";

export const metadata = {
  title: "Book a consultation",
  description: "Start a conversation with the Auréle team.",
};

export default function BookingPage() {
  return (
    <>
      <section className="page-hero page-hero-centered booking-page-hero">
        <p className="eyebrow">Your first step</p>
        <h1>Let's make time<br /><em>for you.</em></h1>
        <p className="page-lede">Tell us a little about what you're looking for. We'll be in touch to find a time to talk.</p>
      </section>
      <section className="booking-page-form section-pad">
        <BookingForm />
      </section>
    </>
  );
}
