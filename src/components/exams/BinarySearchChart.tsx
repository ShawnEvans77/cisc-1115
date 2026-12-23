import { binarySearchChart, type ChartView } from "../../utils/binarySearchChart";
import type { BinarySearchPreset } from "../../types";

type BinarySearchChartProps = BinarySearchPreset & {
  view: ChartView;
};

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
