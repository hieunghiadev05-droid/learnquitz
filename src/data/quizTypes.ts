export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answer?: number;
  explanation?: string;
  sourceNumber?: number;
};

export type Quiz = {
  id: string;
  title: string;
  subject: string;
  topic: string;
  description: string;
  questions: QuizQuestion[];
  duration: number;
  level: "Cơ bản" | "Trung bình" | "Nâng cao";
  accent: "violet" | "blue" | "orange" | "green" | "pink";
};
