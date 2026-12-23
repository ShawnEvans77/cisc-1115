import { Link } from "react-router-dom";
import { noteTopics } from "../../data/homeExplainer";

// Every notes topic, what it teaches, and links to the notes in it.
export function NoteTopics() {
  return (
    <ul className="topics">
      {noteTopics.map(({ id, label, summary, links }) => (
        <li key={id}>
          <h3 className="topic-name"><Link to={`/notes/${id}`}>{label}</Link></h3>
          <p className="topic-summary">{summary}</p>
          <ul className="topic-notes" aria-label={`${label} notes`}>
            {links.map(link => (
              <li key={link.id}><Link to={`/notes/${id}/${link.id}`}>{link.title}</Link></li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
