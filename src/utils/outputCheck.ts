export type OutputCheck = { right: boolean; message: string };

// Compares what a student typed with what a program prints, one line at a time, and says
// where the first difference is without giving the line away.
export function checkOutput(typed: string, printed: string): OutputCheck {
  const typedLines = typed.replace(/\s+$/, "").split("\n").map(line => line.trim());
  const printedLines = printed.split("\n");

  if (typedLines.join("") === "") return { right: false, message: "Type what it prints first." };

  const wrong = typedLines.findIndex((line, i) => line !== printedLines[i]);
  if (wrong >= printedLines.length) return { right: false, message: `It stops printing after line ${printedLines.length}.` };
  if (wrong !== -1) return { right: false, message: `Line ${wrong + 1} is not what it prints.` };
  if (typedLines.length < printedLines.length) return { right: false, message: "Right so far, but it prints more." };
  return { right: true, message: "You got it right!" };
}
