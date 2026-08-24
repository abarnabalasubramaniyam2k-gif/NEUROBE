import { AttainmentStatus, BloomsLevel } from '../../../types';

export type AttainmentCalculationState = 'Draft' | 'Calculating' | 'Calculated' | 'Approved' | 'Superseded';

export interface AttainmentFormulaVersion {
  id: string;
  versionCode: string; // e.g. "v2.4 - NBA Tier-1 Standard"
  name: string;
  description: string;
  regulation: string; // e.g. "R2024 CBCS"
  directWeight: number; // e.g. 0.80 (80%)
  indirectWeight: number; // e.g. 0.20 (20%)
  cieWeight: number; // inside direct e.g. 0.80
  seeWeight: number; // inside direct e.g. 0.20
  targetStudentPercentage: number; // e.g. 60% of students scoring >= threshold
  level1Threshold: number; // e.g. 50%
  level2Threshold: number; // e.g. 60%
  level3Threshold: number; // e.g. 70%
  assessmentWeights: {
    cia1: number; // e.g. 30%
    cia2: number; // e.g. 30%
    mcqQuizzes: number; // e.g. 15%
    labAssignments: number; // e.g. 25%
  };
  isDefault?: boolean;
}

export interface ProgramOutcomeVersion {
  id: string;
  code: string; // e.g. "NBA-PO-2024-R1"
  name: string;
  framework: string; // "Washington Accord / NBA Tier-1"
  totalPos: number; // 12 POs + 2 PSOs
  effectiveAcademicYear: string;
}

export interface CoAttainmentItem {
  coCode: string; // CO1 .. CO5
  title: string;
  statement: string;
  bloomsLevel: BloomsLevel;
  targetPercentage: number; // e.g. 75%
  attainedPercentage: number; // e.g. 78.4%
  attainmentLevel: number; // e.g. 2.64 out of 3.0
  status: 'Target Met' | 'Target Exceeded' | 'Needs Remediation';
  evidenceCount: number; // e.g. 38 question instances
  studentsAttempted: number; // e.g. 68
  studentsMeetingThreshold: number; // e.g. 54
  directCieScore: number;
  seeScore: number;
  gapPercentage: number;
  assessmentsCount: number;
  mappedPos: string[]; // e.g. ["PO1", "PO2", "PO3", "PSO1"]
}

export interface PoAttainmentItem {
  poCode: string; // PO1 .. PO12, PSO1, PSO2
  poName: string;
  shortName: string;
  mappedCos: {
    coCode: string;
    correlationLevel: 1 | 2 | 3;
  }[];
  targetAttainment: number; // e.g. 75%
  calculatedAttainmentPct: number; // e.g. 81.2%
  calculatedAttainmentLevel: number; // e.g. 2.44 out of 3.0
  status: 'High Attainment' | 'Moderate' | 'Needs Attention';
  evidenceContributionsCount: number;
}

export interface AssessmentEvidenceItem {
  id: string;
  assessmentName: string; // "CIA 1", "CIA 2", "Formative MCQ Quiz 1", "Lab Practical"
  assessmentDate: string;
  questionNo: string; // "Q1(a)", "Q3", "MCQ-14"
  questionText: string;
  mappedCo: string; // "CO1", "CO2", etc.
  bloomsLevel: BloomsLevel;
  maxMarks: number;
  cohortAverageMarks: number;
  cohortAveragePct: number;
  studentsAttempted: number;
  studentsScoringAbove60: number;
  status: 'Approved' | 'Verified' | 'Pending';
  verifiedBy: string; // "Prof. Priya Selvam"
  verifiedAt: string;
  rubricCriteria?: string;
  sampleAnswerScriptPage?: number;
}

export interface StudentAttainmentRecord {
  id: string;
  regNo: string;
  name: string;
  section: 'A' | 'B';
  cia1Total: number; // out of 50
  cia2Total: number; // out of 50
  quizTotal: number; // out of 20
  labTotal: number; // out of 25
  coScores: {
    CO1: { score: number; max: number; pct: number; status: 'Met' | 'Unmet' };
    CO2: { score: number; max: number; pct: number; status: 'Met' | 'Unmet' };
    CO3: { score: number; max: number; pct: number; status: 'Met' | 'Unmet' };
    CO4: { score: number; max: number; pct: number; status: 'Met' | 'Unmet' };
    CO5: { score: number; max: number; pct: number; status: 'Met' | 'Unmet' };
  };
  overallAttainmentPct: number;
  overallStatus: 'Exemplary' | 'Proficient' | 'Needs Support';
  evidenceCount: number;
}

export interface CalculationAuditReport {
  calculatedAt: string;
  calculatedBy: string;
  formulaVersion: string;
  poVersion: string;
  courseCode: string;
  courseName: string;
  cohortSize: number;
  directAttainmentOverall: number;
  indirectAttainmentOverall?: number;
  finalCompositeAttainment: number;
  auditHash: string;
  isApproved: boolean;
  approvedBy?: string;
  approvedAt?: string;
  digitalSignature?: string;
}
