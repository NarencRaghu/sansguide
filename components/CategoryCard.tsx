import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CategoryMeta } from "@/lib/categories";

export function CategoryCard({ category }: { category: CategoryMeta }) {
  return (
    <Link
      href={category.href}
      className="group flex h-full flex-col rounded-xl border border-navy-100 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-card-hover"
    >
      <h3 className="text-xl font-semibold tracking-tight text-navy-900 transition-colors group-hover:text-teal-700 sm:text-2xl">
        {category.name}
      </h3>

      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy-500">
        {category.description}
      </p>

      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-teal-700">
        Browse
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
