import type { Exam, Question } from "../types";
import { matchesFinishedFilter, type FinishedFilter } from "./progressFilter";
import { searchablePrompt } from "./search";

type ExamSemesterSearchResult = {
  type: "semester";
  examId: string;
  examLabel: string;
  year: string;
  questionCount: number;
};

type ExamQuestionSearchResult = {
  type: "question";
  examId: string;
  examLabel: string;
  questionId: string;
  title: string;
  topics: string[];
  prompt: string;
};

export type ExamSearchResult = ExamSemesterSearchResult | ExamQuestionSearchResult;

export function createSemesterSearchResult(exam: Exam): ExamSemesterSearchResult {
  return {
    type: "semester",
    examId: exam.id,
    examLabel: exam.label,
    year: exam.year,
    questionCount: exam.questions.length,
  };
}

export function createQuestionSearchResult(exam: Exam, question: Question): ExamQuestionSearchResult {
  return {
    type: "question",
    examId: exam.id,
    examLabel: exam.label,
    questionId: question.id,
    title: question.title,
    topics: question.topics,
    prompt: question.prompt,
  };
}

export function createAllQuestionSearchResults(exams: Exam[]): ExamQuestionSearchResult[] {
  return exams.flatMap(exam => exam.questions.map(question => createQuestionSearchResult(exam, question)));
}

// Progress belongs to questions, so with a filter on, a matching semester is replaced by
// its questions before they are filtered.
export function filterResultsByProgress(
  results: ExamSearchResult[],
  allQuestions: ExamQuestionSearchResult[],
  filter: FinishedFilter,
  isFinished: (examId: string, questionId: string) => boolean,
): ExamSearchResult[] {
  if (filter === "all") return results;

  return results
    .flatMap(result => result.type === "semester" ? allQuestions.filter(question => question.examId === result.examId) : [result])
    .filter(question => matchesFinishedFilter(isFinished(question.examId, question.questionId), filter));
}

export function examMatchesQuery(exam: Exam, query: string): boolean {
  return (
    exam.label.toLowerCase().includes(query) ||
    exam.year.toLowerCase().includes(query) ||
    exam.id.toLowerCase().includes(query)
  );
}

export function questionMatchesQuery(question: Question, query: string): boolean {
  return (
    question.title.toLowerCase().includes(query) ||
    question.topics.some(topic => topic.toLowerCase().includes(query)) ||
    searchablePrompt(question.prompt).toLowerCase().includes(query)
  );
}
