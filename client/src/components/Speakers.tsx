import SectionHeader from "./SectionHeader";
import { speakers } from "../utils/data";

export default function Speakers() {
  return (
    <section id="speakers" className="border-b border-line py-24">
      <div className="section-shell">
        <SectionHeader eyebrow="Featured Creators" title="Creator Voices On Stage" text="The reference experience is application-led, so this section stays compact while supporting a real event speaker lineup." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {speakers.map((speaker) => (
            <article key={speaker.name} className="overflow-hidden rounded-lg border border-line bg-panel">
              <img src={speaker.image} alt={speaker.name} loading="lazy" className="aspect-[4/5] w-full object-cover grayscale transition duration-500 hover:grayscale-0" />
              <div className="p-5">
                <h3 className="text-xl font-extrabold">{speaker.name}</h3>
                <p className="text-flame">{speaker.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
