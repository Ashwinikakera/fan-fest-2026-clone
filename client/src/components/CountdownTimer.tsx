import { useCountdown } from "../hooks/useCountdown";

export default function CountdownTimer() {
  const time = useCountdown();
  const items = [
    ["Days", time.days],
    ["Hours", time.hours],
    ["Minutes", time.minutes],
    ["Seconds", time.seconds]
  ];

  return (
    <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 pt-8 sm:grid-cols-4">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-lg border border-line bg-panel/60 px-4 py-5 text-center">
          <div className="font-display text-5xl leading-none text-bone">{String(value).padStart(2, "0")}</div>
          <div className="mt-1 text-xs font-bold uppercase tracking-[0.24em] text-muted">{label}</div>
        </div>
      ))}
    </div>
  );
}
