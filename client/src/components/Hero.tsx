import { motion } from "framer-motion";
import Button from "./Button";
import CountdownTimer from "./CountdownTimer";
import { stats } from "../utils/data";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen border-b border-line pt-[116px]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px]" />
      <div className="section-shell relative text-center">
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">
          Open Applications - Limited Spots
        </motion.p>
        <motion.h1 initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.08 }} className="display-title mx-auto mt-7 max-w-[620px] text-[clamp(5.7rem,13vw,9.6rem)]">
          Create.<span className="block text-flame">Connect.</span>Dominate.
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mx-auto mt-9 max-w-2xl text-lg leading-9 text-muted sm:text-xl">
          FanFest 2026 is calling on creators like you to be part of the biggest fan-powered event of the year. Share your world, grow your audience, and make history.
        </motion.p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="#apply" showIcon>Apply as a Creator</Button>
          <Button href="#about" variant="ghost">Learn More</Button>
        </div>
        <CountdownTimer />
        <div className="grid gap-3 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="border-t border-line py-6">
              <div className="font-display text-4xl text-bone">{item.value}</div>
              <div className="text-sm font-semibold text-muted">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
