import type { BinarySearchPreset } from "../types";
import { recordBinarySearch, type TraceChart } from "./algorithmSteps";

export type ChartView = "indices" | "values";

// The exams call the bounds low and high; the note and visualizer call them start and end.
const INDEX_HEADER = ["Low", "Mid", "High"];
const VALUE_HEADER = ["nums[low]", "nums[mid]", "nums[high]"];

// The rows a binary search for target writes, as indices or as the values at those indices.
export function binarySearchChart({ nums, target }: BinarySearchPreset, view: ChartView): TraceChart {
  const run = recordBinarySearch(nums, target);
  return view === "values" && run.valueChart
    ? { header: VALUE_HEADER, rows: run.valueChart.rows }
    : { header: INDEX_HEADER, rows: run.rows };
}
