"use client";

import { FormEvent, useState } from "react";
import { EMAIL, services, WHATSAPP } from "@/lib/site";

type Enquiry = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

function readEnquiry(form: HTMLFormElement): Enquiry {
  const data = new FormData(form);
  return {
    name: String(data.get("name") ?? "").trim(),
    phone: String(data.get("phone") ?? "").trim(),
    service: String(data.get("service") ?? "").trim(),
    message: String(data.get("message") ?? "").trim(),
  };
}

function enquiryText(fields: Enquiry) {
  return [
    "Assalam o Alaikum, Amir Construction Group.",
    `Name: ${fields.name}`,
    `Phone: ${fields.phone}`,
    `Service: ${fields.service}`,
    `Details: ${fields.message}`,
  ].join("\n");
}

export function QuoteForm() {
  const [status, setStatus] = useState("");

  function onWhatsApp(form: HTMLFormElement | null) {
    if (!form?.reportValidity()) return;
    const text = enquiryText(readEnquiry(form));
    setStatus("Opening WhatsApp…");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }

  function onEmail(form: HTMLFormElement | null) {
    if (!form?.reportValidity()) return;
    const text = enquiryText(readEnquiry(form));
    setStatus("Opening your email app…");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Job enquiry — Amir Construction Group")}&body=${encodeURIComponent(text)}`;
  }

  return (
    <form
      className="quote"
      onSubmit={(event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onWhatsApp(event.currentTarget);
      }}
    >
      <h3>Request a quote</h3>
      <p className="form-note">Opens WhatsApp with your message ready to send for a fast site visit. Nothing is stored on this page.</p>
      <label>
        Name
        <input name="name" type="text" autoComplete="name" required maxLength={80} />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" required maxLength={20} placeholder="03xx xxxxxxx" />
      </label>
      <label>
        Service
        <select name="service" required defaultValue="">
          <option value="">Choose one</option>
          {services.map((service) => (
            <option key={service.title}>{service.title}</option>
          ))}
        </select>
      </label>
      <label>
        What do you need?
        <textarea name="message" rows={4} required maxLength={600} placeholder="Site, size, or the problem to fix" />
      </label>
      <div className="form-actions">
        <button type="submit">Send on WhatsApp</button>
        <button type="button" className="ghost" onClick={(event) => onEmail(event.currentTarget.form)}>
          Email instead
        </button>
      </div>
      <p className="form-status" role="status">
        {status}
      </p>
    </form>
  );
}
