import { Difficulty, Question } from "@/types/game";

const banks: Record<string, string[]> = {
  "programming-basics": [
    "What is a variable used for?",
    "What does a function usually do?",
    "What is a loop?",
    "What is an array?",
    "What does debugging mean?"
  ],
  "english-basics": [
    "Choose the correct translation of 'house'.",
    "Which sentence is grammatically correct?",
    "What is the past tense of 'go'?",
    "Choose the correct article.",
    "What does 'quickly' mean?"
  ],
  "business-basics": [
    "What is profit?",
    "What is cost?",
    "What is marketing?",
    "What is a customer?",
    "What is negotiation?"
  ]
};

export function generateMockQuestions(courseId: string, difficulty: Difficulty): Question[] {
  const base = banks[courseId] ?? banks["programming-basics"];

  return Array.from({ length: 5 }).map((_, index) => {
    const hardSuffix =
      difficulty >= 5
        ? " Think carefully: this is final-boss difficulty."
        : difficulty >= 3
          ? " Choose the most accurate answer."
          : "";

    return {
      question: `${base[index % base.length]}${hardSuffix}`,
      answers: buildAnswers(courseId, index),
      correctIndex: 0,
      explanation: buildExplanation(courseId)
    };
  });
}

function buildAnswers(courseId: string, index: number): string[] {
  if (courseId === "programming-basics") {
    const answers = [
      ["A place to store data", "A picture", "A sound effect", "A password"],
      ["A reusable block of code", "A keyboard", "A color", "A file extension"],
      ["Code that repeats", "A type of monitor", "A payment method", "A font"],
      ["A list of values", "A charger", "A network cable", "A boss name"],
      ["Finding and fixing errors", "Deleting the app", "Changing the logo", "Buying a server"]
    ];
    return answers[index % answers.length];
  }

  if (courseId === "english-basics") {
    const answers = [
      ["Kuća", "Auto", "Pas", "Telefon"],
      ["She is learning English.", "She are learning English.", "She am learning English.", "She learning English."],
      ["Went", "Goed", "Go", "Going"],
      ["An apple", "A apple", "The apple only always", "Apple an"],
      ["Brzo", "Polako", "Nikad", "Skupo"]
    ];
    return answers[index % answers.length];
  }

  const answers = [
    ["Money left after costs", "Total debt", "A logo color", "A warehouse shelf"],
    ["Money spent to make or sell something", "Final profit", "A customer review", "A discount code"],
    ["Attracting and convincing customers", "Only printing invoices", "Closing the store", "Deleting stock"],
    ["A person or company that buys", "A machine", "A tax form", "A boss enemy"],
    ["Reaching an agreement", "Random guessing", "Avoiding customers", "Changing passwords"]
  ];
  return answers[index % answers.length];
}

function buildExplanation(courseId: string): string {
  if (courseId === "programming-basics") {
    return "This is a core programming concept. Learn the definition first, then practice it in examples.";
  }
  if (courseId === "english-basics") {
    return "This answer follows basic English vocabulary or grammar rules.";
  }
  return "This is a basic business concept used in sales, pricing and company decisions.";
}
