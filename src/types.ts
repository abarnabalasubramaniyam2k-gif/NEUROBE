export type UserRole =
  | 'super_admin'
  | 'erp_admin'
  | 'course_coordinator'
  | 'course_instructor'
  | 'student';

export type UserStatus = 'Invited' | 'Active' | 'Locked' | 'Inactive';
export type MasterDataStatus = 'Draft' | 'Active' | 'Inactive' | 'Archived';
export type CourseArtifactStatus = 'Draft' | 'Processing' | 'Review' | 'Approved' | 'Archived' | 'Failed';
export type QuestionStatus = 'Draft' | 'Generated' | 'Reviewed' | 'Approved' | 'Retired';
export type TestStatus = 'Draft' | 'Scheduled' | 'Active' | 'Closed' | 'Published' | 'Archived';
export type MarksExtractionStatus = 'Uploaded' | 'Processing' | 'Review' | 'Verified' | 'Approved' | 'Failed';
export type AttainmentStatus = 'Draft' | 'Calculating' | 'Calculated' | 'Approved' | 'Superseded';
export type FeatureStatus = 'Enabled' | 'Disabled';

export type AiJobState = 'Queued' | 'Processing' | 'Completed' | 'Failed' | 'Cancelled';
export type AiTagType = 'AI Generated' | 'AI Suggested' | 'AI Inferred' | 'Needs Review';

export type BloomsLevel = 'K1 Remember' | 'K2 Understand' | 'K3 Apply' | 'K4 Analyze' | 'K5 Evaluate' | 'K6 Create';

export interface AuthUserAccount {
  id: string;
  name: string;
  tamilName?: string;
  email: string;
  password: string; // Prototype dummy password
  role: UserRole;
  roleTitle: string;
  department: string;
  avatar: string;
  regNo?: string; // Register Number for Student or Staff ID for Faculty/Admin
  staffId?: string;
  institution?: string;
  programme?: string;
  batch?: string;
  phoneNumber?: string;
  officeRoom?: string;
  academicYear?: string;
  badge?: string;
  status: 'Active' | 'Locked' | 'Inactive' | 'FirstLogin';
  statusReason?: string;
  lastLogin?: string;
}

export type UserProfile = AuthUserAccount;

export type NotificationCategory =
  | 'ai_job_completed'
  | 'syllabus_review'
  | 'test_scheduled'
  | 'test_active'
  | 'marks_verification'
  | 'result_published'
  | 'attainment_calculated';

export interface NotificationItem {
  id: string;
  type: NotificationCategory;
  title: string;
  message: string;
  timestamp: string;
  createdAt: string; // ISO format or relative
  isRead: boolean;
  targetRole?: UserRole | 'all';
  courseCode?: string;
  courseTitle?: string;
  ctaLabel: string;
  actionType: 'navigate_module' | 'open_test' | 'open_job' | 'open_export' | 'custom';
  targetModule?: string;
  targetRoleToSwitch?: UserRole;
  meta?: Record<string, any>;
}

export type AuthScreenType = 'login' | 'first_login' | 'forgot_password';

export interface CourseOutcome {
  id: string;
  code: string; // e.g. CO1, CO2
  statement: string;
  bloomsLevel: BloomsLevel;
  targetAttainment: number; // e.g. 75%
  weightage: number; // percentage
  status: CourseArtifactStatus;
  aiSuggested?: boolean;
  confidence?: number;
  rationale?: string;
}

export interface CoPoMappingCell {
  coCode: string;
  poCode: string; // PO1 .. PO12, PSO1, PSO2
  level: 0 | 1 | 2 | 3; // 0=None, 1=Low, 2=Med, 3=High
  status: 'Draft' | 'AI Suggested' | 'Approved' | 'Edited';
  confidence: number;
  rationale: string;
  justification: string;
}

export interface QuestionItem {
  id: string;
  qNo: string;
  text: string;
  marks: number;
  coCode: string;
  bloomsLevel: BloomsLevel;
  status: QuestionStatus;
  aiSuggested?: boolean;
  confidence?: number;
  rationale?: string;
  rubricHint?: string;
}

export interface StudentMarkRow {
  id: string;
  regNo: string;
  name: string;
  qMarks: Record<string, number>;
  total: number;
  maxTotal: number;
  coAttained: Record<string, number>; // coCode -> %
  ocrConfidence: number;
  status: MarksExtractionStatus;
  needsReviewNotes?: string;
}

export type AiJobCategory =
  | 'Syllabus Extraction'
  | 'CO–PO Mapping'
  | 'Topic Structuring'
  | 'Lesson Plan'
  | 'Material Generation'
  | 'Question Generation'
  | 'Marks Extraction';

export interface AiJobResultData {
  summary: string;
  keyOutputs: { label: string; value: string | number }[];
  contentPreview?: string;
  structuredItems?: { title: string; subtitle?: string; tag?: string; score?: string }[];
  downloadableFormat?: string;
  appliedModule?: string;
}

export interface AiJobItem {
  id: string;
  title: string;
  jobType: AiJobCategory;
  course: string;
  courseCode?: string;
  module: string;
  state: AiJobState;
  progress: number;
  timestamp: string;
  createdAt?: string;
  initiatedBy: string;
  confidenceScore?: number;
  details?: string;
  errorMessage?: string;
  queuePosition?: number;
  estimatedRemaining?: string;
  resultData?: AiJobResultData;
}

export interface RemediationAction {
  id: string;
  coCode: string;
  gapPercent: number; // e.g. -6.4%
  actionProposed: string;
  targetBatch: string;
  facultyOwner: string;
  timeline: string;
  status: 'Proposed' | 'Approved' | 'In Progress' | 'Completed';
  aiRationale: string;
  confidence: number;
}

export type AuditActionType =
  | 'User Management'
  | 'Curriculum & Syllabus'
  | 'Assessments & Marks'
  | 'Feature & Governance'
  | 'CO-PO Mapping'
  | 'System & Security'
  | 'Academic Structure';

export type AuditEntityType =
  | 'User Profile'
  | 'Syllabus Master'
  | 'Exam Marks'
  | 'Feature Configuration'
  | 'CO-PO Matrix'
  | 'Course Offering'
  | 'Role Permission'
  | 'Usage Limits'
  | 'Program Outcome';

export type AuditStatus = 'Success' | 'Completed' | 'Approved' | 'Flagged' | 'Rejected' | 'Modified' | 'Warning';

export interface AuditDiffItem {
  field: string;
  label?: string;
  before: string | number | boolean | null | undefined;
  after: string | number | boolean | null | undefined;
  type?: 'text' | 'number' | 'boolean' | 'badge' | 'status';
}

export interface AuditActor {
  id: string;
  name: string;
  email: string;
  role: string;
  roleTitle: string;
  avatar?: string;
  ipAddress?: string;
  device?: string;
  authMethod?: string;
}

export interface AuditLogEntry {
  id: string;
  actor: AuditActor;
  action: string;
  actionType: AuditActionType;
  entity: string;
  entityType: AuditEntityType;
  entityId?: string;
  timestamp: string; // ISO date string e.g. '2026-08-23T21:45:00Z'
  relativeTime: string; // e.g. '12 mins ago'
  status: AuditStatus;
  summary: string;
  justification?: string;
  auditChainHash?: string;
  diffSummary?: string;
  beforeState: Record<string, any> | null;
  afterState: Record<string, any>;
  diffs?: AuditDiffItem[];
  metadata?: {
    courseCode?: string;
    department?: string;
    batch?: string;
    ipAddress?: string;
    sessionId?: string;
    nbaCriterion?: string;
    securityFlags?: string[];
  };
}

