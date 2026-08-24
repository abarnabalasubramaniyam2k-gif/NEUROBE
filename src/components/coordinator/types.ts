export type StepId =
  | '01_syllabus'
  | '02_copo_mapping'
  | '03_topics'
  | '04_pedagogy'
  | '05_lesson_plan'
  | '06_materials'
  | '07_question_bank'
  | '08_cia_tests'
  | '09_teaching_eval'
  | '10_attainment';

export type StepStatus = 'Approved' | 'Review' | 'Draft' | 'In Progress' | 'Completed' | 'Pending';

export interface AcademicStepInfo {
  id: StepId;
  stepNumber: string;
  title: string;
  shortTitle: string;
  status: StepStatus;
  progressPct: number;
  whereYouAre: string;
  whatIsComplete: string;
  whatNeedsReview: string;
  nextActionRequired: string;
  nextActionCtaText: string;
  description: string;
}

export interface CoursePreparationProgress {
  syllabus: 'Approved' | 'Review' | 'Draft';
  copoMapping: 'Approved' | 'Review' | 'Draft';
  topics: 'Approved' | 'Review' | 'Draft';
  lessonPlan: 'Approved' | 'Review' | 'Draft';
  questionBankCount: number;
  questionBankStatus: 'Approved' | 'Review' | 'Draft' | 'Active';
  cia: 'Approved' | 'Review' | 'Draft' | 'In Progress';
  overallReadinessPct: number;
}

export interface AssignedCourse {
  id: string;
  code: string;
  title: string;
  programme: string;
  batch: string;
  term: string;
  academicYear: string;
  studentCount: number;
  regulation: string;
  credits: number;
  contactHours: { l: number; t: number; p: number };
  coordinator: {
    name: string;
    email: string;
    role: string;
  };
  hasInstructorAccess: boolean;
  instructors: string[];
  department: string;
  progress: CoursePreparationProgress;
  nextActionHint: string;
  activeUnit: string;
  currentCia: string;
}
