import { useRef, type KeyboardEvent } from "react";
import { cx } from "../../utils/ui";

type CodeTabsProps = {
  labels: string[];
  active: number;
  // prefix for the tab ids; the panel they control is `${idPrefix}-panel`
  idPrefix: string;
  onSelect: (index: number) => void;
};

// Row of tabs above a code panel. The arrow keys, Home, and End move between tabs.
export function CodeTabs({ labels, active, idPrefix, onSelect }: CodeTabsProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = labels.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;

    event.preventDefault();
    onSelect(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="code-tabs" role="tablist" onKeyDown={handleKeyDown}>
      {labels.map((label, i) => (
        <button
          key={label}
          ref={element => { tabRefs.current[i] = element; }}
          type="button"
          role="tab"
          id={`${idPrefix}-tab-${i}`}
          aria-selected={i === active}
          aria-controls={`${idPrefix}-panel`}
          tabIndex={i === active ? 0 : -1}
          className={cx("code-tab", i === active && "code-tab--active")}
          onClick={() => onSelect(i)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
