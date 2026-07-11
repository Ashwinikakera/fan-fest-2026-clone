import { useEffect, useMemo, useState } from "react";

const target = new Date("2026-08-14T10:00:00+05:30").getTime();

export function useCountdown() {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return useMemo(() => {
    const distance = Math.max(target - now, 0);
    const days = Math.floor(distance / 86_400_000);
    const hours = Math.floor((distance / 3_600_000) % 24);
    const minutes = Math.floor((distance / 60_000) % 60);
    const seconds = Math.floor((distance / 1000) % 60);
    return { days, hours, minutes, seconds };
  }, [now]);
}
