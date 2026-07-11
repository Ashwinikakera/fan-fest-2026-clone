import SectionHeader from "./SectionHeader";
import { sponsors } from "../utils/data";

export default function Sponsors() {
  return (
    <section className="border-b border-line bg-[#0c0c0f] py-24">
      <div className="section-shell">
        <SectionHeader center eyebrow="Sponsors" title="Built With Creator-First Brands" />
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {sponsors.map((sponsor) => (
            <div key={sponsor} className="grid h-24 place-items-center rounded-lg border border-line bg-panel/60 font-display text-3xl text-muted transition hover:border-flame hover:text-bone">
              {sponsor}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
