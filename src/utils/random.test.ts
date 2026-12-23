import { describe, expect, it } from "vitest";
import { randomPick } from "./random";

describe("randomPick", () => {
  const items = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  it("picks different items over time, always in their original order", () => {
    const seen = new Set<number>();
    for (let i = 0; i < 300; i++) {
      const picked = randomPick(items, 6);
      expect(new Set(picked).size).toBe(6);
      expect(picked).toEqual([...picked].sort((a, b) => a - b));
      picked.forEach(item => seen.add(item));
    }
    expect(seen.size).toBe(items.length);
  });

  it("returns everything when there are not more than asked for", () => {
    expect(randomPick(items, 9)).toEqual(items);
    expect(randomPick([1, 2], 6)).toEqual([1, 2]);
  });
});
