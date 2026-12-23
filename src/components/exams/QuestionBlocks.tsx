import { lazy, Suspense, useState } from "react";
import type { BinarySearchPreset, Question } from "../../types";
import type { ChartView } from "../../utils/binarySearchChart";
import { BinarySearchChart } from "./BinarySearchChart";
import { ChartViewSwitch } from "../ui/ChartViewSwitch";
import { ContentBlock } from "../ui/ContentBlock";
import { JavaCodeBlock } from "../ui/JavaCodeBlock";
import { PromptBody } from "../ui/PromptBody";

type QuestionBlockProps = {
  question: Question;
};

// KaTeX is large and only a few questions have math, so it loads on first use.
const MathDisplay = lazy(() => import("../ui/MathDisplay").then(module => ({ default: module.MathDisplay })));

export function QuestionPromptBlock({ question }: QuestionBlockProps) {
  return (
    <ContentBlock label="Question">
      <div className="chart-body">
        <PromptBody text={question.prompt} />
      </div>
      {question.mathLatex && (
        <Suspense fallback={null}>
          <MathDisplay latex={question.mathLatex} />
        </Suspense>
      )}
    </ContentBlock>
  );
}

// SolutionDetail scrolls to this block by id.
export const SOLUTION_BLOCK_ID = "solution";

// Java solutions are shown as copyable code. Text solutions (traces, conversions,
// short answers) use the same markup as prompts, so they can mix prose, tables, and code.
export function SolutionBlock({ question }: QuestionBlockProps) {
  if (question.binarySearch) {
    return <BinarySearchSolution key={question.solution} solution={question.solution} search={question.binarySearch} />;
  }

  if (question.solutionType === "text") {
    return (
      <ContentBlock id={SOLUTION_BLOCK_ID} label="Solution">
        <div className="chart-body">
          <PromptBody text={question.solution} />
        </div>
      </ContentBlock>
    );
  }

  // keyed by the code so the toggle and tabs reset when moving to another question.
  // Comments start hidden so the bare answer shows first; the toggle shows them.
  return (
    <JavaCodeBlock
      key={question.solution}
      id={SOLUTION_BLOCK_ID}
      label="Solution"
      code={question.solution}
      codeLabel={question.solutionLabel}
      alternatives={question.alternatives}
      commentsHiddenAtStart
    />
  );
}

type BinarySearchSolutionProps = {
  solution: string;
  search: BinarySearchPreset;
};

const TABLE_BLOCK = /\[\[table\]\][\s\S]*?\[\[\/table\]\]/;

// The solution's written [[table]] is swapped for a chart drawn from a run of the search,
// like the visualizer's, with a switch between indices and the values stored at them.
// content.test.ts checks that the two agree.
function BinarySearchSolution({ solution, search }: BinarySearchSolutionProps) {
  const [view, setView] = useState<ChartView>("indices");
  const [before, after = ""] = solution.split(TABLE_BLOCK);

  return (
    <ContentBlock
      id={SOLUTION_BLOCK_ID}
      label="Solution"
      headerSlot={<ChartViewSwitch view={view} onChange={setView} />}
    >
      <div className="chart-body">
        <PromptBody text={before} />
        <BinarySearchChart nums={search.nums} target={search.target} view={view} />
        <PromptBody text={after} />
      </div>
    </ContentBlock>
  );
}

export function ExplanationBlock({ question }: QuestionBlockProps) {
  return (
    <ContentBlock label="Explanation">
      <div className="chart-body">
        <PromptBody text={question.explanation} />
      </div>
    </ContentBlock>
  );
}
