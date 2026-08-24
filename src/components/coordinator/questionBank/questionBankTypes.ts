import { BloomKnowledgeLevel } from '../topicTypes';

export type QuestionType =
  | 'MCQ'
  | 'Short Answer'
  | 'Descriptive'
  | 'Code Analysis'
  | 'Numerical Problem';

export type QuestionLifecycleStatus =
  | 'Draft'
  | 'Generated'
  | 'Reviewed'
  | 'Approved'
  | 'Retired';

export interface McqOption {
  key: 'A' | 'B' | 'C' | 'D';
  text: string;
  isCorrect: boolean;
  distractorRationale?: string;
}

export interface QuestionBankItem {
  id: string;
  qNo: string;
  courseCode: string;
  courseTitle: string;
  unit: number;
  unitTitle: string;
  topic: string;
  coCode: string;
  knowledgeLevel: BloomKnowledgeLevel;
  type: QuestionType;
  marks: number;
  questionText: string;
  codeSnippet?: string;
  
  // MCQ specific
  options?: McqOption[];
  correctAnswer?: string; // e.g. "B" or full answer key
  
  // Scoring & AI Metadata
  explanation: string;
  rubricHint?: string;
  source: string; // e.g. "NEURO AI Synthesizer (Gemini 2.5)", "Manual Entry - Dr. Arun Kumar", "Prescribed Textbook (Weiss Ch 4)"
  status: QuestionLifecycleStatus;
  version: string; // e.g. "v1.0", "v2.1"
  aiConfidence?: number;
  aiSuggested?: boolean;
  modelSignature?: string;
  
  // Governance & Review
  createdAt: string;
  lastModified: string;
  reviewerNotes?: string;
  reviewedBy?: string;
  approvedBy?: string;
  approvedAt?: string;
  rejectionReason?: string;
  
  // Reusable Test Selection availability
  isEligibleForTest: boolean; // only true if status === 'Approved'
  timesUsedInAssessments?: number;
}

export interface AiQuestionGenConfig {
  unit: number;
  topic: string;
  coCode: string;
  knowledgeLevel: BloomKnowledgeLevel;
  type: QuestionType;
  numberOfQuestions: number;
  marksPerQuestion: number;
  constraints: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Higher-Order (NBA Tier-1)';
  includeCodeSnippet: boolean;
  pedagogicalFocus: string;
}

export interface QuestionBankFilterState {
  searchTerm: string;
  unit: string;
  topic: string;
  coCode: string;
  knowledgeLevel: string;
  type: string;
  status: string;
  onlyApprovedForTests: boolean;
}
