import { describe, expect, it } from "vitest";
import type { NoteEntry, NoteTopic } from "../types";
import { createEntrySearchResult, getNoteContentSnippet, noteEntryMatchesQuery } from "./noteSearch";

const entry: NoteEntry = {
  id: "loops",
  title: "loops",
  tags: ["Iteration"],
  sections: [
    { type: "text", label: "Overview", content: "A **for** loop repeats.\n\n[[table]]\ni | sum\n0 | 1\n[[/table]]" },
    { type: "code", label: "Code", content: "int total = 0; // running sum" },
    { type: "text", label: "Trap", content: "Watch the *off by one* error." },
  ],
};
const topic: NoteTopic = { id: "basics", label: "basics", entries: [entry] };
const preview = (query: string) => createEntrySearchResult(topic, entry, query).preview;

describe("note search", () => {
  it("matches titles, tags, prose, table cells, and code", () => {
    for (const query of ["loops", "iteration", "for loop", "i | sum", "int total"]) {
      expect(noteEntryMatchesQuery(entry, query), query).toBe(true);
    }
  });

  it("does not match the markup itself", () => {
    for (const query of ["table", "[[", "**", "*off"]) {
      expect(noteEntryMatchesQuery(entry, query), query).toBe(false);
    }
  });

  it("previews the section that matched, without markup", () => {
    expect(preview("off by one")).toBe("Watch the off by one error.");
    expect(getNoteContentSnippet(entry, "off by one")).toBe("Watch the off by one error.");
  });

  it("previews the start of the note when only the title, tags, or code matched", () => {
    expect(preview("int total")).toMatch(/^A for loop repeats\./);
    expect(getNoteContentSnippet(entry, "int total")).toBeNull();
  });
});
