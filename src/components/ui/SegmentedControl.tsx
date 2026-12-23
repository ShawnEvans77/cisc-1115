import { cx } from "../../utils/ui";

type SegmentedControlProps<T extends string | number> = {
  // read out by screen readers as the name of the group
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

// A row of joined buttons where exactly one is selected.
export function SegmentedControl<T extends string | number>({ label, options, value, onChange, className }: SegmentedControlProps<T>) {
  return (
    <div className={cx("tool-segmented", className)} role="group" aria-label={label}>
      {options.map(option => (
        <button
          key={option.value}
          type="button"
          className={cx("tool-segmented-btn", option.value === value && "tool-segmented-btn--active")}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
