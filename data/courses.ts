import { Course } from "@/types/game";

export const courses: Course[] = [
  {
    id: "programming-basics",
    title: "Programming Basics",
    element: "Cyber",
    description: "Variables, functions, loops, arrays and logic.",
    lessons: ["Variables", "Functions", "Loops", "Arrays"],
    bosses: [
      { id: "syntax-goblin", name: "Syntax Goblin", level: 1, title: "Easy Boss", hp: 100, rewardXp: 50 },
      { id: "loop-ogre", name: "Loop Ogre", level: 2, title: "Logic Boss", hp: 100, rewardXp: 75 },
      { id: "array-beast", name: "Array Beast", level: 3, title: "Medium Boss", hp: 100, rewardXp: 100 },
      { id: "debug-dragon", name: "Debug Dragon", level: 4, title: "Hard Boss", hp: 100, rewardXp: 150 },
      { id: "final-compiler", name: "Final Compiler", level: 5, title: "Final Boss", hp: 100, rewardXp: 250 }
    ]
  },
  {
    id: "english-basics",
    title: "English Basics",
    element: "Wind",
    description: "Vocabulary, grammar, tenses and reading.",
    lessons: ["Vocabulary", "Grammar", "Tenses", "Reading"],
    bosses: [
      { id: "word-imp", name: "Word Imp", level: 1, title: "Easy Boss", hp: 100, rewardXp: 50 },
      { id: "grammar-troll", name: "Grammar Troll", level: 2, title: "Logic Boss", hp: 100, rewardXp: 75 },
      { id: "tense-wraith", name: "Tense Wraith", level: 3, title: "Medium Boss", hp: 100, rewardXp: 100 },
      { id: "reading-giant", name: "Reading Giant", level: 4, title: "Hard Boss", hp: 100, rewardXp: 150 },
      { id: "final-orator", name: "Final Orator", level: 5, title: "Final Boss", hp: 100, rewardXp: 250 }
    ]
  },
  {
    id: "business-basics",
    title: "Business Basics",
    element: "Gold",
    description: "Cost, profit, marketing, sales and negotiation.",
    lessons: ["Profit", "Costs", "Marketing", "Sales"],
    bosses: [
      { id: "cost-rat", name: "Cost Rat", level: 1, title: "Easy Boss", hp: 100, rewardXp: 50 },
      { id: "margin-wolf", name: "Margin Wolf", level: 2, title: "Logic Boss", hp: 100, rewardXp: 75 },
      { id: "sales-hydra", name: "Sales Hydra", level: 3, title: "Medium Boss", hp: 100, rewardXp: 100 },
      { id: "market-golem", name: "Market Golem", level: 4, title: "Hard Boss", hp: 100, rewardXp: 150 },
      { id: "final-tycoon", name: "Final Tycoon", level: 5, title: "Final Boss", hp: 100, rewardXp: 250 }
    ]
  }
];

export function getCourse(courseId: string) {
  return courses.find((course) => course.id === courseId);
}

export function getBoss(courseId: string, bossId: string) {
  const course = getCourse(courseId);
  return course?.bosses.find((boss) => boss.id === bossId);
}
