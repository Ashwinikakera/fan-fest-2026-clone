import Card from "./Card";
import SectionHeader from "./SectionHeader";
import { perks } from "../utils/data";

export default function Events() {
  return (
    <section id="events" className="border-b border-line bg-[#0c0c0f] py-24">
      <div className="section-shell">
        <SectionHeader center eyebrow="Creator Perks" title="What You Get" text="Every creator who joins FanFest 2026 gets a full support package designed to help you shine." />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {perks.map((perk, index) => (
            <div key={perk.title} className="relative">
              <span className="absolute right-6 top-5 z-10 font-display text-5xl text-white/5">{String(index + 1).padStart(2, "0")}</span>
              <Card {...perk} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
