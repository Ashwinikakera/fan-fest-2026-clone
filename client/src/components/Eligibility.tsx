import SectionHeader from "./SectionHeader";
import { creatorTypes } from "../utils/data";

export default function Eligibility() {
  return (
    <section className="border-b border-line py-24">
      <div className="section-shell">
        <SectionHeader center eyebrow="Eligibility" title="Who Can Apply?" text="We welcome creators across every niche, platform, and audience size. If you create - this is for you." />
        <div className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-3">
          {creatorTypes.map((type) => (
            <span key={type} className="rounded-full border border-line bg-white/[0.03] px-5 py-3 text-sm font-bold text-bone transition hover:border-flame hover:bg-flame/10">
              {type}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
