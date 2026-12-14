import resourcesJson from "@/data/resources.json";
import programsJson from "@/data/programs.json";
import conferencesJson from "@/data/conferences.json";
import type { Resource, Program, ConferenceTier } from "./types";

export const resources: Resource[] = resourcesJson as Resource[];
export const programs: Program[] = programsJson as Program[];
export const conferenceTiers: ConferenceTier[] =
  conferencesJson as ConferenceTier[];

/** The best outbound link for a resource: direct URL, else a source post link. */
export function resourceLink(r: Resource): string {
  if (r.url) return r.url;
  if (r.postLinks && r.postLinks.length) return r.postLinks[0];
  return "";
}


