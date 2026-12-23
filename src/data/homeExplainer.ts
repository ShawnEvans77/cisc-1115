// What the home page shows of the exams and notes. It is repeated here so the landing page does not
// download every question, solution, and note; content.test.ts checks it against the real content.

// The home page lays out exams six to a row, so it shows a random six when there are more.
export const EXAMS_SHOWN = 6;

type SemesterSummary = { id: string; label: string; questionIds: string[] };

export const semesters: SemesterSummary[] = [
  { id: "fall2017",   label: "fall 2017",   questionIds: ["1a", "1b", "1c", "1d", "2a", "2b", "3a", "3b", "3c", "4a", "4b", "4c", "4d", "5", "6", "7"] },
  { id: "fall2018",   label: "fall 2018",   questionIds: ["1a", "1b", "1c", "2a", "2b", "2c", "3", "4", "5", "6a", "6b", "6c", "7"] },
  { id: "fall2020",   label: "fall 2020",   questionIds: ["1a", "1b", "2", "3", "4a", "4b", "5a", "5b", "5c", "6", "7"] },
  { id: "spring2021", label: "spring 2021", questionIds: ["1", "2", "3a", "3b", "4", "5", "6", "7", "8"] },
  { id: "spring2023", label: "spring 2023", questionIds: ["1", "2", "3", "4a", "4b", "5", "6", "7", "8"] },
  { id: "spring2024", label: "spring 2024", questionIds: ["1", "2", "3", "4", "5", "6", "7", "8"] },
];

// Fall 2018, question 2a. The picture is cut from page 2 of the exam PDF.
export const sampleQuestion = {
  examId: "fall2018",
  questionId: "2a",
  image: { src: "/exams/pages/fall2018-2a.webp", width: 1100, height: 585 },
  code: `int x = 5;
do {
    System.out.println(x);
    x = x + 3;
} while (x < 10);
System.out.println("now " + x);`,
  printed: "5\n8\nnow 11",
  trace: {
    header: ["Pass", "Prints", "x after x + 3", "x < 10?"],
    rows: [["1", "5", "8", "true, go again"], ["2", "8", "11", "false, stop"]],
  },
};

type NoteTopicSummary = {
  id: string;
  label: string;
  summary: string;
  // the cards on the topic's page: its notes, with each group of notes as one link
  links: { id: string; title: string }[];
};

export const noteTopics: NoteTopicSummary[] = [
  {
    id: "arrays",
    label: "arrays",
    summary: "How to make an array, loop over it, and find the sum, the largest value, or a count.",
    links: [
      { id: "arrayguide", title: "array guide" },
      { id: "arraypatterns", title: "array patterns" },
      { id: "arraysandmethods", title: "arrays and methods" },
      { id: "parallelarrays", title: "parallel arrays" },
    ],
  },
  {
    id: "searching",
    label: "searching",
    summary: "How to find a value in an array. Each note runs the Java code one step at a time.",
    links: [
      { id: "binarysearch", title: "binary search" },
      { id: "linearsearch", title: "linear search" },
    ],
  },
  {
    id: "sorting",
    label: "sorting",
    summary: "How to put an array in order. You can watch each comparison and swap as the code runs.",
    links: [
      { id: "bubblesort", title: "bubble sort" },
      { id: "selectionsort", title: "selection sort" },
    ],
  },
  {
    id: "numbersystems",
    label: "number systems",
    summary: "How to convert between binary, decimal, and hex, and how to add and subtract in binary.",
    links: [
      { id: "bases", title: "how number bases work" },
      { id: "binarypancakes", title: "binary pancakes" },
      { id: "converter", title: "number converter" },
      { id: "conversions", title: "conversion guides" },
      { id: "arithmetic", title: "binary arithmetic" },
    ],
  },
  {
    id: "strings",
    label: "strings",
    summary: "What charAt, substring, indexOf, compareTo, and split return. The explorer runs them on any text you type.",
    links: [
      { id: "stringguide", title: "string guide" },
      { id: "stringexplorer", title: "string explorer" },
    ],
  },
  {
    id: "printf",
    label: "printf",
    summary: "How to set the width and the decimal places, and line up a table. The playground shows what your own printf call prints.",
    links: [
      { id: "printfguide", title: "printf guide" },
      { id: "printfplayground", title: "printf playground" },
    ],
  },
];
