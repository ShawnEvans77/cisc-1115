// Guards the hand-written content in src/data. Run after adding or editing an
// exam, a question, a note, or an exam PDF.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import katex from "katex";
import { describe, expect, it } from "vitest";
import { binarySearchChart } from "../utils/binarySearchChart";
import { hasJavaComments } from "../utils/javaComments";
import { parsePrompt, parseTable } from "../utils/parsePrompt";
import { examPdfs } from "./examPdfs";
import { exams, findExamQuestion } from "./exams";
import { noteTopics, sampleQuestion, semesters } from "./homeExplainer";
import { notes } from "./notes";

// Ids become URL segments and localStorage keys.
const ID_PATTERN = /^[a-z0-9-]+$/;

function expectUnique(values: string[], what: string) {
  const duplicates = values.filter((value, i) => values.indexOf(value) !== i);
  expect(duplicates, `duplicate ${what}`).toEqual([]);
}

function expectValidIds(ids: string[], what: string) {
  expectUnique(ids, what);
  for (const id of ids) expect(id, `${what} "${id}"`).toMatch(ID_PATTERN);
}

function count(text: string, token: string): number {
  return text.split(token).length - 1;
}

function expectPublicFile(path: string) {
  expect(existsSync(join(process.cwd(), "public", path)), `missing public${path}`).toBe(true);
}

// highlightJava reads one line at a time, so it cannot color a block comment.
function expectNoBlockComments(code: string, where: string) {
  expect(code, `${where} has a /* */ comment; use // instead`).not.toContain("/*");
}

function expectBalancedBlocks(text: string, where: string) {
  for (const block of ["code", "text", "table"]) {
    expect(count(text, `[[${block}]]`), `unbalanced [[${block}]] in ${where}`).toBe(count(text, `[[/${block}]]`));
  }
}

// An odd number of "*" or "__" on a prose line leaves a marker unpaired, so part of
// the line renders in the wrong style. Put arithmetic like a * b in a [[code]] block.
function expectPairedInlineMarkup(line: string, where: string) {
  expect(count(line, "**") % 2, `unpaired ** in ${where}: ${line}`).toBe(0);
  expect(count(line.replaceAll("**", ""), "*") % 2, `unpaired * in ${where}: ${line}`).toBe(0);
  expect(count(line, "__") % 2, `unpaired __ in ${where}: ${line}`).toBe(0);
}

// Checks everything PromptBody renders: block delimiters, table shapes, and inline markup.
function expectValidMarkup(text: string, where: string) {
  expectBalancedBlocks(text, where);

  for (const segment of parsePrompt(text)) {
    if (segment.type === "table") {
      const [header, ...rows] = parseTable(segment.content);
      expect(rows.length, `table without rows in ${where}`).toBeGreaterThan(0);

      for (const row of rows) {
        expect(row.length, `table row "${row.join(" | ")}" in ${where} has the wrong number of cells`).toBe(header.length);
      }
      for (const cell of [...header, ...rows.flat()]) expectPairedInlineMarkup(cell, where);
    }

    if (segment.type === "code") expectNoBlockComments(segment.content, where);

    if (segment.type === "text") {
      for (const line of segment.content.split("\n")) expectPairedInlineMarkup(line, where);
    }
  }
}

describe("exams", () => {
  it("has unique, URL-safe exam ids", () => {
    expectValidIds(exams.map(exam => exam.id), "exam id");
  });

  for (const exam of exams) {
    describe(exam.id, () => {
      it("has unique, URL-safe question ids", () => {
        expect(exam.questions.length).toBeGreaterThan(0);
        expectValidIds(exam.questions.map(question => question.id), "question id");
      });

      it("has complete questions with valid markup", () => {
        for (const question of exam.questions) {
          const where = `${exam.id}/${question.id}`;

          for (const field of ["title", "prompt", "explanation", "solution"] as const) {
            expect(question[field].trim(), `${where} ${field} is empty`).not.toBe("");
          }
          expect(question.topics.length, `${where} has no topics`).toBeGreaterThan(0);
          expectUnique(question.topics, `topic in ${where}`);
          expectValidMarkup(question.prompt, `${where} prompt`);
          expectValidMarkup(question.explanation, `${where} explanation`);

          if (question.mathLatex) {
            const latex = question.mathLatex;
            expect(() => katex.renderToString(latex, { throwOnError: true }), `${where} mathLatex`).not.toThrow();
          }

          if (question.solutionType === "text") {
            expectValidMarkup(question.solution, `${where} solution`);
          } else {
            expect(question.solution, `${where} is a Java solution but contains [[ markup`).not.toContain("[[");
            for (const code of [question.solution, ...(question.alternatives ?? []).map(tab => tab.code)]) {
              expect(hasJavaComments(code), `${where} has a Java solution without comments`).toBe(true);
              expectNoBlockComments(code, where);
            }
          }

          if (question.alternatives) {
            expect(question.solutionType, `${where} has alternatives but is not a Java solution`).not.toBe("text");
            expect(question.solutionLabel?.trim(), `${where} has alternatives but no solutionLabel`).toBeTruthy();
            expect(question.alternatives.length, `${where} has an empty alternatives list`).toBeGreaterThan(0);
            expectUnique([question.solutionLabel ?? "", ...question.alternatives.map(tab => tab.label)], `tab label in ${where}`);

            for (const tab of question.alternatives) {
              expect(tab.label.trim(), `${where} has an alternative without a label`).not.toBe("");
              expect(tab.code.trim(), `${where} "${tab.label}" is empty`).not.toBe("");
              expect(tab.code, `${where} "${tab.label}" contains [[ markup`).not.toContain("[[");
            }
          } else {
            expect(question.solutionLabel, `${where} has a solutionLabel but no alternatives`).toBeUndefined();
          }
        }
      });

      it.runIf(exam.questions.some(question => question.binarySearch))("draws each binary search chart to match its written table", () => {
        for (const question of exam.questions) {
          const search = question.binarySearch;
          if (!search) continue;
          const where = `${exam.id}/${question.id}`;

          expect(question.prompt, `${where} prompt does not show the searched array`).toContain(`{${search.nums.join(", ")}}`);
          expect(question.prompt, `${where} prompt does not name the key`).toContain(`**${search.target}**`);

          const tables = parsePrompt(question.solution).filter(segment => segment.type === "table");
          expect(tables, `${where} needs exactly one [[table]] in its solution`).toHaveLength(1);
          const [header, ...rows] = parseTable(tables[0].content);
          const column = (name: string) => rows.map(row => row[header.indexOf(name)].replace(" (found)", ""));

          const indices = binarySearchChart(search, "indices").rows;
          const values = binarySearchChart(search, "values").rows;
          expect(indices.map(row => row[0]), `${where} Low`).toEqual(column("Low"));
          expect(indices.map(row => row[1]), `${where} Mid`).toEqual(column("Mid"));
          expect(indices.map(row => row[2]), `${where} High`).toEqual(column("High"));
          expect(values.map(row => row[1]), `${where} nums[mid]`).toEqual(column("nums[mid]"));
        }
      });
    });
  }
});

describe("exam PDFs", () => {
  it("has unique ids and points at files that exist in public/", () => {
    expectValidIds(examPdfs.map(pdf => pdf.id), "exam pdf id");

    for (const pdf of examPdfs) expectPublicFile(pdf.pdf);
  });

  it("has a picture of each first page for the home page", () => {
    for (const pdf of examPdfs) expectPublicFile(`/exams/pages/${pdf.id}.webp`);
  });

  it("uses the same id, label, and year as the matching exam", () => {
    for (const { id, label, year } of exams) {
      expect(examPdfs.find(pdf => pdf.id === id), `PDF entry for exam ${id}`).toMatchObject({ label, year });
    }
  });

  it("goes from the oldest exam to the newest", () => {
    // spring comes before fall in the same year
    const order = (exam: { year: string; label: string }) => Number(exam.year) * 2 + (exam.label.startsWith("fall") ? 1 : 0);
    for (const list of [examPdfs, exams]) {
      expect(list.map(exam => exam.id)).toEqual([...list].sort((a, b) => order(a) - order(b)).map(exam => exam.id));
    }
  });

  it("is listed in the README", () => {
    const readme = readFileSync("README.md", "utf8");
    for (const pdf of examPdfs) expect(readme, `${pdf.label} is not in the README`).toContain(pdf.label);
  });
});

describe("notes", () => {
  it("has unique, URL-safe topic ids", () => {
    expectValidIds(notes.map(topic => topic.id), "topic id");
  });

  for (const topic of notes) {
    it(`${topic.id} has unique, complete entries`, () => {
      expect(topic.entries.length).toBeGreaterThan(0);
      expectValidIds(topic.entries.map(entry => entry.id), "note id");

      for (const entry of topic.entries) {
        const where = `${topic.id}/${entry.id}`;

        expect(entry.title.trim(), `${where} title is empty`).not.toBe("");
        expect(entry.sections.length, `${where} has no sections`).toBeGreaterThan(0);
        expectUnique(entry.tags, `tag in ${where}`);

        for (const section of entry.sections) {
          expect(section.content.trim(), `${where} "${section.label}" is empty`).not.toBe("");
          if (section.type === "text") expectValidMarkup(section.content, `${where} "${section.label}"`);
          else expectNoBlockComments(section.content, `${where} "${section.label}"`);
        }
        if (entry.visualizer) {
          expect(entry.sections.some(section => section.type === "code"), `${where} has a visualizer but no code section to show in it`).toBe(true);
        }
      }
    });

    // A group's id shares the URL slot with note ids: /notes/<topic>/<id>.
    it(`${topic.id} has valid note groups`, () => {
      const groupIds = (topic.groups ?? []).map(group => group.id);
      expectValidIds([...topic.entries.map(entry => entry.id), ...groupIds], "note or group id");

      for (const group of topic.groups ?? []) {
        expect(group.title.trim(), `${topic.id}/${group.id} title is empty`).not.toBe("");
        expect(topic.entries.some(entry => entry.group === group.id), `${topic.id}/${group.id} has no notes`).toBe(true);
      }
      for (const entry of topic.entries) {
        if (entry.group) expect(groupIds, `${topic.id}/${entry.id} names an unknown group`).toContain(entry.group);
      }
    });
  }
});

describe("home page explainer", () => {
  it("lists every question", () => {
    expect(semesters).toEqual(exams.map(({ id, label, questions }) => ({ id, label, questionIds: questions.map(q => q.id) })));
  });

  it("lists every notes topic with the cards on its page", () => {
    const expected = notes.map(({ id, label, groups, entries }) => {
      const cards = entries.map(entry => groups?.find(g => g.id === entry.group) ?? entry);
      return { id, label, links: [...new Set(cards)].map(card => ({ id: card.id, title: card.title })) };
    });
    expect(noteTopics.map(({ id, label, links }) => ({ id, label, links }))).toEqual(expected);
  });

  it("shows the sample question's real code, answer, and trace", () => {
    expectPublicFile(sampleQuestion.image.src);
    const question = findExamQuestion(sampleQuestion.examId, sampleQuestion.questionId)?.question;
    expect(question?.prompt).toContain(sampleQuestion.code);
    expect(question?.solution).toBe(`[[text]]${sampleQuestion.printed}[[/text]]`);
    for (const row of [sampleQuestion.trace.header, ...sampleQuestion.trace.rows]) {
      expect(question?.explanation).toContain(row.join(" | "));
    }
  });
});
