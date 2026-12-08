"use client";

import { useEffect, useState } from "react";

export function LocalClock() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat("tr-TR", {
        timeZone: "Europe/Istanbul",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setTime(formatted);
    };

    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return <time suppressHydrationWarning>{time}</time>;
}
