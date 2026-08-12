export interface Project {
  id: string;
  order: number;
  slug: string;
  title: string;
  repository: string;
  category: "fundamentos" | "condicionales" | "ciclos" | "organizacion" | "forms" | "poo" | "examen" | "proyecto";
  stage: string;
  description: string;
  objective: string;
  technologies: string[];
  concepts: string[];
  learned: string[];
  featured?: boolean;
  type: "practice" | "exam" | "project";
  extraSections?: {
    title: string;
    content: string;
  }[];
}
