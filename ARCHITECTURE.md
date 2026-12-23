# Architecture

A static, frontend-only React app. Content is bundled at build time from typed TypeScript modules; nothing is fetched at runtime. The only persisted state is in `localStorage`.

## Layout

```text
src/
  main.tsx, app/        entry point, app shell (App.tsx), route table (router.tsx)
  types/index.ts        Exam, Question, NoteTopic, NoteEntry, NoteSection, ExamSection
  data/                 all site content (see "Adding content")
  pages/                one default-exported component per route
  components/
    ui/                 presentational building blocks, no data imports
    exams/              question and solution screens shared by /questions and /solutions
    notes/              note search results and the interactive note tools
    layout/             Navbar, Footer, ScrollToTop
  hooks/                search hooks, finished-question progress, theme, step-through playback
  utils/                pure functions: search, prompt parsing, highlighting
  styles/               plain CSS, split by area
public/exams/           original exam PDFs
```

## Routes

| Route | Page | Built from |
| --- | --- | --- |
| `/` | `Home` | hero, then `Explainer` |
| `/exams` | `Exams` | `IndexedCardList` of PDFs |
| `/questions`, `/solutions` | `Questions`, `Solutions` | `ExamIndexPage` |
| `/questions/:examId`, `/solutions/:examId` | `SemesterQuestions`, `SemesterSolutions` | `QuestionListPage` |
| `/questions/:examId/:questionId` | `QuestionDetail` | `QuestionPageLayout` |
| `/solutions/:examId/:questionId` | `SolutionDetail` | `QuestionPageLayout` |
| `/notes` | `Notes` | |
| `/notes/:topicId` | `NotesTopic` | |
| `/notes/:topicId/:entryId` | `NotesDetail` | `DetailPageLayout`, or `NoteEntryList` when the id is a note group |
| `/contact` | `Contact` | |
| `*` | `PageNotFound` | |

A page that fails to load or crashes is replaced by `PageError`, inside the navbar and footer.

Every page except `Home` is listed in `lazyPages` in `router.tsx` and loaded through the route's `lazy` option, so each route is its own chunk and the landing page downloads only the app shell. The router fetches a page's chunk before it renders the route: a reload shows only the page background (the root route's empty `hydrateFallbackElement`) until the whole page is ready, rather than the navbar and footer around an empty main, and a navigation keeps the current page on screen while the next one loads. `preloadLinkedPage` starts that download as soon as the pointer or focus reaches a link, so the page is usually ready by the click.

`ScrollToTop` has to stay before `<Outlet />` in `App.tsx`. Effects run in order, so after it, the scroll to the top would undo the jump that **View solution** makes.

`/questions` and `/solutions` are the same screens over the same data. The shared components take a `section` prop (`"questions"` or `"solutions"`) and build every link from it. `vercel.json` rewrites every path outside `/assets` to `index.html` so deep links work. Files in `/assets` have a hash of their content in their name, so browsers keep them for a year without asking again. A missing one has to stay a 404: if it were rewritten, the page's HTML would be cached in its place.

## Shared building blocks

Reach for these before writing new markup:

| Component | Use |
| --- | --- |
| `PageHeader` | Title, optional search box, filter controls, and result count |
| `IndexedCardList` | List of cards (semesters, topics, PDFs) |
| `EntryCard` | One row in a question list or note list |
| `SearchResultList` | Cross-section search results; `ExamSearchResults` and `NoteSearchResults` adapt their data to it |
| `DetailPageLayout` | Frame for one question, solution, or note: breadcrumb, title, tags, content, bottom nav |
| `ContentBlock` | Labelled content panel with an optional header action |
| `PromptBody` | Renders content markup (below) |
| `JavaCodeBlock` | Labelled Java code with Copy code and a Remove comments toggle, plus tabs (`CodeTabs`) when given alternatives; used for Java solutions and note code |
| `SegmentedControl`, `ChartViewSwitch` | Row of joined buttons with one selected; the Indices / Values switch built from it |
| `CodeBlock`, `MathDisplay`, `CopyButton` | Java or plain code, KaTeX math, copy to clipboard |
| `EmptyState`, `NotFoundState` | No results, unknown id |

Helpers: `cx()` joins conditional class names (`utils/ui.ts`), `highlight()` marks the search match in a string (`utils/highlight.tsx`), and `utils/search.ts` holds query normalization, snippets, and count labels.

## Adding content

Run `npm test` afterwards. `src/data/content.test.ts` checks ids, required fields, block delimiters, comments in Java solutions, equations, PDF paths, and page pictures.

**Exam PDF**: put the file in `public/exams/`, add a picture of its first page as `public/exams/pages/<id>.webp` (520 by 673), add an entry to `src/data/examPdfs.ts`, and add the semester to the list of exams in `README.md`. Keep the entries in chronological order. The home page has room for six exams (`EXAMS_SHOWN` in `homeExplainer.ts`, `.papers` and `.menu` in `explainer.css`), so with more than six it shows a random six, oldest first.

**Semester**: create `src/data/exams/<term>-<year>.ts` exporting an `Exam`, then add it to the `exams` array in `src/data/exams/index.ts` in chronological order. Use the same `id`, `label`, and `year` as the PDF entry (for example `spring2023`). List its id in `src/data/homeExplainer.ts` too, which the home page links from.

**Question**: add a `Question` to the semester's `questions` array. List its id in `src/data/homeExplainer.ts` too, which the home page links from.

**Binary search trace**: set `binarySearch: { nums, target }` on a question whose solution is a binary search chart. The page then draws the chart from a run of the search, with an Indices / Values switch, in place of the solution's written `[[table]]`. Keep the written table: the test checks that the two agree.

**Note topic**: create `src/data/notes/<topic>.ts` exporting a `NoteTopic` and add it to the array in `src/data/notes/index.ts`. List the topic and its notes in `src/data/homeExplainer.ts` too, which the home page links from.

**Algorithm visual**: set `visualizer` on a note entry (see below).

**Number converter**: set `converter: { from, to, value }` on a note entry (see below).

**Binary calculator**: set `arithmetic: { op, top, bottom }` on a note entry (see below).

**Binary pancakes**: set `plates: { value }` on a note entry (see below).

**String explorer**: set `stringExplorer: { text, method, args }` on a note entry (see below).

**printf playground**: set `printf: { format, args }` on a note entry (see below).

**Note group**: to show several notes as one card on the topic page, add `{ id, title }` to the topic's `groups` and set `group: "<id>"` on each note. The card opens `/notes/<topic>/<group id>`, which lists those notes, and a grouped note's breadcrumb and back link go to the group. Group ids share the URL slot with note ids, so they must not match any note id in the topic; `content.test.ts` checks this. The number systems conversion guides and binary arithmetic notes are groups.

Ids appear in URLs and in saved progress, so keep them lowercase letters, digits, and hyphens, unique within their parent, and do not rename them once published. Question ids are the exam's own numbering (`"3"`, `"5a"`).

### Content markup

`Question.prompt`, `Question.explanation`, text solutions, and note sections with `type: "text"` are rendered by `PromptBody`:

| Markup | Result |
| --- | --- |
| `[[code]]…[[/code]]` | Java block with syntax highlighting |
| `[[text]]…[[/text]]` | Monospace block without highlighting: program output, input files, binary addition |
| `[[table]]…[[/table]]` | Table. One row per line, cells separated by `\|`, first row is the header |
| `**bold**`, `*italic*`, `__underline__` | Inline styles within one line of prose or one table cell |
| 1 to 3 leading spaces | Line indented one level |
| 4 or more leading spaces | Line indented two levels |
| Blank line | Line break |

Use `[[table]]` for every chart: trace tables, binary search low/mid/high steps, conversion work, method tracing tables. Do not hand-align columns in `[[text]]`. Example:

```text
[[table]]
Low | Mid | High
0 | 5 | 10
1 | - | 0
[[/table]]
```

`Question.solution` depends on `solutionType`:

- `"java"` (the default): shown verbatim as highlighted, copyable code. Use it for programs, methods, statements, and code fixes. Every Java solution and alternative has comments. On solution pages they start hidden and a **Show comments** toggle brings them back (`JavaCodeBlock` with `commentsHiddenAtStart`, `utils/javaComments.ts`); note code starts with them shown and the toggle reads **Remove comments**. Copy code copies whichever version is shown.
- `"text"`: rendered with the markup above. Use it for traces, printed output, conversions, and short answers. It can still contain `[[code]]` blocks.

When a Java solution has another complete, correct way to write it, put it in `alternatives` (`{ label, code }`) instead of a `[[code]]` block in the explanation, and name the main solution's tab with `solutionLabel`. Each one shows as a tab above the solution code, and the explanation should point at the tab by name. Only use it for whole solutions: a snippet that rewrites one line of a longer solution stays in the explanation. Compile and run every alternative too.

Note sections with `type: "code"` are shown verbatim as Java, with the same Remove comments toggle. `Question.mathLatex` is rendered as a KaTeX display equation under the prompt; remember to double the backslashes inside template strings. Only a few questions have math, so `QuestionBlocks` loads `MathDisplay` lazily, and KaTeX, its stylesheet, and its fonts download only on those pages.

`src/data/content.test.ts` enforces the markup: balanced block delimiters, every table row with the same number of cells as its header, and an even number of `*` and `__` on each prose line. An odd count means arithmetic like `a * b` leaked into prose; move it into a `[[code]]` block or write it as `×`.

### Writing questions

- Copy the prompt from the exam PDF faithfully, then format it: code in `[[code]]`, sample input and output in `[[text]]`, charts in `[[table]]`. Leave the answer out of the prompt even when the PDF shows it.
- A trace solution is only the chart: one column per variable, one row per value change. No commentary columns ("What happened", "Print point"); the reasoning belongs in the explanation.
- Split a multi-part question into separate entries (`5a`, `5b`) when the parts are independent. Keep it as one entry when later parts depend on earlier ones.
- Explanations talk to the student ("we", "you"), walk through the reasoning in short paragraphs, and point out the trap the question is testing.
- Stay inside what CISC 1115 covers: Scanner, File and PrintWriter, printf, arrays and parallel arrays, String methods, Math methods, loops, methods, and bubble or selection sort. No ArrayList, Arrays.sort, or other library shortcuts.
- Every program needs a comment in main and in each method, since the exams require it.
- Compile and run every Java solution before publishing it, and run every trace through Java rather than tracing by hand.

The Java highlighter (`utils/highlightJava.tsx`) is a small line tokenizer, not a parser. It does not handle char literals or block comments, and the content test rejects block comments. It tags tokens with `tok-*` classes whose colors are the `--syntax-*` variables in `tokens.css`.

## Note tools

The visualizer and the binary calculator walk through a run one step at a time, and share how they do it:

- `hooks/useStepper.ts` holds the position and playback: Start over, Back, Next, jump to the end, Play and Pause on a timer, and the arrow keys and space. It takes a key that identifies the run, so changing the input starts the walkthrough over at step 1, paused. The state changes themselves are pure functions in `utils/stepper.ts`, tested in `stepper.test.ts`.
- `components/notes/StepControls.tsx` draws the step counter and the row of buttons from a stepper. `endLabel` names the button that jumps to the last step.
- A tool that takes the keyboard puts `tool-keys` on its focusable wrapper for the focus outline.

All six tools are shown above the note's sections and share the field, input, button, segmented control, chip, notice, and answer classes (`tool-*`) in `styles/tools.css`. Each tool's own file adds only its layout.

## Algorithm visualizer

A note entry with `visualizer` set (`"binarysearch"`, `"linearsearch"`, `"bubblesort"`, `"selectionsort"`) gets a **Watch it run** block above its sections. `NotesDetail` passes it the entry's code section.

- `utils/algorithmSteps.ts` records a run as a list of steps: the array, a state per bar (comparing, swapped, sorted, and so on), pointers such as `start` and `mid`, variable values, a message, and the rows of the trace chart so far. Each recorder follows the note's Java implementation line for line.
- Each step names the code lines it is on by a piece of their text, such as `"if (nums[j] > nums[j+1])"`. The visualizer highlights the line that contains it. `algorithmSteps.test.ts` fails if an anchor matches zero lines or more than one, so **editing a visualized implementation means updating its anchors**.
- The default inputs are the examples traced in each note, and the tests check that the binary search and selection sort charts match the tables in the notes.
- A run whose chart holds indices can also record `valueChart`, the same rows with each index replaced by the value stored there. The visualizer then shows an **Indices / Values** switch above the chart. Binary search is the only one that does this so far.
- `components/notes/AlgorithmVisualizer.tsx` holds the controls (custom array and target, Random, speed, scrubber) around a `useStepper`. `VisualizerBars.tsx` draws the bars in SVG, so bar sizes come from the data without inline styles. Styles are in `styles/visualizer.css`.
- The code panel starts with comments hidden, and its toggle shows them. Long lines wrap under their own indent: each line's leading spaces are kept apart from its highlighted text, which works only because `highlightJava` reads one line at a time and carries nothing from one line to the next.

## Number converter

A note entry with `converter` set gets a **Number converter** block above its sections. It converts whole numbers from 0 to 65535 between binary, decimal, and hexadecimal and explains the work one step at a time. Only the number converter note uses it.

- `utils/baseConversion.ts` validates the input and records the steps. Each step body is content markup, rendered by `PromptBody`. The steps use a place value table for binary or hex to decimal, subtracting powers of 2 for decimal to binary, filling in the hex places (how many 256s, 16s, and 1s fit) for decimal to hex, and four-bit groups between binary and hex.
- Each conversion guide works one example by hand, and `baseConversion.test.ts` lists those examples. The test fails if a table the converter draws for an example does not appear in its guide, so **editing a worked example means updating its entry in the test, and changing a step's table means updating the guides**. The same test checks the converter against every published exam answer.
- `components/notes/BaseConverter.tsx` holds the controls and shows every step at once. Its own styles are in `styles/converter.css`.

## Binary calculator

A note entry with `arithmetic` set gets a **Binary calculator** block above its sections. It adds or subtracts two binary numbers of up to 16 digits the way it is done on paper, one column at a time from the right, with the carries or borrows written above. The binary calculator note uses it.

- `utils/binaryArithmetic.ts` records the steps. Each step holds the four rows of the problem (carries or borrows, top, bottom, answer), the column being worked on, the column math, and a message. Addition carries; subtraction borrows from the nearest 1 to the left, turning the 0s in between into 1s. Subtraction refuses a bottom number bigger than the top one.
- `binaryArithmetic.test.ts` checks every pair of 8-bit numbers against real addition and subtraction, checks the exam answers, and fails if the charts in the binary arithmetic guide stop matching what the calculator writes for the same problems.
- `components/notes/BinaryArithmetic.tsx` holds the controls and draws the problem as a table, one column per binary place. Its styles are in `styles/arithmetic.css`.

## Binary pancakes

A note entry with `plates` set gets a **Binary pancakes** block above its sections: eight plates for the bits of a number from 0 to 255, and the number in binary, decimal, and hex. `components/notes/BinaryPlates.tsx` holds it, using `parseNumber` and `toBase` from `utils/baseConversion.ts`. Its styles are in `styles/plates.css`, and the pancake colors come from `breakfast.css`.

## String explorer and printf playground

These two tools re-create Java behavior in TypeScript, so they have to match Java exactly. Each one is limited to the part of Java the course uses, and says so instead of guessing when asked for anything else.

- `utils/stringMethods.ts` runs `length`, `charAt`, `substring`, `indexOf`, `lastIndexOf`, `equals`, `compareTo`, `toUpperCase`, `toLowerCase`, and `split`, including the `StringIndexOutOfBoundsException` cases. Strings are limited to printable ASCII, where Java and JavaScript agree on every character, and `split` only takes delimiters without regex characters.
- `utils/javaPrintf.ts` formats `%d`, `%f`, `%s`, `%c`, `%n`, and `%%` with a width, a precision, and the `-`, `0`, and `,` flags, and reports the exception Java would throw, with Java's message. Doubles are kept to 15 significant digits, so each one is exactly the decimal that was typed, and `%f` rounds those digits half up the way Java does (`%.2f` of 1.005 is 1.01).
- The expected answers in `stringMethods.test.ts` and `javaPrintf.test.ts` were produced by running the same calls in Java 25. When changing either tool, run the new cases through Java and add Java's answers to the tests; do not work them out by hand. `javaPrintf.test.ts` also checks every row of the printf guide's format tables against the playground.
- `components/notes/StringExplorer.tsx` and `PrintfPlayground.tsx` hold the controls. Their styles are in `styles/strings.css` and `styles/printf.css`.

## Search

Search is synchronous and in-memory. `collectNestedSearchResults` (`utils/search.ts`) walks parents and children: a parent that matches is returned once on its own, otherwise each matching child is returned. `useExamSearch` applies it to semesters and questions, `useNotesSearch` to topics and note entries. The match predicates live in `utils/examSearch.ts` and `utils/noteSearch.ts`. Both search the text a reader sees, with the content markup removed.

The progress filter on `/questions` and `/solutions` works on questions, so with a filter on, a semester that matches the search is replaced by its questions (`filterResultsByProgress`).

## Finished-question progress

`utils/finishedQuestions.ts` is one store for the whole app: a set of `"<examId>:<questionId>"` keys saved under `localStorage["cisc-1115-finished-questions"]`. `useFinishedQuestions` reads it with `useSyncExternalStore`, so every component showing progress updates together, and the store listens for `storage` events so other tabs stay in sync. It also reads the old key `cisc-1115-visited-questions` when the current one has never been saved. Reads and writes go through `utils/storage.ts`, which treats blocked storage as empty instead of throwing; `useTheme` uses it too. Questions are only marked finished by the explicit toggle, and a semester shows a checkmark once all of its questions are finished.

## Theme

`useTheme` reads `localStorage["maple-theme"]`, falls back to the OS preference on the first visit, and sets `data-theme` on `<html>`. An inline script in `index.html` does the same before React mounts to avoid a flash of the wrong theme, so the storage key and the two theme colors exist in both places and must be changed together; `useTheme.test.ts` checks them. `Navbar` is the only caller of `useTheme` and passes the theme to both toggles, because each call holds its own state.

Clicking the toggle switches the theme in a view transition: the new theme spreads out in a circle from the button over a still picture of the old one. Browsers without `document.startViewTransition`, and visitors who prefer reduced motion, get a short color fade instead (the `theme-switching` class in `base.css`).

## Styling

All styling is hand-written CSS in `src/styles`, imported through `styles/components.css`. `src/index.css` declares the layer order `theme, base, components, tokens, dark`, where `theme` and most of `base` are Tailwind's.

| File | Contents |
| --- | --- |
| `tokens.css` | Colors, fonts, and light and dark variables. Use these instead of literal colors. Dark mode is the Tokyo Night palette: the `--color-orange` accent tokens hold Tokyo Night blue there, `--color-syrup` magenta, `--color-forest` green. The nav, breadcrumbs, buttons, filter tabs, switches, and tags use `--font-ui` (Alegreya) in true lowercase, with `font-size-adjust: var(--font-ui-adjust)`. Section labels, counts, and badges use `--font-label` (Alegreya SC) with `font-size-adjust: var(--font-label-adjust)` and `text-transform: lowercase`, so every letter is a small cap. Code, tables, tool inputs, and output keep `--font-mono`. Motion uses the `--ease-out-expo` and `--ease-out-back` curves. |
| `fonts.css` | `@font-face` rules for the files in `src/assets/fonts`. Only the Latin subsets are there, plus Lora's math and symbols, so text in another alphabet needs its subset added |
| `base.css` | Theme transition and circle reveal, scrollbars, selection, focus ring |
| `navigation.css` | Navbar, footer, theme toggle |
| `home.css` | Home page hero, its buttons, and their motion on load. Each button has a `variant` in `Home.tsx`, which sets its color |
| `explainer.css` | Everything under the home page hero (`components/home/Explainer.tsx`): the exam papers, the sample question, the stacks of questions, and the notes topics |
| `breakfast.css` | The drawings in `components/home`: pancake stacks, syrup pitchers, butter, the small items between the stacks (hidden on small screens), and syrup, with their motion under `prefers-reduced-motion: no-preference`. The motion that never ends is paused while the hero is scrolled out of view. The syrup outlines come from `utils/syrup.ts` |
| `layout.css` | Page frame, header, breadcrumb, search input, progress filter |
| `cards.css` | Semester, question, note, result, and contact cards; search highlight |
| `details.css` | Detail pages, content blocks, code, math, buttons, 404 |
| `tools.css` | Shared `tool-*` controls for the note tools: fields, inputs, buttons, segmented controls, chips, notices, step counter, answer line |
| `visualizer.css` | Algorithm visualizer on note pages |
| `converter.css` | Number converter on note pages |
| `arithmetic.css` | Binary calculator on note pages |
| `plates.css` | Binary pancakes on note pages |
| `strings.css` | String explorer on note pages |
| `printf.css` | printf playground on note pages |
| `motion.css` | Motion on every page but Home: the title, header, divider, and rows come in once when a page opens (detail content only fades, so jumping to a solution lands on it), small marks pop in (finished checks, the copied state, the theme icon), search highlights swipe on, and a reading progress hairline fills along the top of detail pages. All of it sits under `prefers-reduced-motion: no-preference` |
| `dark.css` | Dark mode overrides, scoped by `[data-theme="dark"]` |
| `mobile.css` | Everything under the `850px` breakpoint. It is outside the layers, so it beats all of them, `dark.css` included: a dark rule for something colored here has to be here too |

Tailwind is imported in `src/index.css` only for its base reset, and its utility classes are not generated. Components use the named classes above, not utility classes. Several class names are historical: `semester-card-*` styles every `IndexedCardList`, and `question-card-*` styles every `EntryCard`.

## Known tradeoffs

- No backend, so progress does not sync between devices or browsers.
- Content changes require a code change and a deploy.
- Exam and note content are bundled as data, so the first exam or note page loads the whole exam or note set (about 120 kB and 35 kB before gzip), not one question at a time.
