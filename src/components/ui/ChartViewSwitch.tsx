import type { ChartView } from "../../utils/binarySearchChart";
import { SegmentedControl } from "./SegmentedControl";

type ChartViewSwitchProps = {
  view: ChartView;
  onChange: (view: ChartView) => void;
};

const VIEWS = [
  { value: "indices", label: "Indices" },
  { value: "values", label: "Values" },
] as const;

// Switches a trace chart between array indices and the values stored at them.
export function ChartViewSwitch({ view, onChange }: ChartViewSwitchProps) {
  return <SegmentedControl label="Show the chart as" options={VIEWS} value={view} onChange={onChange} />;
}
