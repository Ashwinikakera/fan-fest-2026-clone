import { ArrowRight } from "lucide-react";
import { ComponentPropsWithoutRef } from "react";

type ButtonProps = ComponentPropsWithoutRef<"a"> & {
  variant?: "primary" | "ghost";
  showIcon?: boolean;
};

export default function Button({ children, className = "", variant = "primary", showIcon = false, ...props }: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-flame text-white shadow-button hover:-translate-y-0.5 hover:bg-[#ff4c50]"
      : "border border-line bg-white/5 text-bone hover:border-flame hover:text-white";

  return (
    <a className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-extrabold transition ${styles} ${className}`} {...props}>
      {children}
      {showIcon && <ArrowRight size={18} aria-hidden="true" />}
    </a>
  );
}
