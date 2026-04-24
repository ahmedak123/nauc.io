export type Difficulty = 1 | 2 | 3 | 4 | 5;

export type Question = {
  question: string;
  answers: string[];
  correctIndex: number;
  explanation: string;
};

export type Boss = {
  id: string;
  name: string;
  level: Difficulty;
  title: string;
  hp: number;
  rewardXp: number;
};

export type Course = {
  id: string;
  title: string;
  element: string;
  description: string;
  lessons: string[];
  bosses: Boss[];
};

export type Trophy = {
  id: string;
  title: string;
  description: string;
  courseId: string;
};
