import { Info } from "lucide-react";
import { FellowshipDirectory } from "@/components/FellowshipDirectory";

export const metadata = {
  title: "Research Fellow Positions | SANSguide",
  description:
    "Dedicated neurosurgery research-year and research-fellow opportunities for medical students, including gap-year positions.",
};

export default function ResearchFellowshipsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Research Fellow Positions
        </h1>
        <p className="mt-3 text-navy-600">
          Dedicated research-year and research-fellow positions in neurosurgery,
          including gap-year fellowships for students who want protected time
          for research before applying.
        </p>
      </header>

      <div className="mb-8 flex gap-3 rounded-xl border border-navy-100 bg-navy-50/50 p-4">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
        <p className="text-sm leading-relaxed text-navy-600">
          Looking for shorter summer research instead? Those are listed under{" "}
          <span className="font-medium text-navy-800">
            Research Opportunities
          </span>{" "}
          in the main directory. Always confirm current eligibility and
          deadlines on each program&apos;s official page.
        </p>
      </div>

      <FellowshipDirectory />
    </div>
  );
}
