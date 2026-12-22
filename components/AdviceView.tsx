"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { ADVICE_TRACKS } from "@/data/advice";
import type { AdvicePerson, AdviceSection } from "@/data/advice";

function PersonCard({ person }: { person: AdvicePerson }) {
  return (
    <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left">
      {person.photo ? (
        <Image
          src={person.photo}
          alt={person.name}
          width={400}
          height={500}
          sizes="192px"
          className="h-auto w-44 shrink-0 rounded-2xl object-contain shadow-card ring-1 ring-navy-100 sm:w-48"
        />
      ) : (
        <div className="flex h-44 w-44 shrink-0 items-center justify-center rounded-2xl bg-navy-100 text-3xl font-semibold text-navy-500">
          {person.name.charAt(0)}
        </div>
      )}
      <div>
        <p className="text-lg font-semibold text-navy-900">{person.name}</p>
        <div className="mt-1 space-y-0.5 text-sm text-navy-500">
          {person.role.split(";").map((line, i) => (
            <p key={i}>{line.trim()}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

function Section({ section }: { section: AdviceSection }) {
  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
        {section.heading}
      </h2>

      {section.person && (
        <div className="mt-5 rounded-2xl border border-navy-100 bg-gradient-to-br from-navy-50/60 to-teal-50/30 p-6 sm:p-8">
          <PersonCard person={section.person} />
        </div>
      )}

      {section.intro && (
        <p className="mt-4 text-sm italic text-navy-500">{section.intro}</p>
      )}

      <div className="mt-6 space-y-6">
        {section.qa.map((item, i) => (
          <div key={i} className="border-l-2 border-teal-200 pl-4">
            <p className="font-semibold text-navy-900">{item.q}</p>
            {item.a ? (
              item.a.split("\n\n").map((para, j) => (
                <p key={j} className="mt-2 leading-relaxed text-navy-600">
                  {para}
                </p>
              ))
            ) : (
              <p className="mt-2 text-sm italic text-navy-400">
                Answer coming soon.
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function AdviceView() {
  const [active, setActive] = useState(ADVICE_TRACKS[0].slug);
  const track =
    ADVICE_TRACKS.find((t) => t.slug === active) ?? ADVICE_TRACKS[0];

  function selectTrack(slug: string) {
    setActive(slug);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mx-auto mb-10 max-w-3xl text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-teal-700">
          Student Access to NeuroSurgery
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Advice &amp; Insights
        </h1>
        <div className="mt-4 space-y-4 text-pretty leading-relaxed text-navy-600">
          <p>
            The journey toward a career in neurosurgery looks a little different
            for everyone. We&apos;ve gathered advice, experiences, and insights
            from a program director, neurosurgery residents, and medical
            students at different stages of training to share their perspectives
            along the way.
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
      </header>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Sidebar menu */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-xl border border-navy-100 bg-white p-4 shadow-card">
            <Link
              href="/"
              className="mb-3 flex w-full items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800"
            >
              <ChevronLeft className="h-4 w-4" />
              Back to home
            </Link>
            <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-navy-400">
              Tracks
            </p>
            <nav className="space-y-1">
              {ADVICE_TRACKS.map((t) => {
                const isActive = t.slug === active;
                return (
                  <button
                    key={t.slug}
                    type="button"
                    onClick={() => selectTrack(t.slug)}
                    className={`flex w-full items-center border-l-2 py-2 pl-3 pr-2 text-left text-sm transition-colors ${
                      isActive
                        ? "border-teal-500 font-medium text-navy-900"
                        : "border-transparent text-navy-600 hover:border-navy-200 hover:text-navy-900"
                    }`}
                  >
                    {t.title}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Content */}
        <div className="min-w-0">
          <div className="mb-8 border-b border-navy-100 pb-5">
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              {track.title}
            </h2>
            <p className="mt-2 text-navy-500">{track.blurb}</p>
          </div>

          {track.sections.map((s) => (
            <Section key={s.heading} section={s} />
          ))}
        </div>
      </div>
    </div>
  );
}
