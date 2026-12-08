// Single source of truth for all notes data.
// To add a new topic:
//   1. Create src/data/notes/<topic>.ts
//   2. Import it here and add it to the array.

import type { NoteTopic } from "../../types";

import { arrays } from "./arrays";
import { sorting }   from "./sorting";
import { searching } from "./searching";
import { numberSystems } from "./numberSystems";
import { strings } from "./strings";
import { printf } from "./printf";

export const notes: NoteTopic[] = [
  arrays,
  searching,
  sorting,
  numberSystems,
  strings,
  printf,
];

export function findTopicById(topicId?: string): NoteTopic | undefined {
  return notes.find(topic => topic.id === topicId);
}
