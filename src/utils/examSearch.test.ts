import { describe, expect, it } from "vitest";
import { exams } from "../data/exams";
import { createAllQuestionSearchResults, createSemesterSearchResult, filterResultsByProgress } from "./examSearch";

const allQuestions = createAllQuestionSearchResults(exams);
const [exam] = exams;
const semester = createSemesterSearchResult(exam);
const firstId = exam.questions[0].id;
const isFinished = (examId: string, questionId: string) => examId === exam.id && questionId === firstId;

describe("filterResultsByProgress", () => {
  it("leaves the results alone without a filter", () => {
    expect(filterResultsByProgress([semester], allQuestions, "all", isFinished)).toEqual([semester]);
  });

  it("opens a matching semester into its questions", () => {
    const ids = (filter: "finished" | "unfinished") =>
      filterResultsByProgress([semester], allQuestions, filter, isFinished).map(result => result.type === "question" && result.questionId);

    expect(ids("finished")).toEqual([firstId]);
    expect(ids("unfinished")).toEqual(exam.questions.slice(1).map(question => question.id));
  });

  it("filters questions that matched on their own", () => {
    const [first, second] = allQuestions;
    expect(filterResultsByProgress([first, second], allQuestions, "unfinished", isFinished)).toEqual([second]);
  });
});
