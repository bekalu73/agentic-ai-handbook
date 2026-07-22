export interface LessonSection {
  id: string;
  title: string;
  content: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface Lesson {
  slug: string;
  title: string;
  description: string;
  category: string;
  order: number;
  sections: LessonSection[];
  quiz: QuizQuestion[];
  glossary: GlossaryTerm[];
  relatedLessons: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  lessons: string[];
}