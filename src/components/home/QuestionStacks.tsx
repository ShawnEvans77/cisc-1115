import { useState } from "react";
import { Link } from "react-router-dom";
import { EXAMS_SHOWN, semesters } from "../../data/homeExplainer";
import { useFinishedQuestions } from "../../hooks/useFinishedQuestions";
import { randomPick } from "../../utils/random";
import { cx } from "../../utils/ui";
import { Butter } from "./Butter";

// The questions of a few exams, as a stack of pancakes for each one. Each pancake is a link,
// and the finished ones are covered in syrup.
export function QuestionStacks() {
  const { isFinished } = useFinishedQuestions();
  // picked once per visit to the page, oldest exam first
  const [shown] = useState(() => randomPick(semesters, EXAMS_SHOWN));

  return (
    <ul className="menu">
      {shown.map(({ id, label, questionIds }) => {
        const finished = questionIds.filter(questionId => isFinished(id, questionId)).length;
        return (
          <li key={id} className="menu-exam">
            <Butter className="menu-butter" />
            <ul className="menu-stack" aria-label={`${label} questions`}>
              {questionIds.map(questionId => {
                const done = isFinished(id, questionId);
                return (
                  <li key={questionId}>
                    <Link
                      to={`/questions/${id}/${questionId}`}
                      className={cx("menu-pancake", done && "menu-pancake--finished")}
                      aria-label={`${label} question ${questionId}${done ? ", finished" : ""}`}
                    >
                      {questionId}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="menu-label">
              <h3><Link to={`/questions/${id}`}>{label}</Link></h3>
              <p>{finished > 0 ? `${finished} of ${questionIds.length} finished` : `${questionIds.length} questions`}</p>
              <Link to={`/solutions/${id}`} className="explain-link" aria-label={`${label} solutions`}>Solutions</Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
