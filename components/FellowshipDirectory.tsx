"use client";

import { useMemo, useState } from "react";
import { Search, X, FolderSearch } from "lucide-react";
import { ResourceCard } from "@/components/ResourceCard";
import { resources } from "@/lib/data";

const FELLOWSHIPS = resources
  .filter((r) => r.categories.includes("Research Fellow Positions"))
  .sort((a, b) => a.name.localeCompare(b.name));

export function FellowshipDirectory() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FELLOWSHIPS;
    return FELLOWSHIPS.filter((r) =>
      [r.name, r.description, r.organization].join(" ").toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div>
      <div className="relative mb-6">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search fellowships by name..."
          className="w-full rounded-xl border border-navy-200 bg-white py-3.5 pl-12 pr-10 text-sm text-navy-900 shadow-card placeholder:text-navy-400 focus:border-teal-400"
          aria-label="Search research fellowships"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-navy-400 hover:bg-navy-50 hover:text-navy-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-navy-200 bg-navy-50/40 py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy-400 shadow-card">
            <FolderSearch className="h-6 w-6" />
          </span>
          <h3 className="mt-4 text-base font-semibold text-navy-800">
            No fellowships match your search
          </h3>
          <p className="mt-1 max-w-sm text-sm text-navy-500">
            Try a broader term or clear the search.
          </p>
        </div>
      )}
    </div>
  );
}
