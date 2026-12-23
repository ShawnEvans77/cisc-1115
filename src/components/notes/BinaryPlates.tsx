import { useId, useState } from "react";
import type { PlatesPreset } from "../../types";
import { parseNumber, toBase } from "../../utils/baseConversion";
import { cx } from "../../utils/ui";
import { ContentBlock } from "../ui/ContentBlock";

const PLACES = [128, 64, 32, 16, 8, 4, 2, 1];
const MAX = 255;

function readDecimal(text: string) {
  const number = parseNumber(text, 10);
  if ("error" in number) return { value: null, problem: number.error };
  if (number.value > MAX) return { value: null, problem: `Eight plates only go up to ${MAX}.` };
  return { value: number.value, problem: null };
}

// Eight bits as eight plates: a pancake is a 1 and an empty plate is a 0. Clicking a plate
// flips its bit, and typing a decimal number sets all of them.
export function BinaryPlates({ value: initialValue }: PlatesPreset) {
  const id = useId();
  const [text, setText] = useState(String(initialValue));
  // the last number that fit, so the plates hold still while a new one is typed
  const [value, setValue] = useState(initialValue);
  const { problem } = readDecimal(text);
  const used = PLACES.filter(place => value & place);
  const bits = toBase(value, 2).padStart(PLACES.length, "0");
  const firstOne = bits.indexOf("1");

  function handleChange(next: string) {
    setText(next);
    const read = readDecimal(next);
    if (read.value !== null) setValue(read.value);
  }

  function flip(place: number) {
    const next = value ^ place;
    setValue(next);
    setText(String(next));
  }

  return (
    <ContentBlock label="Binary pancakes">
      <div className="plates">
        <ul className="plates-row">
          {PLACES.map(place => {
            const on = (value & place) !== 0;
            return (
              <li key={place}>
                <button type="button" className="plate" aria-pressed={on} aria-label={`${place}s place`} onClick={() => flip(place)}>
                  <svg viewBox="0 0 120 120" aria-hidden="true">
                    <circle className="plate-dish" cx="60" cy="60" r="58" />
                    <circle className="plate-well" cx="60" cy="60" r="44" />
                    <g className="plate-pancake">
                      <circle className="pancake-crust" cx="60" cy="61" r="43" />
                      <circle className="pancake-middle" cx="60" cy="60" r="41" />
                      <circle className="pancake-top" cx="60" cy="60" r="36" />
                      <path className="counter-syrup" d="M42 45C48 33 68 32 76 42C88 46 86 61 78 65C81 77 66 84 60 76C51 84 37 77 42 66C32 61 34 49 42 45Z" />
                      <rect className="butter-side" x="49" y="49" width="22" height="20" rx="4" transform="rotate(-14 60 58)" />
                      <rect className="butter-top" x="49" y="47" width="22" height="16" rx="4" transform="rotate(-14 60 58)" />
                    </g>
                  </svg>
                  <span className="plate-place">{place}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="readout">
          <div className="readout-item">
            <span className="readout-label" id={`${id}-binary`}>binary</span>
            {/* grouped in fours, and the zeros in front are lighter because they add nothing */}
            <output className="readout-number readout-number--binary" aria-labelledby={`${id}-binary`} aria-live="off">
              {[...bits].map((bit, i) => (
                <span key={i} className={cx("readout-bit", (firstOne === -1 || i < firstOne) && "readout-bit--leading")}>{bit}</span>
              ))}
            </output>
          </div>
          <div className="readout-item">
            <label className="readout-label" htmlFor={`${id}-decimal`}>decimal</label>
            <input
              id={`${id}-decimal`}
              className="readout-number readout-input"
              name="decimal"
              inputMode="numeric"
              autoComplete="off"
              aria-invalid={problem !== null}
              aria-describedby={`${id}-sum`}
              value={text}
              onChange={event => handleChange(event.target.value)}
            />
          </div>
          <div className="readout-item">
            <span className="readout-label" id={`${id}-hex`}>hex</span>
            <output className="readout-number" aria-labelledby={`${id}-hex`} aria-live="off">{toBase(value, 16)}</output>
          </div>
        </div>
        <p id={`${id}-sum`} className={cx("readout-sum", problem !== null && "readout-sum--problem")} role="status">
          {problem ?? (used.length > 0 ? `${used.join(" + ")} = ${value}` : "Every plate is empty, so the number is 0.")}
        </p>
      </div>
    </ContentBlock>
  );
}
