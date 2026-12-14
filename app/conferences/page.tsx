import { ArrowUpRight, Info } from "lucide-react";
import { conferenceTiers } from "@/lib/data";
import type { Conference } from "@/lib/types";

export const metadata = {
  title: "Conferences | SANSguide",
  description:
    "Neurosurgery conferences where medical students can present research posters and oral presentations, organized by tier.",
};

function ConferenceRow({ conference }: { conference: Conference }) {
  return (
    <li className="flex items-start justify-between gap-4 rounded-xl border border-navy-100 bg-white p-4 shadow-card transition-colors hover:border-teal-200">
      <div className="min-w-0">
        <p className="font-medium text-navy-900">{conference.name}</p>
        {conference.org && (
          <p className="mt-0.5 text-sm text-navy-500">{conference.org}</p>
        )}
      </div>
      {conference.url && (
        <a
          href={conference.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-navy-200 px-3 py-1.5 text-sm font-medium text-navy-700 transition-colors hover:border-teal-300 hover:text-teal-700"
        >
          Visit
          <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
    </li>
  );
}

export default function ConferencesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Conferences
        </h1>
        <p className="mt-3 text-navy-600">
          Meetings where medical students can present research posters and oral
          presentations, grouped from national neurosurgery meetings down to
          subspecialty and international congresses.
        </p>
      </header>

      <div className="mb-10 flex gap-3 rounded-xl border border-navy-100 bg-navy-50/50 p-4">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
        <p className="text-sm leading-relaxed text-navy-600">
          Dates, locations, and abstract deadlines change every year. Confirm
          current submission windows on each meeting&apos;s official site before
          planning a submission.
        </p>
      </div>

      <div className="space-y-12">
        {conferenceTiers.map((tier) => (
          <section key={tier.tier}>
            <div className="mb-5 border-b border-navy-100 pb-3">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-navy-700 px-2.5 py-0.5 text-xs font-semibold text-white">
                  {tier.tier}
                </span>
                <h2 className="text-xl font-bold tracking-tight text-navy-900">
                  {tier.title}
                </h2>
              </div>
              <p className="mt-2 text-sm text-navy-500">{tier.blurb}</p>
            </div>

            <div className="space-y-6">
              {tier.groups.map((group, gi) => (
                <div key={group.name ?? gi}>
                  {group.name && (
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-teal-700">
                      {group.name}
                    </h3>
                  )}
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {group.conferences.map((c) => (
                      <ConferenceRow key={c.name} conference={c} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
