export const PANCAKE_HEIGHT = 52;

// the golden top of a pancake, following its rounded ends
function pancakeTop(x: number, y: number, width: number) {
  const r = PANCAKE_HEIGHT / 2;
  return `M${x} ${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}H${x + width - r}A${r} ${r} 0 0 1 ${x + width} ${y + r}Q${x + width - 8} ${y + r - 5} ${x + width - 24} ${y + r - 5}H${x + 24}Q${x + 8} ${y + r - 5} ${x} ${y + r}Z`;
}

type PancakeProps = {
  // x is the middle of the pancake, y is its top edge
  x: number;
  y: number;
  width: number;
};

// One pancake seen from the side.
export function Pancake({ x, y, width }: PancakeProps) {
  const left = x - width / 2;
  return (
    <g className="pancake">
      <rect className="pancake-crust" x={left} y={y} width={width} height={PANCAKE_HEIGHT} rx={PANCAKE_HEIGHT / 2} />
      <rect className="pancake-middle" x={left} y={y} width={width} height={PANCAKE_HEIGHT - 7} rx={(PANCAKE_HEIGHT - 7) / 2} />
      <path className="pancake-top" d={pancakeTop(left, y, width)} />
    </g>
  );
}
