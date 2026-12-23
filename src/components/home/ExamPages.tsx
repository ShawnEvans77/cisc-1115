import { useState } from "react";
import { examPdfs } from "../../data/examPdfs";
import { EXAMS_SHOWN } from "../../data/homeExplainer";
import { randomPick } from "../../utils/random";

// The first pages of a few exams, laid out like papers on a table. Each one opens its PDF.
export function ExamPages() {
  // picked once per visit to the page, oldest exam first
  const [shown] = useState(() => randomPick(examPdfs, EXAMS_SHOWN));

  return (
    <ul className="papers">
      {shown.map(({ id, label, pdf }) => (
        <li key={id}>
          <a href={pdf} target="_blank" rel="noopener noreferrer" className="paper">
            <img className="paper-page" src={`/exams/pages/${id}.webp`} width={520} height={673} alt="" />
            <span className="paper-label">{label} PDF</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
