import type { ComponentType } from "react";
import { createBrowserRouter, matchPath } from "react-router-dom";
import App from "./App";
import Home from "../pages/Home";
import PageError from "../pages/PageError";

type PageLoader = () => Promise<{ default: ComponentType }>;

// Every page but Home loads on first visit, so the landing page does not download
// the exams, the notes, and the note tools. The router fetches a page's chunk before
// it renders the route, so a reload shows the whole page at once instead of the
// navbar and footer around an empty main, and a navigation keeps the current page
// up until the next one is ready.
const lazyPages: { path: string; load: PageLoader }[] = [
  { path: "/exams", load: () => import("../pages/exams/Exams") },
  { path: "/questions", load: () => import("../pages/questions/Questions") },
  { path: "/questions/:examId", load: () => import("../pages/questions/SemesterQuestions") },
  { path: "/questions/:examId/:questionId", load: () => import("../pages/questions/QuestionDetail") },
  { path: "/solutions", load: () => import("../pages/solutions/Solutions") },
  { path: "/solutions/:examId", load: () => import("../pages/solutions/SemesterSolutions") },
  { path: "/solutions/:examId/:questionId", load: () => import("../pages/solutions/SolutionDetail") },
  { path: "/notes", load: () => import("../pages/notes/Notes") },
  { path: "/notes/:topicId", load: () => import("../pages/notes/NotesTopic") },
  { path: "/notes/:topicId/:entryId", load: () => import("../pages/notes/NotesDetail") },
  { path: "/contact", load: () => import("../pages/Contact") },
];

function lazyRoute(path: string, load: PageLoader) {
  return { path, lazy: async () => ({ Component: (await load()).default }) };
}

// Starts downloading a page when the pointer or focus reaches a link to it, so it is
// usually ready by the click. A page that is already loaded is not fetched again.
export function preloadLinkedPage(event: Event) {
  const link = event.target instanceof Element && event.target.closest("a");
  if (!link || link.origin !== window.location.origin) return;

  const page = lazyPages.find(({ path }) => matchPath(path, link.pathname));
  // a failed download is reported by the navigation itself, through PageError
  page?.load().catch(() => {});
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    // shown in place of the whole app while the first page's chunk loads; the html
    // background (base.css) already matches the theme
    hydrateFallbackElement: <></>,
    children: [
      {
        // inside App, so a page that fails keeps the navbar and footer around it
        errorElement: <PageError />,
        children: [
          { index: true, element: <Home /> },
          ...lazyPages.map(({ path, load }) => lazyRoute(path, load)),
          lazyRoute("*", () => import("../pages/PageNotFound")),
        ],
      },
    ],
  },
]);
