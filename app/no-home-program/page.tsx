import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { ResourceCard } from "@/components/ResourceCard";
import { resources } from "@/lib/data";
import type { Resource } from "@/lib/types";

export const metadata = {
  title: "Without a Home Program | SAN Guide",
  description:
    "Resources for medical students without a home neurosurgery residency program: mentorship, research, applications, and connections.",
};

/** Categories relevant to students without a home program. */
const RELEVANT_CATEGORIES = [
  "Mentorship & Networking",
  "Research Opportunities",
  "Research Fellow Positions",
  "Application & Match Guidance",
  "Community",
];

function isBuiltForNoHome(r: Resource) {
  return r.noHomeStatus === "yes" || r.noHomeStatus === "encouraged";
}

function pageResources() {
  const list = resources.filter((r) =>
    r.categories.some((c) => RELEVANT_CATEGORIES.includes(c))
  );
  const sortByName = (a: Resource, b: Resource) =>
    a.name.localeCompare(b.name);
  const specific = list.filter(isBuiltForNoHome).sort(sortByName);
  const general = list.filter((r) => !isBuiltForNoHome(r)).sort(sortByName);
  return { specific, general };
}

export default function NoHomeProgramPage() {
  const { specific, general } = pageResources();

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-navy-100 bg-gradient-to-b from-teal-50/60 to-white">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-medium text-teal-700 shadow-card">
            <Heart className="h-3.5 w-3.5" />
            You belong in neurosurgery
          </span>
          <h1 className="mt-6 text-balance text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Without a Home Program
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-navy-500">
            Not having a neurosurgery department at your school makes the path
            harder, not impossible. These resources exist to help you find
            mentorship, research, and the connections you need to apply with
            confidence.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        {/* Built for students without a home program */}
        {specific.length > 0 && (
          <section id="no-home">
            <h2 className="text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
              Built for students without a home program
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-navy-500">
              Programs and communities created specifically for students who do
              not have a neurosurgery department at their school.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {specific.map((r) => (
                <ResourceCard key={r.id} resource={r} />
              ))}
            </div>
          </section>
        )}

        {/* Open to all students */}
        {general.length > 0 && (
          <section id="open-to-all">
            <h2 className="text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
              Open to all students
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-navy-500">
              Mentorship, research, application, and community resources that
              welcome students from any institution.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {general.map((r) => (
                <ResourceCard key={r.id} resource={r} />
              ))}
            </div>
          </section>
        )}

        <div className="rounded-xl border border-navy-100 bg-navy-50/50 p-8 text-center">
          <h2 className="text-lg font-semibold text-navy-900">
            Looking for a research year?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-navy-500">
            Several institutions offer dedicated research fellowships, some
            created specifically for students without a home neurosurgery
            program.
          </p>
          <Link
            href="/research-fellowships"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Browse Research Fellow Positions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
