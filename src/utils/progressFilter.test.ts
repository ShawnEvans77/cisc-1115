import { describe, expect, it } from "vitest";
import { emptyListMessage, matchesFinishedFilter } from "./progressFilter";

describe("matchesFinishedFilter", () => {
  it("keeps the questions the filter names", () => {
    expect([true, false].map(finished => matchesFinishedFilter(finished, "all"))).toEqual([true, true]);
    expect([true, false].map(finished => matchesFinishedFilter(finished, "finished"))).toEqual([true, false]);
    expect([true, false].map(finished => matchesFinishedFilter(finished, "unfinished"))).toEqual([false, true]);
  });
});

describe("emptyListMessage", () => {
  it("talks about progress only when nothing is typed", () => {
    expect(emptyListMessage("finished", " ")).toBe("no finished questions yet");
    expect(emptyListMessage("unfinished", "")).toBe("no unfinished questions left");
    expect(emptyListMessage("unfinished", "zzzz")).toBe('nothing found for "zzzz"');
    expect(emptyListMessage("all", "zzzz")).toBe('nothing found for "zzzz"');
  });
});
