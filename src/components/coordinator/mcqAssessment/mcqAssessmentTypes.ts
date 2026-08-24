import { BloomKnowledgeLevel } from '../topicTypes';
import { QuestionBankItem } from '../questionBank/questionBankTypes';

export type McqTestStatus =
  | 'Draft'
  | 'Scheduled'
  | 'Active'
  | 'Closed'
  | 'Published'
  | 'Archived';

export interface KnowledgeRatioConfig {
  k1k2RememberUnderstand: number; // e.g. 30%
  k3Apply: number; // e.g. 40%
  k4Analyze: number; // e.g. 20%
  k5k6EvaluateCreate: number; // e.g. 10%
}

export interface UnitConstraintItem {
  unit: number;
  unitTitle: string;
  coCode: string;
  selected: boolean;
  minQuestions: number;
  availableCount: number;
}

export interface TopicConstraintItem {
  id: string;
  unit: number;
  topic: string;
  coCode: string;
  selected: boolean;
  availableQuestionsCount: number;
}

export interface TestScheduleConfig {
  startDate: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endDate: string; // YYYY-MM-DD
  endTime: string; // HH:MM
  durationMinutes: number; // e.g. 45
  timezone: string;
  scheduledWindowText: string;
}

export interface McqTestLiveStats {
  totalEnrolled: number;
  inProgress: number;
  submitted: number;
  notStarted: number;
  averageScorePercentage: number;
  highestScore: number;
  lowestScore: number;
  startedAt?: string;
  timeRemainingMinutes?: number;
}

export interface McqAssessmentTest {
  id: string;
  testCode: string; // Display/System Code e.g. "MCQ-DS-2026-01"
  secureTestCode: string; // Passcode e.g. "DS-8K4P"
  testName: string;
  courseCode: string;
  courseTitle: string;
  department: string;
  batch: string; // e.g. "Batch 2024–2028 (Semester 4 - Section A)"
  numberOfQuestions: number;
  totalMarks: number;
  marksPerQuestion: number;
  knowledgeRatio: KnowledgeRatioConfig;
  unitConstraints: number[]; // array of selected unit numbers [1, 2]
  topicConstraints: string[]; // array of selected topic names
  questionSource: 'approved_bank' | 'generate_missing_neuro_ai';
  status: McqTestStatus;
  
  // Coordinator & Authoring Metadata
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  approvedBy?: string;
  approvalDate?: string;
  isApprovedForInstructor: boolean;
  version: string;
  instructions: string;

  // Question IDs linked from Question Bank
  questionIds: string[];
  attachedQuestions?: QuestionBankItem[];

  // Instructor Scheduling & Activation
  schedule?: TestScheduleConfig;
  eligibleStudentsCount: number;
  instructorName?: string;
  activatedAt?: string;
  closedAt?: string;

  // Live Participation Data
  liveStats?: McqTestLiveStats;
}

export interface QuestionValidationResult {
  isSufficient: boolean;
  requiredCount: number;
  availableCount: number;
  deficitCount: number;
  summaryMessage: string;
  unmetConstraints: {
    type: 'Unit' | 'KnowledgeLevel' | 'Topic' | 'Overall';
    label: string;
    required: number;
    available: number;
    deficit: number;
    remediationTip: string;
  }[];
}
