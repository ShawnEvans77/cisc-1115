import { hasQuery } from "./search";

export type FinishedFilter = "all" | "unfinished" | "finished";

export function matchesFinishedFilter(finished: boolean, filter: FinishedFilter): boolean {
  if (filter === "finished") return finished;
  if (filter === "unfinished") return !finished;
  return true;
}

// Why a filtered question list is empty. The search comes first: with a query typed,
// an empty list says nothing about how many questions are finished.
export function emptyListMessage(filter: FinishedFilter, query: string): string {
  if (filter === "all" || hasQuery(query)) return `nothing found for "${query}"`;
  return filter === "finished" ? "no finished questions yet" : "no unfinished questions left";
}
