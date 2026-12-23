import type { NoteEntry, NoteSection, NoteTopic } from "../types";
import { defaultPreview, searchablePrompt, snippetAround } from "./search";

type NoteTopicSearchResult = {
  type: "topic";
  topicId: string;
  topicLabel: string;
  entryCount: number;
};

type NoteEntrySearchResult = {
  type: "entry";
  topicId: string;
  topicLabel: string;
  entryId: string;
  title: string;
  tags: string[];
  preview: string;
};

export type NoteSearchResult = NoteTopicSearchResult | NoteEntrySearchResult;

export function createTopicSearchResult(topic: NoteTopic): NoteTopicSearchResult {
  return {
    type: "topic",
    topicId: topic.id,
    topicLabel: topic.label,
    entryCount: topic.entries.length,
  };
}

export function createEntrySearchResult(topic: NoteTopic, entry: NoteEntry, query: string): NoteEntrySearchResult {
  return {
    type: "entry",
    topicId: topic.id,
    topicLabel: topic.label,
    entryId: entry.id,
    title: entry.title,
    tags: entry.tags,
    preview: getNoteContentSnippet(entry, query) ?? notePreview(entry),
  };
}

export function topicMatchesQuery(topic: NoteTopic, query: string): boolean {
  return (
    topic.label.toLowerCase().includes(query) ||
    topic.id.toLowerCase().includes(query)
  );
}

// what a reader sees in the section, without the content markup around it
function sectionText(section: NoteSection): string {
  return section.type === "text" ? searchablePrompt(section.content) : section.content;
}

export function noteEntryMatchesQuery(entry: NoteEntry, query: string): boolean {
  return (
    entry.title.toLowerCase().includes(query) ||
    entry.tags.some(tag => tag.toLowerCase().includes(query)) ||
    entry.sections.some(section => sectionText(section).toLowerCase().includes(query))
  );
}

function notePreview(entry: NoteEntry): string {
  const textSection = entry.sections.find(section => section.type === "text");
  return textSection ? defaultPreview(sectionText(textSection)) : "";
}

export function getNoteContentSnippet(entry: NoteEntry, query: string): string | null {
  for (const section of entry.sections) {
    if (section.type !== "text") continue;

    const snippet = snippetAround(sectionText(section), query);
    if (snippet) return snippet;
  }

  return null;
}
