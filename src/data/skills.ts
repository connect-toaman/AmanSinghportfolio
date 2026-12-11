import type { SkillCategory } from '@/types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    items: [
      { name: 'JavaScript', level: 'Advanced' },
      { name: 'Python', level: 'Advanced' },
      { name: 'Java', level: 'Intermediate' },
      { name: 'C++', level: 'Intermediate' },
    ],
  },
  {
    id: 'frontend-3d',
    title: 'Frontend & Creative 3D',
    items: [
      { name: 'React', level: 'Advanced' },
      { name: 'Tailwind CSS', level: 'Learning' },
      { name: 'GSAP', level: 'Used' },
      { name: 'Three.js', level: 'Used' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    items: [
      { name: 'Node.js', level: 'Intermediate' },
      { name: 'REST APIs', level: 'Intermediate' },
      { name: 'Express.js', level: 'Basic' },
    ],
  },
  {
    id: 'ai-genai',
    title: 'AI & Generative AI',
    items: [
      { name: 'Gemini API', level: 'Advanced' },
      { name: 'OpenAI API', level: 'Advanced' },
      { name: 'AI Agents', level: 'Advanced' },
      { name: 'RAG', level: 'Learning' },
    ],
  },
];

export const workflowNote =
  'Development workflow: primarily writes code manually and uses AI tools as assistance.';
