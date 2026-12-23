import { Link } from "react-router-dom";
import { ExamPages } from "./ExamPages";
import { NoteTopics } from "./NoteTopics";
import { QuestionStacks } from "./QuestionStacks";
import { TryQuestion } from "./TryQuestion";

// What the site is, shown with working pieces of it. Everything under the home page's hero.
export function Explainer() {
  return (
    <div className="explain">
      <section className="explain-intro">
        <div className="explain-inner">
          <h2 className="explain-title">pick your poison</h2>
          <p className="explain-text">
            The <Link to="/exams">exams tab</Link> has PDFs of several past CISC 1115 exams.
          </p>
          <ExamPages />
          <p className="explain-donate">
            if any student of faculty wanna share they 1115 exam with me for this site, feel free to <Link to="/contact">send it my way</Link>
          </p>
        </div>
      </section>

      <section className="explain-try">
        <div className="explain-inner">
          <h2 className="explain-title">try a question</h2>
          <TryQuestion />
        </div>
      </section>

      <section className="explain-menu">
        <div className="explain-inner">
          <h2 className="explain-title">pick a question</h2>
          <p className="explain-text">
            The <Link to="/questions">questions tab</Link> has the questions from each exam, and
            the <Link to="/solutions">solutions tab</Link> has the solution to each one.
          </p>
          <QuestionStacks />
        </div>
      </section>

      <section className="explain-notes">
        <div className="explain-inner">
          <h2 className="explain-title">read the notes</h2>
          <p className="explain-text">
            The <Link to="/notes">notes tab</Link> explains the topics behind the questions.
          </p>
          <NoteTopics />
        </div>
      </section>
    </div>
  );
}
