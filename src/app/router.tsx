import type { ComponentType } from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "../pages/Home";

// Every page but Home loads on first visit, so the landing page does not download
// the exams, the notes, and the note tools. The router fetches a page's chunk before
// it renders the route, so a reload shows the whole page at once instead of the
// navbar and footer around an empty main, and a navigation keeps the current page
// up until the next one is ready.
function page(load: () => Promise<{ default: ComponentType }>) {
  return async () => ({ Component: (await load()).default });
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    // shown in place of the whole app while the first page's chunk loads; the html
    // background (base.css) already matches the theme
    hydrateFallbackElement: <></>,
    children: [
      { index: true, element: <Home /> },
      { path: "exams", lazy: page(() => import("../pages/exams/Exams")) },
      { path: "questions", lazy: page(() => import("../pages/questions/Questions")) },
      { path: "questions/:examId", lazy: page(() => import("../pages/questions/SemesterQuestions")) },
      { path: "questions/:examId/:questionId", lazy: page(() => import("../pages/questions/QuestionDetail")) },
      { path: "solutions", lazy: page(() => import("../pages/solutions/Solutions")) },
      { path: "solutions/:examId", lazy: page(() => import("../pages/solutions/SemesterSolutions")) },
      { path: "solutions/:examId/:questionId", lazy: page(() => import("../pages/solutions/SolutionDetail")) },
      { path: "notes", lazy: page(() => import("../pages/notes/Notes")) },
      { path: "notes/:topicId", lazy: page(() => import("../pages/notes/NotesTopic")) },
      { path: "notes/:topicId/:entryId", lazy: page(() => import("../pages/notes/NotesDetail")) },
      { path: "contact", lazy: page(() => import("../pages/Contact")) },
      { path: "*", lazy: page(() => import("../pages/PageNotFound")) },
    ],
  },
]);
