/** Keyword-match resume scoring for the AI Lab demo. Runs in the browser; nothing is uploaded. */
import { validateResumeInput } from './validation';

const ROLE_TAXONOMIES: Record<string, { required: string[]; optional: string[] }> = {
  'AIML Engineer': {
    required: ['python', 'pytorch', 'deep learning', 'machine learning', 'computer vision', 'model deployment'],
    optional: ['tensorflow', 'scikit-learn', 'docker', 'cuda', 'fastapi', 'mlops', 'aws'],
  },
  'Full-Stack Architect': {
    required: ['typescript', 'next.js', 'react', 'postgresql', 'rest', 'system design', 'tailwind'],
    optional: ['drizzle orm', 'node.js', 'websockets', 'docker', 'redis', 'ci/cd'],
  },
  'GenAI / LLM Engineer': {
    required: ['prompt engineering', 'autonomous agents', 'rag', 'langchain', 'embeddings', 'python', 'vector database'],
    optional: ['gemini', 'whisper', 'fine-tuning', 'fastapi', 'evaluation', 'guardrails'],
  },
};

export interface ResumeScore {
  atsScore: number;
  rating: string;
  extractedSkills: string[];
  missingKeywords: string[];
  metricDensityScore: number;
}

/** Throws with a readable message when the input is not usable. */
export function scoreResume(text: string, role: string): ResumeScore {
  const check = validateResumeInput(text, role);
  if (!check.valid) throw new Error(check.error);

  const { required, optional } = ROLE_TAXONOMIES[role] ?? ROLE_TAXONOMIES['AIML Engineer'];
  const lower = text.toLowerCase();
  const has = (skill: string) => lower.includes(skill);
  const foundRequired = required.filter(has);
  const foundOptional = optional.filter(has);
  const atsScore = Math.round((foundRequired.length / required.length) * 70 + (foundOptional.length / optional.length) * 30);
  const numbers = text.match(/\d+(?:[.,]\d+)*/g) ?? [];

  return {
    atsScore,
    rating: atsScore >= 80 ? 'Strong Match' : atsScore >= 60 ? 'Moderate Match' : 'Significant Gaps',
    extractedSkills: [...foundRequired, ...foundOptional],
    missingKeywords: required.filter((skill) => !has(skill)),
    metricDensityScore: Math.min(100, Math.round((numbers.length / 5) * 100)),
  };
}
