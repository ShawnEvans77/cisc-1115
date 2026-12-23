import { useCallback, useSyncExternalStore } from "react";
import type { Exam } from "../types";
import { getFinishedKeys, progressKey, subscribeToFinishedKeys, toggleFinished } from "../utils/finishedQuestions";

export function useFinishedQuestions() {
  const finishedKeys = useSyncExternalStore(subscribeToFinishedKeys, getFinishedKeys);

  const isFinished = useCallback((examId: string, questionId: string) => {
    return finishedKeys.has(progressKey(examId, questionId));
  }, [finishedKeys]);

  const isExamFinished = useCallback((exam: Exam) => {
    return exam.questions.length > 0 && exam.questions.every(question => isFinished(exam.id, question.id));
  }, [isFinished]);

  return { toggleFinished, isFinished, isExamFinished };
}
