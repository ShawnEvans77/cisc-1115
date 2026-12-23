import { useId, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { sampleQuestion } from "../../data/homeExplainer";
import { checkOutput, type OutputCheck } from "../../utils/outputCheck";
import { cx } from "../../utils/ui";

const { examId, questionId, image, code, printed, trace } = sampleQuestion;

// A question cut out of a real exam page, answered beside it. The trace shows once the
// answer is right or the reader asks for it.
export function TryQuestion() {
  const id = useId();
  const [typed, setTyped] = useState("");
  const [check, setCheck] = useState<OutputCheck | null>(null);
  const [asked, setAsked] = useState(false);

  const solved = asked || check?.right === true;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setCheck(checkOutput(typed, printed));
  }

  function showAnswer() {
    setTyped(printed);
    setCheck(null);
    setAsked(true);
  }

  function startOver() {
    setTyped("");
    setCheck(null);
    setAsked(false);
  }

  return (
    <div className="try">
      <img
        className="try-paper"
        src={image.src}
        width={image.width}
        height={image.height}
        loading="lazy"
        alt={`Fall 2018 final exam, question 2a. What is printed by this code? ${code}`}
      />

      <div className="try-answer">
        <form onSubmit={handleSubmit}>
          <label className="try-label" htmlFor={`${id}-output`}>What does it print?</label>
          <textarea
            id={`${id}-output`}
            className={cx("try-output", check?.right && "try-output--right")}
            name="output"
            rows={3}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-describedby={`${id}-check`}
            value={typed}
            onChange={event => { setTyped(event.target.value); setCheck(null); }}
          />
          <div className="try-actions">
            <button type="submit" className="home-btn home-btn--solid">Check answer</button>
            {solved
              ? <button type="button" className="home-btn" onClick={startOver}>Start over</button>
              : <button type="button" className="home-btn" onClick={showAnswer}>Show answer</button>}
            <p id={`${id}-check`} className={cx("try-check", check && (check.right ? "try-check--right" : "try-check--wrong"))} role="status">
              {check?.right && (
                <svg className="try-mark" viewBox="0 0 48 48" aria-hidden="true">
                  <circle cx="24" cy="24" r="24" />
                  <path d="M13.5 25L21 32.5L35 17" pathLength="1" />
                </svg>
              )}
              {check?.message}
            </p>
          </div>
        </form>

        {solved && (
          <div className="try-trace">
            <table>
              <thead>
                <tr>{trace.header.map(cell => <th key={cell} scope="col">{cell}</th>)}</tr>
              </thead>
              <tbody>
                {trace.rows.map(row => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}
              </tbody>
            </table>
            <Link to={`/solutions/${examId}/${questionId}`} className="explain-link">Read the full solution</Link>
          </div>
        )}
      </div>
    </div>
  );
}
