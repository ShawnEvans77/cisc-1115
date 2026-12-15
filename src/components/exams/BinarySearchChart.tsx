import { binarySearchChart, type ChartView } from "../../utils/binarySearchChart";
import { cx } from "../../utils/ui";
import type { BinarySearchPreset } from "../../types";

type ChartViewSwitchProps = {
  view: ChartView;
  onChange: (view: ChartView) => void;
};

type BinarySearchChartProps = BinarySearchPreset & {
  view: ChartView;
};

export function ChartViewSwitch({ view, onChange }: ChartViewSwitchProps) {
  return (
    <div className="tool-segmented" role="group" aria-label="Show the chart as">
      {(["indices", "values"] as const).map(option => (
        <button
          key={option}
          type="button"
          className={cx("tool-segmented-btn", option === view && "tool-segmented-btn--active")}
          aria-pressed={option === view}
          onClick={() => onChange(option)}
        >
          {option === "indices" ? "Indices" : "Values"}
        </button>
      ))}
    </div>
  );
}

export function BinarySearchChart({ nums, target, view }: BinarySearchChartProps) {
  const { header, rows } = binarySearchChart({ nums, target }, view);

  return (
    <div className="content-table-wrap">
      <table className="content-table">
        <thead>
          <tr>{header.map(cell => <th key={cell}>{cell}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
