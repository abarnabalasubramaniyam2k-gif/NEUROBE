export type StudentTestStatus = 'Active' | 'Upcoming' | 'Completed';

export interface StudentOptionItem {
  key: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface StudentTestQuestion {
  id: string;
  qNo: number;
  questionText: string;
  options: StudentOptionItem[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation?: string;
  marks: number;
  coCode?: string;
  knowledgeLevel?: string;
  topic?: string;
}

export interface QuestionResultItem {
  qNo: number;
  questionText: string;
  userAnswer: 'A' | 'B' | 'C' | 'D' | null;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  isCorrect: boolean;
  marksAwarded: number;
  maxMarks: number;
  explanation?: string;
  coCode?: string;
  knowledgeLevel?: string;
  options: StudentOptionItem[];
}

export interface StudentTestResult {
  submittedAt: string;
  totalQuestions: number;
  answeredCount: number;
  unansweredCount: number;
  score: number;
  maxScore: number;
  percentage: number;
  grade: string;
  status: string;
  timeTakenSeconds: number;
  userAnswers: Record<number, 'A' | 'B' | 'C' | 'D' | null>;
  questionResults: QuestionResultItem[];
}

export interface StudentTestItem {
  id: string;
  testCode: string;
  secureTestCode: string; // e.g. "DS-8K4P"
  courseCode: string; // e.g. "CS301"
  courseTitle: string; // e.g. "Data Structures"
  testName: string; // e.g. "Data Structures — Unit Assessment"
  numberOfQuestions: number; // e.g. 20
  durationMinutes: number; // e.g. 30
  totalMarks: number;
  marksPerQuestion: number;
  status: StudentTestStatus;
  scheduledWindowText: string;
  startTime?: string;
  endTime?: string;
  scheduledDate?: string;
  instructions: string[];
  questions: StudentTestQuestion[];
  isResultPublished: boolean;
  batch: string;
  instructor: string;
  hall?: string;
  submissionResult?: StudentTestResult;
  topicsCovered?: string;
  cosCovered?: string[];
}

export type StudentTestFlowStep =
  | 'TEST_LIST'
  | 'JOIN_CODE_MODAL'
  | 'TEST_INSTRUCTIONS'
  | 'TEST_ATTEMPT'
  | 'TEST_REVIEW'
  | 'TEST_SUCCESS'
  | 'TEST_RESULT_VIEW';

export type CodeValidationState =
  | 'idle'
  | 'valid'
  | 'invalid'
  | 'expired'
  | 'not_started'
  | 'closed';
