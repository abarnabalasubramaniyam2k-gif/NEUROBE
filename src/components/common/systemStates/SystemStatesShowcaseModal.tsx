import React, { useState } from 'react';
import {
  X,
  Layers,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  ShieldAlert,
  ToggleLeft,
  Gauge,
  FileSpreadsheet,
  UserX,
  Calculator,
  Clock,
  Lock,
  FileWarning,
  Loader2,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { LoadingState } from './LoadingState';
import { SkeletonLoader } from './SkeletonLoader';
import { EmptyState } from './EmptyState';
import { SuccessState } from './SuccessState';
import { WarningState } from './WarningState';
import { ErrorState } from './ErrorState';
import { PermissionDeniedState } from './PermissionDeniedState';
import { FeatureDisabledState } from './FeatureDisabledState';
import { LimitReachedState } from './LimitReachedState';
import {
  BulkRowValidationError,
  DuplicateUserError,
  AiGenerationFailureState,
  InvalidAiOutputState,
  QuestionBankInsufficientState,
  MarksTotalMismatchState,
  ExpiredTestCodeState,
  UnauthorizedCourseState,
  InvalidFileUploadState,
} from './SpecificStates';

interface SystemStatesShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialStateKey?: string;
}

export const SystemStatesShowcaseModal: React.FC<SystemStatesShowcaseModalProps> = ({
  isOpen,
  onClose,
  initialStateKey = 'loading',
}) => {
  const [activeTab, setActiveTab] = useState<string>(initialStateKey);
  const [demoProgress, setDemoProgress] = useState<number>(68);

  if (!isOpen) return null;

  const categories = [
    {
      group: 'Core Reusable UI Patterns',
      items: [
        { id: 'loading', label: 'Loading State', icon: Loader2 },
        { id: 'skeleton', label: 'Skeleton Loader', icon: Layers },
        { id: 'empty', label: 'Empty State', icon: HelpCircle },
        { id: 'success', label: 'Success State', icon: CheckCircle2 },
        { id: 'warning', label: 'Warning State', icon: AlertTriangle },
        { id: 'error', label: 'Error State', icon: AlertOctagon },
        { id: 'permission', label: 'Permission Denied', icon: ShieldAlert },
        { id: 'feature_disabled', label: 'Feature Disabled', icon: ToggleLeft },
        { id: 'limit_reached', label: 'Limit Reached', icon: Gauge },
      ],
    },
    {
      group: 'Specific Institutional States',
      items: [
        { id: 'bulk_row_error', label: '1. Bulk Import: Row Validation', icon: FileSpreadsheet },
        { id: 'duplicate_user', label: '2. Duplicate User: Conflicting Field', icon: UserX },
        { id: 'ai_gen_failure', label: '3. AI Generation Failure: Retry', icon: Sparkles },
        { id: 'invalid_ai_output', label: '4. Invalid AI Output: Guardrail', icon: FileWarning },
        { id: 'qb_insufficient', label: '5. Question Bank Insufficient', icon: Layers },
        { id: 'marks_mismatch', label: '6. Marks Total Mismatch', icon: Calculator },
        { id: 'expired_code', label: '7. Expired Test Code', icon: Clock },
        { id: 'unauthorized_course', label: '8. Unauthorized Course', icon: Lock },
        { id: 'invalid_file', label: '9. Invalid File Type / Size', icon: FileWarning },
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-fadeIn">
      <div
        className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-purple-300">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold border border-purple-400/20">
                  NEUROBE System UI Architecture
                </span>
                <span className="text-xs text-slate-400 font-mono">18 Standard States</span>
              </div>
              <h3 className="font-extrabold text-base text-white tracking-tight">
                Unified System State Patterns & Institutional Guardrails
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body with Left Navigation and Right Preview */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Left State Selector Sidebar */}
          <div className="w-full md:w-72 bg-slate-50 border-r border-slate-200 p-4 overflow-y-auto space-y-4 shrink-0">
            {categories.map((cat, catIdx) => (
              <div key={catIdx} className="space-y-1">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2">
                  {cat.group}
                </h4>
                <div className="space-y-0.5">
                  {cat.items.map((item) => {
                    const isSelected = activeTab === item.id;
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-all text-left cursor-pointer ${
                          isSelected
                            ? 'bg-purple-600 text-white shadow-xs'
                            : 'text-slate-700 hover:bg-slate-200/70 hover:text-slate-900'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right State Interactive Rendering Stage */}
          <div className="flex-1 bg-slate-100/60 p-6 overflow-y-auto flex items-center justify-center">
            <div className="w-full max-w-2xl animate-fadeIn">
              {/* 1. Loading State */}
              {activeTab === 'loading' && (
                <div className="space-y-4">
                  <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700">Loading State Interactive Variants:</span>
                    <button
                      type="button"
                      onClick={() => setDemoProgress((prev) => (prev >= 100 ? 10 : prev + 20))}
                      className="px-2.5 py-1 bg-purple-100 hover:bg-purple-200 text-purple-700 text-[11px] font-bold rounded-lg cursor-pointer"
                    >
                      Cycle Progress ({demoProgress}%)
                    </button>
                  </div>
                  <LoadingState
                    title="Extracting Syllabus Units & Bloom Prerequisites"
                    description="Parsing university regulation syllabus PDF and generating Course Outcome graph nodes via Gemini 1.5 Pro."
                    variant="ai"
                    progress={demoProgress}
                    estimatedTime="4 seconds"
                    onCancel={() => alert('Loading canceled')}
                  />
                </div>
              )}

              {/* 2. Skeleton Loader */}
              {activeTab === 'skeleton' && (
                <div className="space-y-4">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Content Placeholder Skeleton (Low CLS):
                  </div>
                  <SkeletonLoader type="table" count={3} />
                  <SkeletonLoader type="stats" />
                </div>
              )}

              {/* 3. Empty State */}
              {activeTab === 'empty' && (
                <EmptyState
                  title="No Continuous Internal Assessment (CIA) Papers Found"
                  description="You have not created or generated any question papers for CS3401 this semester. Begin by using our NBA-compliant question template engine."
                  primaryActionLabel="Create Assessment Paper"
                  onPrimaryAction={() => alert('Create assessment paper clicked')}
                  secondaryActionLabel="Import Question Bank Pool"
                  onSecondaryAction={() => alert('Import Question Bank Pool clicked')}
                  aiSuggestion="Would you like NEUROBE AI to draft a CIA-1 Paper based on Units 1 & 2?"
                  onTriggerAi={() => alert('AI generation triggered')}
                />
              )}

              {/* 4. Success State */}
              {activeTab === 'success' && (
                <SuccessState
                  title="CO–PO Articulation Matrix Successfully Endorsed"
                  description="The 6x12 mapping matrix for CS3401 has been cryptographically signed and published to the Institutional Accreditation Repository."
                  transactionId="NEUROBE-TXN-2026-0823-994A"
                  metadataItems={[
                    { label: 'Accreditation Cycle', value: 'NBA Tier-1 2026' },
                    { label: 'Attainment Target', value: '75.0% Overall' },
                    { label: 'Sign-off Faculty', value: 'Dr. Arun Kumar (HOD)' },
                    { label: 'Timestamp', value: '23 Aug 2026, 11:42 PM' },
                  ]}
                  primaryActionLabel="View Published Dossier"
                  onPrimaryAction={() => alert('View dossier clicked')}
                  secondaryActionLabel="Back to Workspace"
                  onSecondaryAction={() => alert('Back to workspace clicked')}
                />
              )}

              {/* 5. Warning State */}
              {activeTab === 'warning' && (
                <WarningState
                  title="High Cognitive Weight Imbalance in CIA-1 Paper"
                  description="Your selected question pool assigns 85% of total marks to K1/K2 (Remember/Understand) levels, which violates the NBA Tier-1 threshold requiring at least 40% Higher Order Thinking (K3-K6)."
                  remedyAction="Substitute 2 Remember questions with K4 (Analyze) or K5 (Evaluate) questions from Unit 2."
                  impactList={[
                    'NBA Criterion 3.1 compliance score will decrease by 12 points',
                    'Internal Assessment Committee will flag for revision prior to final print',
                  ]}
                  primaryActionLabel="Auto-Balance Bloom Taxonomy"
                  onPrimaryAction={() => alert('Auto-balance clicked')}
                  secondaryActionLabel="Acknowledge & Proceed"
                  onSecondaryAction={() => alert('Acknowledge clicked')}
                />
              )}

              {/* 6. Error State */}
              {activeTab === 'error' && (
                <ErrorState
                  title="Failed to Connect to University Student ERP System"
                  description="The remote student enrollment database API rejected the synchronization handshake due to a gateway token expiration."
                  errorCode="ERR_ERP_GATEWAY_TIMEOUT_504"
                  technicalDetails={`Request: GET https://erp.institution.edu/api/v2/roster/2026/cs\nStatus: 504 Gateway Timeout\nCorrelation ID: 8842-9901-bbfa-3321\nTimestamp: 2026-08-23T23:59:12Z`}
                  onRetry={() => alert('Retry handshake')}
                  retryLabel="Retry Handshake Connection"
                  secondaryActionLabel="Check ERP Configuration"
                  onSecondaryAction={() => alert('Check ERP config')}
                />
              )}

              {/* 7. Permission Denied State */}
              {activeTab === 'permission' && (
                <PermissionDeniedState
                  title="Access Restricted: Academic Council Configuration"
                  description="Modifying global NBA Tier-1 attainment threshold parameters requires Super Admin institutional clearance."
                  requiredRole="Institutional Super Admin / Dean Academics"
                  currentRole="Course Instructor (Dr. Priya Selvam)"
                  onRequestAccess={() => alert('Elevated access requested')}
                  onSwitchRole={() => alert('Switch to Super Admin role')}
                />
              )}

              {/* 8. Feature Disabled State */}
              {activeTab === 'feature_disabled' && (
                <FeatureDisabledState
                  featureName="Automated Lesson Plan Generation"
                  category="AI Content Generation"
                  governanceNote="This feature has been deactivated for the current semester under Institutional Governance Policy #2026-F."
                  onContactAdmin={() => alert('Contacting Administrator')}
                  onViewFeatures={() => alert('Viewing Feature Flags')}
                />
              )}

              {/* 9. Limit Reached State */}
              {activeTab === 'limit_reached' && (
                <LimitReachedState
                  resourceName="Monthly AI Question Bank Generation Quota"
                  currentUsage={500}
                  limitThreshold={500}
                  unit="questions"
                  period="Monthly Institutional Billing Period"
                  exactReason="Your institution has reached the ceiling of 500 AI Question formulations allocated for the current academic billing cycle."
                  resetDate="September 1, 2026 at 00:00 UTC"
                  onRequestQuotaIncrease={() => alert('Quota increase requested')}
                  onManageUsage={() => alert('Managing usage limits')}
                />
              )}

              {/* 10. Specific 1: Bulk Row Error */}
              {activeTab === 'bulk_row_error' && (
                <BulkRowValidationError
                  rowNum={42}
                  fieldName="email"
                  invalidValue="suresh.kumar_invalid_mail"
                  issueDescription="Email does not match standard institutional regex format (*@institution.edu.in)."
                  suggestedCorrection="suresh.kumar@vetri.edu.in"
                  onApplyCorrection={() => alert('Suggested correction applied to Row #42')}
                  onManualEdit={() => alert('Opened inline cell editor')}
                  onDiscardRow={() => alert('Row #42 discarded from batch')}
                />
              )}

              {/* 11. Specific 2: Duplicate User */}
              {activeTab === 'duplicate_user' && (
                <DuplicateUserError
                  conflictingField="registerNumber"
                  conflictingValue="24CS1042"
                  existingUserName="Kavin Raj (Student)"
                  existingUserId="USR-2024-CS1042"
                  existingUserRole="B.Tech Computer Science (Batch 2024–2028)"
                  onViewExisting={() => alert('Inspecting existing user profile')}
                  onEditConflict={() => alert('Editing conflicting register number')}
                />
              )}

              {/* 12. Specific 3: AI Gen Failure */}
              {activeTab === 'ai_gen_failure' && (
                <AiGenerationFailureState
                  moduleName="Automated MCQ Assessment Synthesizer"
                  errorMessage="The neural model generation stream was interrupted by a rate limit exception on Gemini 1.5 Pro."
                  onRetry={() => alert('Retrying generation with fallback model')}
                  onFallbackManual={() => alert('Switching to manual question composer')}
                  modelAttempted="Gemini 1.5 Pro (Temperature 0.3)"
                />
              )}

              {/* 13. Specific 4: Invalid AI Output */}
              {activeTab === 'invalid_ai_output' && (
                <InvalidAiOutputState
                  unmetSchemaRules={[
                    'Expected 6 distinct Course Outcomes, but AI output returned only 4.',
                    'Unit 3 objective was tagged with invalid Bloom level "K7" (Standard scale is K1 to K6).',
                    'Missing required "rationale" explanation string for PO3 correlation.',
                  ]}
                  rawSnippet={`{\n  "courseOutcomes": [\n    {"coCode": "CO1", "bloom": "K2"},\n    {"coCode": "CO2", "bloom": "K7"}\n  ]\n}`}
                  onRegenerate={() => alert('Regenerating with strict JSON schema validator')}
                  onManualReviewAndFix={() => alert('Opening manual schema correction modal')}
                  onDiscard={() => alert('Discarded invalid output')}
                />
              )}

              {/* 14. Specific 5: Question Bank Insufficient */}
              {activeTab === 'qb_insufficient' && (
                <QuestionBankInsufficientState
                  unmetConstraints={[
                    { coCode: 'CO3', bloomLevel: 'K4 (Analyze)', marksPerQuestion: 10, requiredCount: 4, availableCount: 1 },
                    { coCode: 'CO4', bloomLevel: 'K5 (Evaluate)', marksPerQuestion: 16, requiredCount: 2, availableCount: 0 },
                    { coCode: 'CO1', bloomLevel: 'K2 (Understand)', marksPerQuestion: 2, requiredCount: 5, availableCount: 3 },
                  ]}
                  onTriggerAiGeneration={() => alert('AI Question Bank formulation job triggered for 7 missing items')}
                  onRelaxConstraints={() => alert('Opening Blueprint constraint configuration')}
                  onAddManualQuestions={() => alert('Opening manual question creation modal')}
                />
              )}

              {/* 15. Specific 6: Marks Total Mismatch */}
              {activeTab === 'marks_mismatch' && (
                <MarksTotalMismatchState
                  bookletId="18"
                  studentName="Kavitha Murugan (24CS1018)"
                  calculatedQuestionSum={78}
                  scannedHeaderTotal={72}
                  maxMarks={100}
                  onVerifyAndAcknowledge={(verifiedSum) => alert(`Marks verified and committed as ${verifiedSum}/100`)}
                  onInspectBookletScan={() => alert('Opening booklet scanned pages viewer')}
                />
              )}

              {/* 16. Specific 7: Expired Test Code */}
              {activeTab === 'expired_code' && (
                <ExpiredTestCodeState
                  inputCode="DS-EXPIRED"
                  testName="Data Structures & Dynamic Programming Unit Test 1"
                  scheduledWindow="Today 10:00 AM – 11:30 AM"
                  expiredAt="11:30 AM (2 hours ago)"
                  instructorName="Dr. Priya Selvam (CSE)"
                  onRetryNewCode={() => alert('Enter new code form focus')}
                  onBackToTestList={() => alert('Returning to student tests list')}
                />
              )}

              {/* 17. Specific 8: Unauthorized Course */}
              {activeTab === 'unauthorized_course' && (
                <UnauthorizedCourseState
                  courseCode="CS402"
                  courseTitle="Advanced Distributed Systems & Cloud Infrastructure"
                  requiredDepartment="Computer Science & Engineering (Semester 7)"
                  onRequestEnrollment={() => alert('Enrollment request submitted to Course Coordinator')}
                  onSwitchCourse={() => alert('Navigating to user enrolled courses list')}
                />
              )}

              {/* 18. Specific 9: Invalid File Upload */}
              {activeTab === 'invalid_file' && (
                <InvalidFileUploadState
                  fileName="semester_syllabus_archive.exe"
                  fileSizeFormatted="34.8 MB"
                  allowedFormats={['PDF (.pdf)', 'Word (.docx)', 'Excel (.xlsx)', 'CSV (.csv)']}
                  maxSizeFormatted="25 MB"
                  rejectionReason="unsupported_extension"
                  onTryAgain={() => alert('Triggering file picker dialog')}
                />
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>All system states conform to friendly, direct, and actionable guidelines.</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-colors cursor-pointer"
          >
            Done Previewing
          </button>
        </div>
      </div>
    </div>
  );
};
