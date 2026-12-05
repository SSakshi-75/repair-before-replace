export interface Repair {
  id: number;
  title: string;
  slug: string;
  category: string;
  image: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  estimatedTime: string;
  minCost: number;
  maxCost: number;
  popular?: boolean;
  tools: string[];
  steps: string[];
  safetyNotes: string[];
}
