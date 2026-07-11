import { useState } from "react";
import { Plus } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { faqs } from "../utils/data";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="border-b border-line bg-[#0c0c0f] py-24">
      <div className="section-shell">
        <SectionHeader center eyebrow="Frequently Asked Questions" title="Got Questions?" />
        <div className="mx-auto mt-12 max-w-4xl divide-y divide-line rounded-lg border border-line bg-panel/60">
          {faqs.map((item, index) => (
            <button key={item.q} onClick={() => setOpen(open === index ? -1 : index)} className="w-full p-6 text-left">
              <span className="flex items-center justify-between gap-5 text-lg font-extrabold">
                {item.q}
                <Plus className={`shrink-0 transition ${open === index ? "rotate-45 text-flame" : "text-muted"}`} />
              </span>
              {open === index && <span className="mt-4 block leading-7 text-muted">{item.a}</span>}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
