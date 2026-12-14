"use client";

import { useEffect, useState } from "react";
import { CalendarClock } from "lucide-react";

/** The NRMP Match Day is the third Friday of March. */
function thirdFridayOfMarch(year: number): Date {
  const d = new Date(Date.UTC(year, 2, 1));
  const firstFridayOffset = (5 - d.getUTCDay() + 7) % 7; // Fri = 5
  const day = 1 + firstFridayOffset + 14;
  // 12:00 UTC so the date is stable across US time zones
  return new Date(Date.UTC(year, 2, day, 12, 0, 0));
}

/** The next upcoming Match Day from now. */
function nextMatchDay(now: Date): Date {
  const thisYear = thirdFridayOfMarch(now.getUTCFullYear());
  return now <= thisYear
    ? thisYear
    : thirdFridayOfMarch(now.getUTCFullYear() + 1);
}

interface Parts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function diff(target: Date, now: Date): Parts {
  let s = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  const days = Math.floor(s / 86400);
  s -= days * 86400;
  const hours = Math.floor(s / 3600);
  s -= hours * 3600;
  const minutes = Math.floor(s / 60);
  const seconds = s - minutes * 60;
  return { days, hours, minutes, seconds };
}

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex min-w-[64px] items-center justify-center rounded-xl bg-white/10 px-3 py-3 text-3xl font-bold tabular-nums text-white ring-1 ring-white/15 backdrop-blur sm:min-w-[84px] sm:px-5 sm:py-4 sm:text-4xl">
        {String(value).padStart(2, "0")}
      </div>
      <span className="mt-2 text-[11px] font-medium uppercase tracking-wider text-navy-100/80">
        {label}
      </span>
    </div>
  );
}

export function MatchCountdown() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // Avoid hydration mismatch: render a stable shell until mounted.
  const target = nextMatchDay(now ?? new Date());
  const parts = now ? diff(target, now) : { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const dateLabel = target.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-800 via-navy-700 to-navy-900 px-6 py-10 shadow-card-hover sm:px-10 sm:py-12">
          {/* soft accent glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl"
          />
          <div className="relative flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="max-w-md">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-teal-200 ring-1 ring-white/15">
                <CalendarClock className="h-3.5 w-3.5" />
                Countdown to Match Day
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                The Match is coming.
              </h2>
              <p className="mt-2 text-pretty leading-relaxed text-navy-100/85">
                Next NRMP Match Day is{" "}
                <span className="font-semibold text-white">{dateLabel}</span>.
                Keep going, you&apos;re closer than you think.
              </p>
            </div>

            <div
              className="flex items-start gap-3 sm:gap-4"
              suppressHydrationWarning
            >
              <Unit value={parts.days} label="Days" />
              <Unit value={parts.hours} label="Hours" />
              <Unit value={parts.minutes} label="Minutes" />
              <Unit value={parts.seconds} label="Seconds" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
