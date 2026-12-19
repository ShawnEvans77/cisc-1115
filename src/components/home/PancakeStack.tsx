import { cx } from "../../utils/ui";
import { syrupEdge } from "../../utils/syrup";
import { ButterShape } from "./Butter";
import { Pancake, PANCAKE_HEIGHT } from "./Pancake";

type Run = { x: number; width: number; length: number };

// pancakes from the bottom up, and the syrup running down the front from left to right
type Stack = { pancakes: { x: number; width: number }[]; runs: Run[] };

const STACKS: Record<"tall" | "short", Stack> = {
  tall: {
    pancakes: [
      { x: 200, width: 316 }, { x: 206, width: 304 }, { x: 195, width: 310 },
      { x: 203, width: 302 }, { x: 197, width: 310 }, { x: 205, width: 300 },
      { x: 196, width: 306 }, { x: 203, width: 298 }, { x: 198, width: 306 },
      { x: 205, width: 298 }, { x: 197, width: 302 }, { x: 200, width: 290 },
    ],
    runs: [
      { x: 98, width: 24, length: 132 },
      { x: 148, width: 20, length: 26 },
      { x: 214, width: 26, length: 296 },
      { x: 302, width: 22, length: 78 },
    ],
  },
  short: {
    pancakes: [
      { x: 200, width: 312 }, { x: 194, width: 302 }, { x: 205, width: 308 },
      { x: 197, width: 300 }, { x: 204, width: 306 }, { x: 196, width: 298 },
      { x: 203, width: 304 }, { x: 197, width: 296 }, { x: 200, width: 290 },
    ],
    runs: [
      { x: 100, width: 22, length: 56 },
      { x: 172, width: 26, length: 206 },
      { x: 246, width: 20, length: 30 },
      { x: 300, width: 24, length: 134 },
    ],
  },
};

const BOTTOM_Y = 890;
const STEP = 50;
// how far the pitcher's spout is above the top pancake
const POUR = 136;
// upright, with the tip of the spout at 0,0
const PITCHER = "M4-4-14 30V94Q-14 120-40 120H-82Q-108 120-108 94V22Q-108 2-88 2H-18Z";

type PancakeStackProps = {
  size: keyof typeof STACKS;
  className?: string;
};

export function PancakeStack({ size, className }: PancakeStackProps) {
  const { pancakes, runs } = STACKS[size];
  const top = pancakes[pancakes.length - 1];
  const topY = BOTTOM_Y - PANCAKE_HEIGHT - (pancakes.length - 1) * STEP;

  const drips = runs.map(run => ({ ...run, y: topY + 27 }));
  const left = top.x - 124;
  const right = top.x + 124;
  const syrup =
    `M${left} ${topY + 8}C${left} ${topY - 8} ${left + 14} ${topY - 9} ${left + 32} ${topY - 9}` +
    `H${right - 32}C${right - 14} ${topY - 9} ${right} ${topY - 8} ${right} ${topY + 8}` +
    syrupEdge({ x: right, y: topY + 8 }, { x: left, y: topY + 8 }, drips, () => topY + 15) + "Z";

  return (
    <svg className={cx("pancake-stack", className)} viewBox="0 0 400 890" aria-hidden="true">
      {pancakes.map((pancake, i) => (
        <Pancake key={i} {...pancake} y={BOTTOM_Y - PANCAKE_HEIGHT - i * STEP} />
      ))}

      <path className="pour-stream" pathLength="1" d={`M230 ${topY - POUR}q11 5 11 32V${topY}`} />
      <path className="syrup-pool" d={syrup} />
      {drips.map(drip => (
        <path key={drip.x} className="syrup-run" pathLength="1" strokeWidth={drip.width} d={`M${drip.x} ${drip.y - 2}v${drip.length}`} />
      ))}

      <g transform={`translate(122 ${topY - 37}) rotate(-3)`}><g className="stack-butter"><ButterShape /></g></g>

      <g transform={`translate(230 ${topY - POUR})`}>
        {/* drawn upright, then tipped over by CSS */}
        <g className="pitcher">
          <path className="pitcher-handle" d="M-108 28C-156 22-156 94-108 90" />
          <path className="pitcher-glass" d={PITCHER} />
          <clipPath id={`pitcher-${size}`}><path d={PITCHER} /></clipPath>
          <g clipPath={`url(#pitcher-${size})`}><path className="pitcher-syrup" d="M-260-6H60V200H-260Z" /></g>
        </g>
      </g>
    </svg>
  );
}
