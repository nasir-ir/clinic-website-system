import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BookingForm } from "@/components/forms/booking-form";

export const metadata = {
  title: "Contact",
  description: "Get in touch with the Auréle team.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero page-hero-split contact-hero">
        <div>
          <p className="eyebrow">We'd love to hear from you</p>
          <h1>Let's start<br /><em>a conversation.</em></h1>
          <p className="page-lede">Questions, curiosities or ready to begin? We're all ears.</p>
        </div>
        <div className="contact-details">
          <div><MapPin size={18} /><p>{siteConfig.address}</p></div>
          <div><Phone size={18} /><a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a></div>
          <div><Mail size={18} /><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div>
        </div>
      </section>
      <section className="contact-form-section section-pad">
        <div>
          <p className="eyebrow">A note to our team</p>
          <h2>Tell us a<br /><em>little more.</em></h2>
          <p>Share what you're looking for and our team will help you find the right next step.</p>
        </div>
        <BookingForm />
      </section>
    </>
  );
}
