export interface Job {
  id: string;
  title: string;
  company: string;
  department: string;
  location: string;
  tags: string[];
  description: string;
  requirements: string[];
  highlights: string[];
  interviewQuestions: string[];
}

export interface ResumeData {
  rawText: string;
  name: string;
  education: string;
  skills: string[];
  projects: { name: string; desc: string }[];
  experience: string[];
  awards: string[];
}

export interface DimensionScore {
  name: string;
  score: number;
  max: number;
  tip: string;
}

export interface MatchResult {
  job: Job;
  totalScore: number;
  dimensions: DimensionScore[];
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
}

export interface SkillGuide {
  skill: string;
  why: string;
  steps: string[];
  resources: string[];
  estHours: number;
}
