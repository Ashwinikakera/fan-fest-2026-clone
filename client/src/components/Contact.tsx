import { FormEvent, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { submitContact } from "../services/api";

export default function Contact() {
  const [status, setStatus] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      await submitContact(data);
      setStatus("Message sent.");
      event.currentTarget.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to send.");
    }
  }

  return (
    <section id="contact" className="border-b border-line py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1fr]">
        <div>
          <SectionHeader eyebrow="Contact" title="Need The Team?" text="For partnership, press, accessibility, and application questions, send a note to the FanFest crew." />
          <div className="mt-8 space-y-4 text-muted">
            <p className="flex items-center gap-3"><Mail size={18} className="text-flame" /> hello@fanfest2026.com</p>
            <p className="flex items-center gap-3"><Phone size={18} className="text-flame" /> +91 98765 43210</p>
            <p className="flex items-center gap-3"><MapPin size={18} className="text-flame" /> Mumbai, India</p>
          </div>
        </div>
        <form onSubmit={onSubmit} className="rounded-lg border border-line bg-panel/70 p-6">
          <label><span className="label-text">Name *</span><input className="input-field" name="name" required /></label>
          <label className="mt-5 block"><span className="label-text">Email *</span><input className="input-field" type="email" name="email" required /></label>
          <label className="mt-5 block"><span className="label-text">Message *</span><textarea className="input-field min-h-36" name="message" required /></label>
          <button className="mt-6 rounded-full bg-flame px-6 py-3 font-extrabold text-white shadow-button transition hover:-translate-y-0.5">Send Message</button>
          {status && <p className="mt-4 text-sm font-bold text-lime">{status}</p>}
        </form>
      </div>
    </section>
  );
}
