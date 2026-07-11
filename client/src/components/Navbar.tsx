import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-xl">
      <div className="section-shell flex h-[76px] items-center justify-between">
        <a href="#home" className="font-display text-[1.6rem] uppercase leading-none text-bone">
          Fan<span className="text-flame">Fest</span> 2026
        </a>
        <a href="#apply" className="rounded-full bg-flame px-5 py-3 text-sm font-extrabold text-white shadow-button transition hover:-translate-y-0.5 hover:bg-[#ff4c50]">
          Apply Now
        </a>
      </div>
    </motion.nav>
  );
}
