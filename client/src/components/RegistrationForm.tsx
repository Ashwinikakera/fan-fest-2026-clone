import { FormEvent, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { submitRegistration } from "../services/api";
import { interests, platforms } from "../utils/data";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "",
  city: "",
  handle: "",
  niche: "",
  followerRange: "",
  viewRange: "",
  profileLink: "",
  socialLinks: "",
  bio: "",
  experience: "",
  referral: "",
  terms: false,
  mediaConsent: false,
  updates: true
};

export default function RegistrationForm() {
  const [form, setForm] = useState(emptyForm);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field: keyof typeof emptyForm, value: string | boolean) => setForm((current) => ({ ...current, [field]: value }));
  const toggle = (value: string, setter: Dispatch<SetStateAction<string[]>>) => setter((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("");
    setLoading(true);
    try {
      await submitRegistration({ ...form, platforms: selectedPlatforms, interests: selectedInterests });
      setStatus("Application submitted. We will review it within 5-7 business days.");
      setForm(emptyForm);
      setSelectedPlatforms([]);
      setSelectedInterests([]);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to submit right now.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="apply" className="border-b border-line py-24">
      <div className="section-shell">
        <div className="mx-auto max-w-4xl rounded-lg border border-line bg-panel/80 p-5 sm:p-8 lg:p-10">
          <div className="text-center">
            <h2 className="display-title text-[clamp(3.3rem,7vw,5.25rem)]">Apply as a Creator</h2>
            <p className="mt-4 text-muted">Fill in the form below and we'll review your application within 5-7 business days.</p>
          </div>
          <form onSubmit={onSubmit} className="mt-10 space-y-10">
            <fieldset>
              <legend className="mb-5 text-xl font-extrabold">Personal Information</legend>
              <div className="grid gap-5 md:grid-cols-2">
                <Input label="First Name *" value={form.firstName} onChange={(v) => update("firstName", v)} required />
                <Input label="Last Name *" value={form.lastName} onChange={(v) => update("lastName", v)} required />
                <Input type="email" label="Email Address *" value={form.email} onChange={(v) => update("email", v)} required />
                <Input label="Phone Number" value={form.phone} onChange={(v) => update("phone", v)} />
                <Select label="Country *" value={form.country} onChange={(v) => update("country", v)} options={["India", "United States", "United Kingdom", "Canada", "Australia", "Philippines", "Indonesia", "Brazil", "Other"]} required />
                <Input label="City" value={form.city} onChange={(v) => update("city", v)} />
              </div>
            </fieldset>
            <fieldset className="border-t border-line pt-8">
              <legend className="mb-5 text-xl font-extrabold">Creator Profile</legend>
              <div className="grid gap-5 md:grid-cols-2">
                <Input label="Primary Creator Handle / Name *" value={form.handle} onChange={(v) => update("handle", v)} required />
                <Select label="Content Niche *" value={form.niche} onChange={(v) => update("niche", v)} options={["Gaming & Esports", "Lifestyle & Vlogging", "Fashion & Beauty", "Food & Cooking", "Fitness & Health", "Tech & Reviews", "Music & Entertainment", "Education & How-to", "Travel", "Art & Design", "Comedy & Skits", "Other"]} required />
                <Select label="Total Followers / Subscribers *" value={form.followerRange} onChange={(v) => update("followerRange", v)} options={["1K - 10K", "10K - 50K", "50K - 100K", "100K - 500K", "500K - 1M", "1M+"]} required />
                <Select label="Average Views per Post" value={form.viewRange} onChange={(v) => update("viewRange", v)} options={["Under 1K", "1K - 10K", "10K - 50K", "50K - 100K", "100K - 500K", "500K+"]} />
                <Input label="Primary Channel / Profile Link *" value={form.profileLink} onChange={(v) => update("profileLink", v)} required />
                <Input label="Other Social Media Links" value={form.socialLinks} onChange={(v) => update("socialLinks", v)} />
              </div>
              <CheckboxGroup title="Primary Platform(s) *" values={platforms} selected={selectedPlatforms} onToggle={(value) => toggle(value, setSelectedPlatforms)} />
            </fieldset>
            <fieldset className="border-t border-line pt-8">
              <legend className="mb-5 text-xl font-extrabold">Participation Preferences</legend>
              <CheckboxGroup title="Interested In (Select all that apply)" values={interests} selected={selectedInterests} onToggle={(value) => toggle(value, setSelectedInterests)} />
              <Textarea label="Tell Us About Yourself & Why You Want to Join *" value={form.bio} onChange={(v) => update("bio", v)} required />
              <Textarea label="Previous Event Experience" value={form.experience} onChange={(v) => update("experience", v)} />
              <Select label="How Did You Hear About FanFest 2026?" value={form.referral} onChange={(v) => update("referral", v)} options={["Instagram", "YouTube", "TikTok", "From another creator", "Email / Newsletter", "Google Search", "Other"]} />
            </fieldset>
            <div className="space-y-3 border-t border-line pt-8">
              <Check label="I agree to FanFest 2026's Terms & Conditions and Creator Code of Conduct. *" checked={form.terms} onChange={(v) => update("terms", v)} required />
              <Check label="I consent to photos and videos of me being used in FanFest marketing materials." checked={form.mediaConsent} onChange={(v) => update("mediaConsent", v)} />
              <Check label="Keep me updated with FanFest news and future opportunities." checked={form.updates} onChange={(v) => update("updates", v)} />
            </div>
            <button disabled={loading} className="w-full rounded-full bg-flame px-7 py-4 font-extrabold text-white shadow-button transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? "Submitting..." : "Submit My Application ->"}
            </button>
            {status && <p className="text-center text-sm font-bold text-lime">{status}</p>}
            <p className="text-center text-sm text-muted">Applications close June 30, 2026. We'll respond within 5-7 business days. Limited spots available.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Input({ label, value, onChange, type = "text", required = false }: { label: string; value: string; onChange: (value: string) => void; type?: string; required?: boolean }) {
  return <label><span className="label-text">{label}</span><input className="input-field" type={type} value={value} onChange={(event) => onChange(event.target.value)} required={required} /></label>;
}

function Select({ label, value, onChange, options, required = false }: { label: string; value: string; onChange: (value: string) => void; options: string[]; required?: boolean }) {
  return (
    <label>
      <span className="label-text">{label}</span>
      <select className="input-field" value={value} onChange={(event) => onChange(event.target.value)} required={required}>
        <option value="">Select one</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}

function Textarea({ label, value, onChange, required = false }: { label: string; value: string; onChange: (value: string) => void; required?: boolean }) {
  return <label className="mt-5 block"><span className="label-text">{label}</span><textarea className="input-field min-h-32 resize-y" value={value} onChange={(event) => onChange(event.target.value)} required={required} /></label>;
}

function CheckboxGroup({ title, values, selected, onToggle }: { title: string; values: string[]; selected: string[]; onToggle: (value: string) => void }) {
  return (
    <div className="mt-5">
      <p className="label-text">{title}</p>
      <div className="flex flex-wrap gap-3">
        {values.map((value) => (
          <button type="button" key={value} onClick={() => onToggle(value)} className={`rounded-full border px-4 py-2 text-sm font-bold transition ${selected.includes(value) ? "border-flame bg-flame text-white" : "border-line bg-ink text-muted hover:border-flame"}`}>
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}

function Check({ label, checked, onChange, required = false }: { label: string; checked: boolean; onChange: (value: boolean) => void; required?: boolean }) {
  return <label className="flex items-start gap-3 text-sm text-muted"><input className="mt-1 accent-flame" type="checkbox" checked={checked} required={required} onChange={(event) => onChange(event.target.checked)} /><span>{label}</span></label>;
}
