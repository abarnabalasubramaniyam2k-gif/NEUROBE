import { QuestionResultItem } from '../../student/tests/studentTestTypes';

export type StudentAttemptStatus =
  | 'Submitted'
  | 'In-Progress'
  | 'Not Attempted'
  | 'Absent';

export interface StudentKnowledgeScore {
  level: string; // e.g. "K1 Remember", "K2 Understand", "K3 Apply", "K4 Analyze"
  totalQuestions: number;
  correctQuestions: number;
  percentage: number;
}

export interface StudentAttemptSummary {
  studentRegNo: string;
  studentName: string;
  score: number;
  maxScore: number;
  percentage: number;
  status: StudentAttemptStatus;
  submittedAt: string;
  timeTakenSeconds?: number;
  grade?: string;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  knowledgeBreakdown: StudentKnowledgeScore[];
  questionResponses: QuestionResultItem[];
}

export interface ScoreDistributionItem {
  range: string; // e.g. "0–5 Marks", "6–10 Marks", "11–15 Marks", "16–20 Marks"
  scoreRangeText: string;
  minScore: number;
  maxScore: number;
  count: number;
  percentage: number;
  color: string;
}

export interface KnowledgeLevelAnalysisItem {
  level: string; // e.g. "K1 Remember", "K2 Understand", "K3 Apply", "K4 Analyze", "K5 Evaluate", "K6 Create"
  levelShort: string; // e.g. "K1", "K2", "K3", "K4"
  description: string;
  questions: number; // question count in the finalized test
  averagePerformance: number; // % performance across cohort
  totalMarksAllocated: number;
  averageMarksObtained: number;
  statusText?: 'Exceeded Benchmark' | 'Attained' | 'Moderate Gap' | 'Critical Gap';
}

export interface McqTestResultsSummary {
  students: number; // Total Enrolled
  attempted: number; // Started / In-progress or submitted
  submitted: number; // Completed & auto-graded
  averageScore: number; // Average marks out of totalMarks
  highestScore: number; // Highest score achieved
  lowestScore: number; // Lowest score
  averagePercentage: number;
  passPercentage: number;
  totalMarks: number;
  totalQuestions: number;
}

export interface FinalizedMcqTestResult {
  testId: string;
  testCode: string;
  testName: string;
  courseCode: string;
  courseTitle: string;
  department: string;
  batch: string;
  version: string; // e.g. "v1.2 Finalized"
  isFinalized: boolean;
  finalizedAt: string;
  totalMarks: number;
  numberOfQuestions: number;
  durationMinutes: number;
  instructorName: string;
  summary: McqTestResultsSummary;
  scoreDistribution: ScoreDistributionItem[];
  knowledgeAnalysis: KnowledgeLevelAnalysisItem[];
  studentResults: StudentAttemptSummary[];
}
