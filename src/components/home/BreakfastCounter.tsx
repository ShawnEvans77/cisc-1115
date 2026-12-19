import { ButterShape } from "./Butter";
import { Pancake } from "./Pancake";

const BOTTLE = "M50 46H74V62C74 74 96 78 96 98V158Q96 170 84 170H40Q28 170 28 158V98C28 78 50 74 50 62Z";
const JUG = "M836 92H856V104C876 108 888 122 888 140C888 158 878 170 864 170H828C814 170 804 158 804 140C804 122 816 108 836 104Z";

function Strawberry() {
  return (
    <>
      <path className="strawberry" d="M0 24C-14 18-21 2-20-8C-19-18-8-20 0-17C8-20 19-18 20-8C21 2 14 18 0 24Z" />
      <path className="strawberry-seeds" d="M-10-5v3M0-7v3M10-5v3M-6 4v3M6 4v3M0 12v3" />
      <path className="strawberry-leaf" d="M0-12C-6-8-13-10-17-16C-11-20-6-20-3-20L-1-27H2L3-20C6-20 11-20 17-16C13-10 6-8 0-12Z" />
    </>
  );
}

const BLUEBERRIES = [
  { x: 590, y: 156 },
  { x: 618, y: 156 },
  { x: 604, y: 133 },
  { x: 648, y: 156 },
];

// The small things standing between the two stacks. The tall ones stay at the ends, clear of the buttons.
export function BreakfastCounter() {
  return (
    <svg className="breakfast-counter" viewBox="0 0 900 170" aria-hidden="true">
      <g className="counter-item">
        <path className="counter-syrup" d={BOTTLE} />
        <path className="counter-shade" d="M74 46V62C74 74 96 78 96 98V158Q96 170 84 170H72Q82 168 82 156V100C82 84 64 78 64 62V46Z" />
        <path className="counter-shine" d="M38 100V154" />
        <rect className="counter-label" x="28" y="108" width="68" height="38" />
        <path className="counter-label-mark" d="M50 133H74M50 125H74M54 117H70" />
        <rect className="counter-cap" x="46" y="26" width="32" height="22" rx="5" />
      </g>

      <g className="counter-item counter-item--second">
        <g transform="translate(138 170) scale(0.55)">
          <Pancake x={0} y={-52} width={224} />
          <Pancake x={5} y={-102} width={212} />
          <Pancake x={-3} y={-152} width={216} />
          <path className="counter-syrup" d="M-84-144Q-84-160-66-160H62Q80-160 80-144V-136Q80-128 70-128H46V-82Q46-71 35-71T24-82V-128H-34V-108Q-34-99-43-99T-52-108V-128H-72Q-84-128-84-140Z" />
          <g transform="translate(-40 -186) rotate(-4)"><ButterShape /></g>
        </g>
      </g>

      <g className="counter-item counter-item--third">
        <g transform="translate(398 128) scale(1.1)"><ButterShape /></g>
        <g transform="translate(441 128) scale(1.1)"><ButterShape /></g>
        <path className="counter-shade" d="M459 128H464V161H459Z" />
        <g transform="translate(508 161) rotate(-72) scale(0.9 0.5)"><ButterShape /></g>
        <path className="counter-dish" d="M372 158H548Q544 170 526 170H394Q376 170 372 158Z" />
      </g>

      <g className="counter-item counter-item--second">
        <path className="counter-jug-handle" d="M862 102C884 92 890 114 874 118" />
        <path className="counter-syrup" d={JUG} />
        <path className="counter-shade" d="M856 92V104C876 108 888 122 888 140C888 158 878 170 864 170H848C864 168 872 156 872 140C872 122 862 112 846 106V92Z" />
        <rect className="counter-cap" x="833" y="76" width="26" height="18" rx="5" />
      </g>

      <g className="counter-item counter-item--second">
        <g transform="translate(266 146)"><Strawberry /></g>
        <g transform="translate(309 151) rotate(-104)"><Strawberry /></g>
      </g>

      <g className="counter-item counter-item--second">
        {BLUEBERRIES.map(({ x, y }) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle className="blueberry" r="14" />
            <path className="blueberry-crown" d="M0-10 2.5-6 7-6 4.5-2 6 2 0 0-6 2-4.5-2-7-6-2.5-6Z" />
            <path className="counter-shine" d="M-9 1C-8 5-6 7-3 9" />
          </g>
        ))}
      </g>

      <g className="counter-item counter-item--third">
        <circle className="pancake-crust" cx="722" cy="126" r="44" />
        <circle className="pancake-middle" cx="719" cy="125" r="41" />
        <circle className="pancake-top" cx="718" cy="125" r="35" />
      </g>

      <g className="counter-item">
        <path className="counter-steam" d="M780 90C772 80 788 74 780 62" />
        <path className="counter-steam counter-steam--late" d="M798 88C790 76 806 70 798 56" />
        <path className="counter-mug-handle" d="M818 120C842 114 842 150 816 148" />
        <path className="counter-mug" d="M754 102H822V148Q822 170 800 170H776Q754 170 754 148Z" />
        <path className="counter-shade" d="M808 102H822V148Q822 170 800 170H786Q808 170 808 148Z" />
        <path className="counter-shine" d="M764 114V146" />
      </g>
    </svg>
  );
}
