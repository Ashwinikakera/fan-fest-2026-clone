import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

type Props = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export default function Card({ icon: Icon, title, text }: Props) {
  return (
    <motion.article whileHover={{ y: -8 }} className="soft-card min-h-[242px] p-7 hover:border-flame/50 hover:bg-[#19191f]">
      <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-flame/15 text-flame">
        <Icon size={23} aria-hidden="true" />
      </div>
      <h3 className="text-lg font-extrabold text-bone">{title}</h3>
      <p className="mt-4 leading-7 text-muted">{text}</p>
    </motion.article>
  );
}
