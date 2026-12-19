export type Drip = {
  x: number;
  width: number;
  // where the syrup narrows into the drip
  y: number;
};

// The lower edge of a pool of syrup, drawn from right to left: an arch between each pair of
// drips, rising to `archY`. The result continues an SVG path that is already at `from`,
// and leaves it at `to`. Drips are listed from left to right.
export function syrupEdge(
  from: { x: number; y: number },
  to: { x: number; y: number },
  drips: Drip[],
  archY: (x: number) => number,
) {
  let previous = from;
  let path = "";

  const archTo = (x: number, y: number) => {
    const top = archY((previous.x + x) / 2);
    path += `C${round(previous.x)} ${round(top)} ${round(x)} ${round(top)} ${round(x)} ${round(y)}`;
  };

  for (const drip of [...drips].reverse()) {
    archTo(drip.x + drip.width / 2, drip.y);
    path += `H${round(drip.x - drip.width / 2)}`;
    previous = { x: drip.x - drip.width / 2, y: drip.y };
  }
  archTo(to.x, to.y);
  return path;
}

function round(value: number) {
  return Math.round(value * 10) / 10;
}
