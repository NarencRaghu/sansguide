"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  GraduationCap,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { ADVICE_TRACKS } from "@/data/advice";
import type { AdvicePerson, AdviceSection } from "@/data/advice";
import type { LucideIcon } from "lucide-react";

const TRACK_ICON: Record<string, LucideIcon> = {
  "program-director": GraduationCap,
  resident: Stethoscope,
  student: UserRound,
};

function PersonCard({ person }: { person: AdvicePerson }) {
  return (
    <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-left">
      {person.photo ? (
        <Image
          src={person.photo}
          alt={person.name}
          width={400}
          height={500}
          sizes="192px"
          className="h-auto w-44 shrink-0 rounded-2xl object-contain shadow-card-hover ring-1 ring-white sm:w-48"
        />
      ) : (
        <div className="flex h-44 w-44 shrink-0 items-center justify-center rounded-2xl bg-navy-700 text-4xl font-semibold text-white shadow-card">
          {person.name.charAt(0)}
        </div>
      )}
      <div>
        <p className="text-xl font-semibold text-navy-900">{person.name}</p>
        <p className="mt-1 text-sm leading-relaxed text-navy-500">
          {person.role}
        </p>
      </div>
    </div>
  );
}

function Section({ section }: { section: AdviceSection }) {
  return (
    <section className="mb-14">
      <div className="mb-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-navy-100" />
        <h3 className="text-center text-lg font-bold tracking-tight text-navy-900 sm:text-xl">
          {section.heading}
        </h3>
        <span className="h-px flex-1 bg-navy-100" />
      </div>

      {section.person && (
        <div className="mb-8 rounded-2xl border border-navy-100 bg-gradient-to-br from-navy-50/70 to-teal-50/40 p-6 sm:p-8">
          <PersonCard person={section.person} />
        </div>
      )}

      {section.intro && (
        <p className="mb-6 text-center text-sm italic text-navy-500">
          {section.intro}
        </p>
      )}

      <div className="space-y-5">
        {section.qa.map((item, i) => (
          <article
            key={i}
            className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover"
          >
            <div className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-semibold text-teal-700">
                {i + 1}
              </span>
              <div className="min-w-0">
                <p className="font-semibold leading-snug text-navy-900">
                  {item.q}
                </p>
                {item.a ? (
                  item.a.split("\n\n").map((para, j) => (
                    <p
                      key={j}
                      className="mt-3 leading-relaxed text-navy-600"
                    >
                      {para}
                    </p>
                  ))
                ) : (
                  <p className="mt-3 text-sm italic text-navy-400">
                    Answer coming soon.
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AdviceView() {
  const [active, setActive] = useState(ADVICE_TRACKS[0].slug);
  const track =
    ADVICE_TRACKS.find((t) => t.slug === active) ?? ADVICE_TRACKS[0];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-navy-100 bg-gradient-to-b from-navy-50/70 via-teal-50/20 to-white">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-teal-200/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-3xl px-4 pb-10 pt-10 text-center sm:px-6 sm:pt-12 lg:px-8">
          <div className="mb-6 flex justify-start">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 transition-colors hover:text-teal-800"
            >
              <ChevronLeft className="h-4 w-4" />
              Back to home
            </Link>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-teal-700">
            Student Access to NeuroSurgery
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
            Advice &amp; Insights
          </h1>
          <div className="mx-auto mt-5 max-w-2xl space-y-4 text-pretty leading-relaxed text-navy-600">
            <p>
              The journey toward a career in neurosurgery looks a little
              different for everyone. We&apos;ve gathered advice, experiences,
              and insights from a program director, neurosurgery residents, and
              medical students at different stages of training to share their
              perspectives along the way.
            </p>
            <p>
              We hope their experiences offer guidance, encouragement, and a
              little reassurance as you navigate your own journey. Whether
              you&apos;re just starting to explore neurosurgery or preparing for
              the next steps, we hope you find something here that inspires you,
              helps you grow, and reminds you that you don&apos;t have to figure
              it all out on your own. We wish you the best of luck in your
              journey!
            </p>
          </div>
        </div>
      </section>

      {/* Track selector */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="-mt-6 grid gap-3 sm:grid-cols-3">
          {ADVICE_TRACKS.map((t) => {
            const Icon = TRACK_ICON[t.slug] ?? UserRound;
            const isActive = t.slug === active;
            return (
              <button
                key={t.slug}
                type="button"
                onClick={() => setActive(t.slug)}
                className={`group flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                  isActive
                    ? "border-teal-300 bg-white shadow-card-hover ring-1 ring-teal-200"
                    : "border-navy-100 bg-white/70 shadow-card hover:border-teal-200 hover:bg-white"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isActive
                      ? "bg-teal-600 text-white"
                      : "bg-navy-50 text-navy-600 group-hover:bg-teal-50 group-hover:text-teal-700"
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-navy-400">
                    {t.label}
                  </span>
                  <span className="block text-sm font-semibold leading-tight text-navy-900">
                    {t.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            {track.title}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-navy-500">{track.blurb}</p>
        </div>

        {track.sections.map((s) => (
          <Section key={s.heading} section={s} />
        ))}
      </div>
    </div>
  );
}
