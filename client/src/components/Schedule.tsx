import SectionHeader from "./SectionHeader";
import { schedule, timeline } from "../utils/data";

export default function Schedule() {
  return (
    <section id="schedule" className="border-b border-line bg-[#0c0c0f] py-24">
      <div className="section-shell">
        <SectionHeader center eyebrow="Key Dates" title="Application Timeline" />
        <div className="mx-auto mt-14 max-w-4xl">
          {timeline.map((item, index) => (
            <div key={item.title} className="grid gap-5 border-t border-line py-7 sm:grid-cols-[72px_1fr]">
              <div className="font-display text-5xl text-flame">{index + 1}</div>
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-flame">{item.date}</p>
                <h3 className="mt-2 text-xl font-extrabold">{item.title}</h3>
                <p className="mt-2 leading-7 text-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {schedule.map((item) => (
            <article key={item.day} className="soft-card p-6">
              <p className="eyebrow text-[0.65rem]">{item.day} / {item.date}</p>
              <h3 className="mt-5 text-xl font-extrabold">{item.title}</h3>
              <p className="mt-4 text-muted">{item.time}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
