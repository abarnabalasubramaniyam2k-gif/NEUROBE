import { BloomsLevel, MarksExtractionStatus } from '../../../types';

export type AssistantLinkStatus = 'Active' | 'Expired' | 'Revoked' | 'Completed';

export interface AssistantVerificationInvite {
  id: string;
  assistantName: string;
  assistantEmail: string;
  assistantRole: string;
  courseCode: string;
  courseName: string;
  assessmentId: string;
  assessmentName: string;
  expiryDays: number;
  expiryDate: string;
  maxUsage?: number;
  usageCount: number;
  secureCode: string; // e.g. "739-104"
  secureUrl: string;
  status: AssistantLinkStatus;
  assignedStudentIds: string[];
  assignedStudentsCount: number;
  verifiedByAssistantCount: number;
  createdAt: string;
  allowMarkSuggestions: boolean;
  notes?: string;
}

export interface ExtractedQuestionMark {
  qNo: string;
  part: 'Part A' | 'Part B' | 'Part C';
  coCode: string;
  bloomsLevel: BloomsLevel;
  maxMarks: number;
  extractedMark: number;
  confidence: number; // e.g. 98, 64
  verifiedMark: number;
  isManuallyEdited?: boolean;
  originalExtractedMark?: number;
  isLowConfidence?: boolean;
  assistantSuggestedMark?: number;
  assistantNotes?: string;
  notes?: string;
  boundingBox?: {
    pageNumber: number;
    x: number;
    y: number;
    width: number;
    height: number;
  };
  cropImageLabel?: string;
}

export interface StudentAnswerSheetGroup {
  id: string;
  regNo: string;
  studentName: string;
  avatar?: string;
  startPage: number;
  endPage: number;
  totalPages: number;
  extractedCoverTotal: number;
  calculatedSumTotal: number;
  hasMismatch: boolean;
  hasLowConfidence: boolean;
  hasManualCorrections?: boolean;
  status: MarksExtractionStatus;
  verifiedByAssistant?: boolean;
  assistantName?: string;
  verifiedAt?: string;
  verifiedBy?: string;
  approvedAt?: string;
  approvedBy?: string;
  sectionMarks: {
    partA: number;
    partB: number;
    partC?: number;
  };
  maxMarks: number;
  questions: ExtractedQuestionMark[];
  evaluationNotes?: string;
  scannedBookletImage?: string;
}

export interface UploadedBatchFile {
  id: string;
  fileName: string;
  fileSizeBytes: number;
  fileSizeFormatted: string;
  totalPages: number;
  detectedStudentCount: number;
  uploadTimestamp: string;
  status: MarksExtractionStatus;
  courseCode: string;
  courseName: string;
  assessmentName: string;
  dpi: number;
}
