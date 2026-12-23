import { describe, expect, it } from "vitest";
import { checkOutput } from "./outputCheck";

const printed = "5\n8\nnow 11";

describe("checkOutput", () => {
  it("accepts the printed lines, with stray spaces or blank lines at the end", () => {
    expect(checkOutput(printed, printed).right).toBe(true);
    expect(checkOutput(" 5 \r\n8\r\nnow 11 \n\n", printed).right).toBe(true);
  });

  it("names the first wrong line", () => {
    expect(checkOutput("5\n9\nnow 11", printed)).toEqual({ right: false, message: "Line 2 is not what it prints." });
    expect(checkOutput("5\n8\nnow11", printed).message).toContain("Line 3");
  });

  it("tells a missing line from an extra one", () => {
    expect(checkOutput("5\n8", printed).message).toBe("Right so far, but it prints more.");
    expect(checkOutput("5\n8\nnow 11\n14", printed).message).toBe("It stops printing after line 3.");
  });

  it("asks for an answer when there is none", () => {
    expect(checkOutput(" \n ", printed)).toEqual({ right: false, message: "Type what it prints first." });
  });
});
