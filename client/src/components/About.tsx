import Card from "./Card";
import SectionHeader from "./SectionHeader";
import { features } from "../utils/data";

export default function About() {
  return (
    <section id="about" className="border-b border-line py-24">
      <div className="section-shell">
        <SectionHeader eyebrow="What Is FanFest 2026" title="Where Creators Meet Their Fans" text="Three days of panels, activations, live streams, brand collaborations, and unforgettable fan moments - all under one roof." />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => <Card key={feature.title} {...feature} />)}
        </div>
      </div>
    </section>
  );
}
