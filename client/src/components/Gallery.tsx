import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { galleryImages } from "../assets/gallery";

export default function Gallery() {
  const [active, setActive] = useState(0);
  const image = galleryImages[active];
  const go = (direction: number) => setActive((current) => (current + direction + galleryImages.length) % galleryImages.length);

  return (
    <section id="gallery" className="border-b border-line py-24">
      <div className="section-shell">
        <SectionHeader eyebrow="Gallery" title="Fan Energy, Built For Screens" text="A carousel-style look at the scale, lights, creator rooms, and fan moments the event is designed around." />
        <div className="mt-12 overflow-hidden rounded-lg border border-line bg-panel">
          <div className="relative aspect-[16/8] min-h-[340px]">
            <img className="h-full w-full object-cover" src={image.src} alt={image.alt} loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <p className="max-w-xl text-lg font-bold text-white">{image.alt}</p>
              <div className="flex gap-2">
                <button aria-label="Previous gallery image" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-ink/80 transition hover:border-flame">
                  <ChevronLeft size={20} />
                </button>
                <button aria-label="Next gallery image" onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-ink/80 transition hover:border-flame">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
