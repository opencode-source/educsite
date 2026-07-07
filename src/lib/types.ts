export type CourseType = "free" | "premium";
export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Course {
  id: string;
  title: string;
  description: string;
  type: CourseType;
  price: number;
  videoUrl: string;
  instructor: string;
  duration: number;
  difficulty: Difficulty;
}

export interface User {
  name: string;
  identifier: string;
}

export interface CartItem {
  id: string;
  title: string;
  price: number;
}
