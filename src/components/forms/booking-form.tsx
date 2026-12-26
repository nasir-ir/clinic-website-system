"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { treatments } from "@/config/content";

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={34} strokeWidth={1.4} />
        <p className="eyebrow">Request received</p>
        <h3>Thank you. We'll be in touch.</h3>
        <p>This is a front-end demo. The live version will connect to the client's submission workflow.</p>
        <button type="button" className="text-button" onClick={() => setSubmitted(false)}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Your name
          <input name="name" placeholder="Full name" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" placeholder="you@example.com" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Phone number
          <input name="phone" type="tel" placeholder="Your phone number" required />
        </label>
        <label>
          Interested in
          <select name="treatment" defaultValue="">
            <option value="" disabled>Select a treatment</option>
            {treatments.map((treatment) => (
              <option key={treatment.slug} value={treatment.name}>
                {treatment.name}
              </option>
            ))}
            <option value="Not sure yet">I'm not sure yet</option>
          </select>
        </label>
      </div>
      <label>
        Anything you'd like us to know? <span>(Optional)</span>
        <textarea name="message" rows={4} placeholder="Tell us a little about what you're looking for..." />
      </label>
      <div className="form-submit-row">
        <p>By submitting, you agree to be contacted about your enquiry.</p>
        <button type="submit" className="button-base button-primary button-lg">
          Send enquiry <ArrowUpRight size={16} />
        </button>
      </div>
    </form>
  );
}
