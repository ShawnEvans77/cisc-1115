import { syrupEdge } from "../../utils/syrup";

const DRIPS = [
  { x: 72, width: 12, length: 22 },
  { x: 196, width: 18, length: 46 },
  { x: 300, width: 12, length: 16 },
  { x: 424, width: 15, length: 34 },
  { x: 536, width: 11, length: 12 },
  { x: 700, width: 17, length: 40 },
  { x: 806, width: 12, length: 18 },
  { x: 946, width: 14, length: 30 },
  { x: 1112, width: 12, length: 16 },
  { x: 1252, width: 19, length: 50 },
  { x: 1362, width: 13, length: 24 },
];

const EDGE_Y = 12;

// Wider than the viewBox so it still reaches both sides of a very wide screen.
const line =
  `M-800 0H2240V${EDGE_Y}` +
  DRIPS.reduceRight((path, drip) => {
    const from = { x: drip.x + 34, y: EDGE_Y };
    const to = { x: drip.x - 34, y: EDGE_Y };
    return `${path}H${from.x}${syrupEdge(from, to, [{ ...drip, y: EDGE_Y + 14 }], () => EDGE_Y)}`;
  }, "") +
  "H-800Z";

// The line of syrup the pancakes stand on, dripping onto the sections below it.
export function SyrupSpill() {
  return (
    <svg className="syrup-spill" viewBox="0 0 1440 100" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <circle className="spill-drop" cx="1252" cy="68" r="5.5" />
      <path className="syrup-line" d={line} />
      {DRIPS.map(drip => (
        <path key={drip.x} className="spill-run" pathLength="1" strokeWidth={drip.width} d={`M${drip.x} ${EDGE_Y + 12}v${drip.length}`} />
      ))}
    </svg>
  );
}
