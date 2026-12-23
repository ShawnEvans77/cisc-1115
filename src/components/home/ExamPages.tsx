import { examPdfs } from "../../data/examPdfs";

// The first page of every exam, laid out like papers on a table. Each one opens its PDF.
export function ExamPages() {
  return (
    <ul className="papers">
      {examPdfs.map(({ id, label, pdf }) => (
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
