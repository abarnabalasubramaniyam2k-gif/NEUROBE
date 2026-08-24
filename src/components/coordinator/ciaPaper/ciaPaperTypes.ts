import { BloomKnowledgeLevel } from '../topicTypes';
import { QuestionType, McqOption } from '../questionBank/questionBankTypes';

export type TemplateStatus = 'Draft' | 'Published' | 'Archived';

export type PaperStatus = 'Draft' | 'Under Review' | 'Reviewed' | 'Approved' | 'Finalized (Immutable)';

export interface TemplateSlot {
  id: string;
  sequence: number;
  section: string; // e.g. "Part A", "Part B", "Part C"
  coCode: string; // e.g. "CO1", "CO2"
  topic: string;
  marks: number;
  knowledgeLevel: BloomKnowledgeLevel;
  questionType: QuestionType;
  choiceType?: 'Mandatory' | 'Either/Or Choice A' | 'Either/Or Choice B' | 'Open Choice';
  guidelines?: string;
}

export interface CiaTemplate {
  id: string;
  templateName: string;
  courseCode: string;
  courseTitle: string;
  version: string; // e.g. "v1.0", "v2.0"
  status: TemplateStatus;
  assessmentType: 'CIA 1' | 'CIA 2' | 'Model Exam' | 'Surprise Test';
  totalMarks: number;
  durationMinutes: number;
  applicableUnits: string; // e.g. "Units 1 & 2"
  bloomsTarget: string; // e.g. "20% K1/K2 • 50% K3/K4 • 30% K5/K6"
  slots: TemplateSlot[];
  createdBy: string;
  createdAt: string;
  lastUpdated: string;
}

export interface GeneratedPaperQuestion {
  id: string;
  slotId: string;
  section: string;
  questionNumber: string; // e.g. "1", "2", "3(a)", "3(b)", "4"
  questionText: string;
  coCode: string;
  topic: string;
  knowledgeLevel: BloomKnowledgeLevel;
  marks: number;
  questionType: QuestionType;
  options?: McqOption[];
  correctAnswer?: string;
  explanation?: string;
  rubricHint?: string;
  codeSnippet?: string;
  isAiGenerated: boolean;
  aiConfidence?: number;
  aiModel?: string;
  status: 'Draft' | 'Reviewed' | 'Approved';
  version: string;
  lastModified: string;
}

export interface GeneratedCiaPaper {
  id: string;
  templateId: string;
  templateName: string;
  paperTitle: string;
  courseCode: string;
  courseTitle: string;
  academicYear: string;
  semester: string;
  assessmentType: 'CIA 1' | 'CIA 2' | 'Model Exam' | 'Surprise Test';
  version: string;
  status: PaperStatus;
  totalMarks: number;
  durationMinutes: number;
  examDate: string;
  questions: GeneratedPaperQuestion[];
  isImmutable: boolean;
  approvedBy?: string;
  approvedAt?: string;
  finalizedAt?: string;
  historyLogs?: {
    timestamp: string;
    action: string;
    actor: string;
  }[];
}
