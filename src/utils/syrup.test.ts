import { describe, expect, it } from "vitest";
import { syrupEdge } from "./syrup";

describe("syrupEdge", () => {
  const from = { x: 100, y: 10 };
  const to = { x: 0, y: 10 };

  it("is one arch when there are no drips", () => {
    expect(syrupEdge(from, to, [], () => 4)).toBe("C100 4 0 4 0 10");
  });

  it("visits the drips from right to left and crosses each at its own width", () => {
    const drips = [{ x: 20, width: 10, y: 30 }, { x: 70, width: 20, y: 40 }];
    expect(syrupEdge(from, to, drips, () => 4)).toBe(
      "C100 4 80 4 80 40H60C60 4 25 4 25 30H15C15 4 0 4 0 10",
    );
  });
});
