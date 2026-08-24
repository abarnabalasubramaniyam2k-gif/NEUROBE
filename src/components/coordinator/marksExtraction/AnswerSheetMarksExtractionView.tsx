import React, { useState, useMemo } from 'react';
import {
  FileText,
  UploadCloud,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Clock,
  Check,
  ChevronRight,
  ChevronLeft,
  Search,
  Filter,
  ShieldCheck,
  Edit3,
  RotateCcw,
  Layers,
  ArrowRight,
  UserCheck,
  HelpCircle,
  FileCheck,
  Eye,
  Sliders,
  RefreshCw,
  XCircle,
  Lock,
  ExternalLink,
  Users,
  Key
} from 'lucide-react';
import { MarksExtractionStatus } from '../../../types';
import {
  AssistantVerificationInvite,
  ExtractedQuestionMark,
  StudentAnswerSheetGroup,
  UploadedBatchFile
} from './marksExtractionTypes';
import {
  INITIAL_BATCH_FILE,
  INITIAL_STUDENT_GROUPS,
  INITIAL_ASSISTANT_INVITES,
  AVAILABLE_COURSES,
  AVAILABLE_ASSESSMENTS
} from './mockMarksExtractionData';
import { ScannedBookletPreview } from './ScannedBookletPreview';
import { InviteAssistantModal } from './InviteAssistantModal';
import { AssistantVerificationPortal } from './AssistantVerificationPortal';
import { ApprovalConfirmationModal } from './ApprovalConfirmationModal';

interface AnswerSheetMarksExtractionViewProps {
  onTriggerAiJob?: (title: string, module: string) => void;
  onOpenExportModal?: () => void;
}

export const AnswerSheetMarksExtractionView: React.FC<AnswerSheetMarksExtractionViewProps> = ({
  onTriggerAiJob,
}) => {
  // Course and Assessment Selection
  const [selectedCourseCode, setSelectedCourseCode] = useState<string>('CS3401');
  const [selectedAssessmentId, setSelectedAssessmentId] = useState<string>('assess_cia1');

  // Upload Batch File State
  const [batchFile, setBatchFile] = useState<UploadedBatchFile>(INITIAL_BATCH_FILE);
  const [processingState, setProcessingState] = useState<MarksExtractionStatus>('Review');
  const [processingProgress, setProcessingProgress] = useState<number>(100);
  const [processingStepText, setProcessingStepText] = useState<string>(
    'Extractions complete and grouped into student booklets'
  );

  // Student Groups Data (40 students cohort)
  const [students, setStudents] = useState<StudentAnswerSheetGroup[]>(INITIAL_STUDENT_GROUPS);
  const [selectedStudentId, setSelectedStudentId] = useState<string>('grp_001');
  const [selectedQuestion, setSelectedQuestion] = useState<ExtractedQuestionMark | null>(null);

  // Assistant Invites State
  const [assistantInvites, setAssistantInvites] = useState<AssistantVerificationInvite[]>(INITIAL_ASSISTANT_INVITES);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState<boolean>(false);
  const [activeAssistantInviteForPortal, setActiveAssistantInviteForPortal] = useState<AssistantVerificationInvite | null>(null);

  // Approval Modal State
  const [isApprovalModalOpen, setIsApprovalModalOpen] = useState<boolean>(false);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Needs Review' | 'Discrepancy' | 'Verified'>('All');

  // Active Student
  const currentStudentIndex = useMemo(() => {
    const idx = students.findIndex((s) => s.id === selectedStudentId);
    return idx >= 0 ? idx : 0;
  }, [students, selectedStudentId]);

  const currentStudent = students[currentStudentIndex] || students[0];

  const currentCourse = useMemo(() => {
    return AVAILABLE_COURSES.find((c) => c.code === selectedCourseCode) || AVAILABLE_COURSES[0];
  }, [selectedCourseCode]);

  const currentAssessment = useMemo(() => {
    return AVAILABLE_ASSESSMENTS.find((a) => a.id === selectedAssessmentId) || AVAILABLE_ASSESSMENTS[0];
  }, [selectedAssessmentId]);

  // Overall Cohort Stats
  const totalStudentsCount = students.length;
  const verifiedCount = students.filter((s) => s.status === 'Verified' || s.status === 'Approved').length;
  const mismatchCount = students.filter((s) => s.hasMismatch).length;
  const lowConfidenceCount = students.filter((s) => s.hasLowConfidence).length;
  const manualEditsCount = students.filter((s) => s.hasManualCorrections || s.questions.some((q) => q.isManuallyEdited)).length;

  // Handle Mark Change
  const handleVerifiedMarkChange = (qNo: string, newMarkVal: number) => {
    setStudents((prev) =>
      prev.map((stud) => {
        if (stud.id !== currentStudent.id) return stud;

        const updatedQuestions = stud.questions.map((q) => {
          if (q.qNo === qNo) {
            const boundedVal = Math.max(0, Math.min(q.maxMarks, newMarkVal));
            const isEdited = boundedVal !== q.extractedMark;
            return {
              ...q,
              verifiedMark: boundedVal,
              isManuallyEdited: isEdited,
              originalExtractedMark: q.originalExtractedMark ?? q.extractedMark,
            };
          }
          return q;
        });

        // Recalculate sums
        const newCalculatedSum = updatedQuestions.reduce((acc, q) => acc + q.verifiedMark, 0);

        // Section marks
        const partA = updatedQuestions.filter((q) => q.part === 'Part A').reduce((acc, q) => acc + q.verifiedMark, 0);
        const partB = updatedQuestions.filter((q) => q.part === 'Part B').reduce((acc, q) => acc + q.verifiedMark, 0);
        const partC = updatedQuestions.filter((q) => q.part === 'Part C').reduce((acc, q) => acc + q.verifiedMark, 0);

        const hasAnyManual = updatedQuestions.some((q) => q.isManuallyEdited);

        return {
          ...stud,
          questions: updatedQuestions,
          calculatedSumTotal: newCalculatedSum,
          hasMismatch: stud.extractedCoverTotal !== newCalculatedSum,
          hasManualCorrections: hasAnyManual,
          sectionMarks: {
            partA,
            partB,
            partC,
          },
        };
      })
    );
  };

  // Revert mark to extracted OCR value
  const handleRevertMark = (qNo: string) => {
    setStudents((prev) =>
      prev.map((stud) => {
        if (stud.id !== currentStudent.id) return stud;

        const updatedQuestions = stud.questions.map((q) => {
          if (q.qNo === qNo) {
            return {
              ...q,
              verifiedMark: q.originalExtractedMark ?? q.extractedMark,
              isManuallyEdited: false,
            };
          }
          return q;
        });

        const newCalculatedSum = updatedQuestions.reduce((acc, q) => acc + q.verifiedMark, 0);
        const partA = updatedQuestions.filter((q) => q.part === 'Part A').reduce((acc, q) => acc + q.verifiedMark, 0);
        const partB = updatedQuestions.filter((q) => q.part === 'Part B').reduce((acc, q) => acc + q.verifiedMark, 0);
        const partC = updatedQuestions.filter((q) => q.part === 'Part C').reduce((acc, q) => acc + q.verifiedMark, 0);

        return {
          ...stud,
          questions: updatedQuestions,
          calculatedSumTotal: newCalculatedSum,
          hasMismatch: stud.extractedCoverTotal !== newCalculatedSum,
          hasManualCorrections: updatedQuestions.some((q) => q.isManuallyEdited),
          sectionMarks: { partA, partB, partC },
        };
      })
    );
  };

  // Confirm Current Student Marks
  const handleConfirmCurrentStudent = () => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id === currentStudent.id) {
          return {
            ...s,
            status: 'Verified',
            hasMismatch: false,
            verifiedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            verifiedBy: 'Prof. Priya Selvam',
          };
        }
        return s;
      })
    );

    if (onTriggerAiJob) {
      onTriggerAiJob(
        `Marks Verified for ${currentStudent.studentName} (${currentStudent.regNo})`,
        'Marks Extraction Engine'
      );
    }
  };

  // Navigate to Next Student
  const handleNextStudent = () => {
    if (currentStudentIndex < students.length - 1) {
      setSelectedStudentId(students[currentStudentIndex + 1].id);
      setSelectedQuestion(null);
    }
  };

  // Navigate to Previous Student
  const handlePrevStudent = () => {
    if (currentStudentIndex > 0) {
      setSelectedStudentId(students[currentStudentIndex - 1].id);
      setSelectedQuestion(null);
    }
  };

  // Handle Assistant Invite Actions
  const handleAddInvite = (newInvite: AssistantVerificationInvite) => {
    setAssistantInvites((prev) => [newInvite, ...prev]);
  };

  const handleRevokeInvite = (inviteId: string) => {
    setAssistantInvites((prev) =>
      prev.map((inv) => (inv.id === inviteId ? { ...inv, status: 'Revoked' } : inv))
    );
  };

  // Handle Assistant suggestions applied back
  const handleUpdateStudentMarksFromAssistant = (
    studentId: string,
    updatedQuestions: ExtractedQuestionMark[],
    notes?: string
  ) => {
    setStudents((prev) =>
      prev.map((stud) => {
        if (stud.id !== studentId) return stud;

        const newCalculatedSum = updatedQuestions.reduce((acc, q) => acc + q.verifiedMark, 0);
        const partA = updatedQuestions.filter((q) => q.part === 'Part A').reduce((acc, q) => acc + q.verifiedMark, 0);
        const partB = updatedQuestions.filter((q) => q.part === 'Part B').reduce((acc, q) => acc + q.verifiedMark, 0);
        const partC = updatedQuestions.filter((q) => q.part === 'Part C').reduce((acc, q) => acc + q.verifiedMark, 0);

        return {
          ...stud,
          questions: updatedQuestions,
          calculatedSumTotal: newCalculatedSum,
          hasMismatch: stud.extractedCoverTotal !== newCalculatedSum,
          hasManualCorrections: updatedQuestions.some((q) => q.isManuallyEdited),
          verifiedByAssistant: true,
          assistantName: 'Kavya Raman',
          status: 'Review',
          evaluationNotes: notes || stud.evaluationNotes,
          sectionMarks: { partA, partB, partC },
        };
      })
    );
  };

  // Handle Final Batch Approval
  const handleConfirmApproveAll = () => {
    setStudents((prev) =>
      prev.map((s) => ({
        ...s,
        status: 'Approved',
        hasMismatch: false,
        approvedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        approvedBy: 'Prof. Priya Selvam',
      }))
    );
    setProcessingState('Approved');

    if (onTriggerAiJob) {
      onTriggerAiJob('Approved 40 Verified Answer Sheet Extractions for CS3401 CIA-1', 'OBE Ledger Service');
    }
  };

  // Filtered student list
  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch =
        student.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.regNo.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (statusFilter === 'Needs Review') return student.status === 'Review';
      if (statusFilter === 'Discrepancy') return student.hasMismatch || student.hasLowConfidence;
      if (statusFilter === 'Verified') return student.status === 'Verified' || student.status === 'Approved';

      return true;
    });
  }, [students, searchQuery, statusFilter]);

  // =========================================================================
  // IF ASSISTANT PORTAL VIEW IS ACTIVATED
  // =========================================================================
  if (activeAssistantInviteForPortal) {
    return (
      <AssistantVerificationPortal
        invite={activeAssistantInviteForPortal}
        students={students}
        onUpdateStudentMarks={handleUpdateStudentMarksFromAssistant}
        onExitToInstructorView={() => setActiveAssistantInviteForPortal(null)}
      />
    );
  }

  return (
    <div className="space-y-5">
      {/* ------------------------------------------------------------------------- */}
      {/* TOP INSTRUCTOR CONTROL BAR & WORKFLOW ACTIONS                             */}
      {/* ------------------------------------------------------------------------- */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <FileCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">
                  Marks Verification & Ledger Workflow
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 text-purple-800 border border-purple-200">
                  NEURO AI OCR Engine
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Logged in as <strong>Prof. Priya Selvam</strong> (Course Instructor) • Mandatory faculty verification prior to OBE ledger lock
              </p>
            </div>
          </div>

          {/* Assistant Invitation & Final Approval Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Verification Progress Badge */}
            <div className="px-3.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-slate-800">
                Progress: <span className="text-purple-700 font-extrabold">{verifiedCount} of {totalStudentsCount} Verified</span>
              </span>
            </div>

            {/* Invite Assistant Button */}
            <button
              type="button"
              onClick={() => setIsInviteModalOpen(true)}
              className="px-3.5 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold rounded-xl border border-purple-200 shadow-2xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              <span>Invite Verification Assistant</span>
            </button>

            {/* Approve Marks Final CTA */}
            <button
              type="button"
              onClick={() => setIsApprovalModalOpen(true)}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>Approve Marks ({verifiedCount}/{totalStudentsCount})</span>
            </button>
          </div>
        </div>

        {/* Course & Assessment Scheme Selection Ribbon */}
        <div className="pt-3 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-600">Course:</span>
              <select
                value={selectedCourseCode}
                onChange={(e) => setSelectedCourseCode(e.target.value)}
                className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
              >
                {AVAILABLE_COURSES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} — {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-600">Assessment:</span>
              <select
                value={selectedAssessmentId}
                onChange={(e) => setSelectedAssessmentId(e.target.value)}
                className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
              >
                {AVAILABLE_ASSESSMENTS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Assistant Mode Portal Direct Preview Link */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-400">Assistant Link Demo:</span>
            <button
              type="button"
              onClick={() => setActiveAssistantInviteForPortal(assistantInvites[0])}
              className="text-[11px] font-bold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-2 py-1 rounded-lg border border-purple-200 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              Launch Kavya Raman View (PIN: 739-104)
            </button>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------------- */}
      {/* COHORT ROSTER & FILTER BAR                                                */}
      {/* ------------------------------------------------------------------------- */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-800">Evaluated Student Booklets:</span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-slate-100 text-slate-700">
              {filteredStudents.length} / {totalStudentsCount} Students
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Reg No or Name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 w-44 sm:w-56 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200">
              {(['All', 'Needs Review', 'Discrepancy', 'Verified'] as const).map((filterOpt) => (
                <button
                  key={filterOpt}
                  type="button"
                  onClick={() => setStatusFilter(filterOpt)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors cursor-pointer ${
                    statusFilter === filterOpt
                      ? 'bg-white text-purple-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filterOpt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Student Quick Pill Carousel / Grid */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-0.5 no-scrollbar">
          {filteredStudents.map((stud, idx) => {
            const isSelected = stud.id === currentStudent.id;
            const isVer = stud.status === 'Verified' || stud.status === 'Approved';

            return (
              <button
                key={stud.id}
                type="button"
                onClick={() => {
                  setSelectedStudentId(stud.id);
                  setSelectedQuestion(null);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 border text-left transition-all cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-purple-600 text-white border-purple-700 shadow-xs ring-2 ring-purple-300'
                    : isVer
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                    : stud.hasMismatch
                    ? 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold">{stud.studentName}</span>
                    <span
                      className={`text-[10px] font-mono ${
                        isSelected ? 'text-purple-200' : 'text-slate-400'
                      }`}
                    >
                      {stud.regNo}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] opacity-90">
                    <span>{stud.calculatedSumTotal}M</span>
                    {stud.hasMismatch && <span className="text-amber-500 font-bold">• Mismatch</span>}
                    {stud.hasLowConfidence && <span className="text-amber-500 font-bold">• Low Conf</span>}
                    {isVer && <span className="text-emerald-600 font-bold">✓ Verified</span>}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------------------------------------- */}
      {/* MAIN INSTRUCTOR SPLIT-SCREEN WORKSPACE                                    */}
      {/* ------------------------------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* ========================================================================= */}
        {/* LEFT COLUMN: SCANNED ANSWER SHEET PAGE PREVIEW (lg:col-span-6)             */}
        {/* ========================================================================= */}
        <div className="lg:col-span-6 space-y-3 sticky top-6">
          <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-purple-600" />
                Scanned Answer Script Preview
              </span>
              <span className="text-[11px] text-slate-500 font-mono">
                Booklet Pages {currentStudent.startPage}–{currentStudent.endPage}
              </span>
            </div>

            <ScannedBookletPreview
              student={currentStudent}
              selectedQuestion={selectedQuestion}
              onSelectQuestion={setSelectedQuestion}
            />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: STUDENT DETAILS & MARKS VERIFICATION (lg:col-span-6)         */}
        {/* ========================================================================= */}
        <div className="lg:col-span-6 space-y-4">
          {/* Student Banner with Navigation & Progress */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Previous & Next Student Controls */}
              <div className="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200">
                <button
                  type="button"
                  onClick={handlePrevStudent}
                  disabled={currentStudentIndex === 0}
                  className="p-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-30 rounded-lg hover:bg-white transition-colors cursor-pointer"
                  title="Previous Student"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-3 text-xs font-bold text-slate-800">
                  Student {currentStudentIndex + 1} of {totalStudentsCount}
                </span>
                <button
                  type="button"
                  onClick={handleNextStudent}
                  disabled={currentStudentIndex === totalStudentsCount - 1}
                  className="p-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-30 rounded-lg hover:bg-white transition-colors cursor-pointer"
                  title="Next Student"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Progress Indicator */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-700">
                  Progress: <strong className="text-purple-700">{verifiedCount} of {totalStudentsCount} Verified</strong>
                </span>
              </div>
            </div>

            {/* Student Meta Details */}
            <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-extrabold text-slate-900">{currentStudent.studentName}</h3>
                  <span className="font-mono text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                    {currentStudent.regNo}
                  </span>
                  {currentStudent.verifiedByAssistant && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-800 border border-indigo-200">
                      Assistant Verified ({currentStudent.assistantName || 'Kavya Raman'})
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  CSE Department • Booklet Pages {currentStudent.startPage}–{currentStudent.endPage} ({currentStudent.totalPages} Pages) • Max Marks: {currentStudent.maxMarks}
                </p>
              </div>

              {/* Status Badge */}
              <div>
                {currentStudent.status === 'Verified' || currentStudent.status === 'Approved' ? (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified by {currentStudent.verifiedBy || 'Prof. Priya Selvam'}
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Pending Verification
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Prominent Mismatch Alert Banner if any */}
          {currentStudent.hasMismatch && (
            <div className="p-4 bg-amber-50 border border-amber-300 rounded-2xl text-amber-900 text-xs space-y-1.5 shadow-2xs animate-in fade-in">
              <div className="flex items-center gap-2 font-bold text-amber-950">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                Cover Table vs Question Sum Discrepancy Detected
              </div>
              <p className="text-amber-800 text-[11px] leading-relaxed">
                Extracted Cover Total is{' '}
                <strong className="font-mono bg-amber-100 px-1.5 py-0.5 rounded border border-amber-300">
                  {currentStudent.extractedCoverTotal}
                </strong>
                , but question marks sum to{' '}
                <strong className="font-mono bg-purple-100 text-purple-900 px-1.5 py-0.5 rounded border border-purple-200">
                  {currentStudent.calculatedSumTotal}
                </strong>
                . Please review the question-by-question marks on the answer script below to reconcile.
              </p>
            </div>
          )}

          {/* Section Marks & Total Marks Header */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">Section Marks Summary</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-medium">Total Marks:</span>
                <span className="font-mono text-base font-extrabold text-purple-700 bg-purple-50 px-3 py-0.5 rounded-xl border border-purple-200">
                  {currentStudent.calculatedSumTotal} / {currentStudent.maxMarks}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="text-[10px] text-slate-500 uppercase font-bold">Part A (10M)</div>
                <div className="font-bold font-mono text-sm text-slate-900">{currentStudent.sectionMarks.partA} / 10</div>
              </div>
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="text-[10px] text-slate-500 uppercase font-bold">Part B (16M)</div>
                <div className="font-bold font-mono text-sm text-slate-900">{currentStudent.sectionMarks.partB} / 16</div>
              </div>
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="text-[10px] text-slate-500 uppercase font-bold">Part C (24M)</div>
                <div className="font-bold font-mono text-sm text-slate-900">{currentStudent.sectionMarks.partC || 24} / 24</div>
              </div>
            </div>
          </div>

          {/* Question-Wise Extracted Marks Table */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Question-Wise Extractions & Human Verification
                </h4>
                <p className="text-[11px] text-slate-500">
                  Click any question to view its optical bounding box crop on the scanned paper
                </p>
              </div>

              {currentStudent.hasManualCorrections && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800 border border-purple-200">
                  Manual Adjustments Applied
                </span>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold text-[11px]">
                    <th className="py-2.5 px-3">Q#</th>
                    <th className="py-2.5 px-2">Part & CO</th>
                    <th className="py-2.5 px-2 text-center">Max</th>
                    <th className="py-2.5 px-2 text-center">Extracted</th>
                    <th className="py-2.5 px-2 text-center">Confidence</th>
                    <th className="py-2.5 px-3 text-center">Verified Mark</th>
                    <th className="py-2.5 px-2 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentStudent.questions.map((q) => {
                    const isLowConf = q.confidence < 70 || q.isLowConfidence;
                    const isSelected = selectedQuestion?.qNo === q.qNo;
                    const isManuallyEdited = q.isManuallyEdited || q.verifiedMark !== q.extractedMark;

                    return (
                      <tr
                        key={q.qNo}
                        onClick={() => setSelectedQuestion(q)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-purple-50/90 border-l-2 border-purple-600'
                            : isLowConf
                            ? 'bg-amber-50/60 hover:bg-amber-50'
                            : 'hover:bg-slate-50/80'
                        }`}
                      >
                        <td className="py-2.5 px-3 font-bold font-mono text-slate-900">
                          {q.qNo}
                        </td>
                        <td className="py-2.5 px-2">
                          <span className="font-bold text-slate-700">{q.part}</span>
                          <span className="text-[10px] text-purple-700 font-mono ml-1 font-bold">
                            {q.coCode}
                          </span>
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono text-slate-500">
                          {q.maxMarks}
                        </td>

                        {/* Extracted Mark Display */}
                        <td className="py-2.5 px-2 text-center font-mono">
                          {isManuallyEdited ? (
                            <span className="line-through text-slate-400 text-[11px] font-medium" title="Original Extracted Mark">
                              {q.originalExtractedMark ?? q.extractedMark}
                            </span>
                          ) : (
                            <span className="font-bold text-slate-800">{q.extractedMark}</span>
                          )}
                        </td>

                        {/* Confidence Pill */}
                        <td className="py-2.5 px-2 text-center">
                          <span
                            className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                              isLowConf
                                ? 'bg-amber-100 text-amber-900 border border-amber-300 animate-pulse'
                                : q.confidence >= 90
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-purple-100 text-purple-800'
                            }`}
                          >
                            {q.confidence}%
                          </span>
                        </td>

                        {/* Verified Mark with Visual Difference Indicator */}
                        <td className="py-2.5 px-3 text-center" onClick={(e) => e.stopPropagation()}>
                          <div className="flex flex-col items-center justify-center gap-1">
                            <div className="flex items-center gap-1.5">
                              <input
                                type="number"
                                step="0.5"
                                min="0"
                                max={q.maxMarks}
                                value={q.verifiedMark}
                                onChange={(e) =>
                                  handleVerifiedMarkChange(q.qNo, parseFloat(e.target.value) || 0)
                                }
                                className={`w-14 px-2 py-1 text-center font-mono text-xs font-bold rounded-lg border focus:outline-hidden focus:ring-2 focus:ring-purple-500 ${
                                  isManuallyEdited
                                    ? 'bg-purple-50 border-purple-400 text-purple-900'
                                    : 'bg-white border-slate-300 text-slate-900'
                                }`}
                              />

                              {isManuallyEdited && (
                                <button
                                  type="button"
                                  onClick={() => handleRevertMark(q.qNo)}
                                  title="Revert to OCR extracted value"
                                  className="p-1 text-slate-400 hover:text-slate-600 rounded-md cursor-pointer hover:bg-slate-100"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                </button>
                              )}
                            </div>

                            {/* Explicit Visual Indicator for Manual Correction */}
                            {isManuallyEdited && (
                              <div className="flex items-center gap-1 text-[10px] font-mono">
                                <span className="line-through text-slate-400">
                                  Extracted: {q.originalExtractedMark ?? q.extractedMark}
                                </span>
                                <span className="text-purple-400 font-bold">→</span>
                                <span className="font-bold text-purple-800 bg-purple-100 px-1 rounded">
                                  Verified: {q.verifiedMark}
                                </span>
                              </div>
                            )}
                          </div>
                        </td>

                        {/* Status Chip */}
                        <td className="py-2.5 px-2 text-center">
                          {isManuallyEdited ? (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">
                              Corrected
                            </span>
                          ) : isLowConf ? (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                              Review
                            </span>
                          ) : (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                              Match
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Bottom Actions for Current Student */}
            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handlePrevStudent}
                  disabled={currentStudentIndex === 0}
                  className="flex-1 sm:flex-none px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl disabled:opacity-40 transition-colors cursor-pointer"
                >
                  Previous Student
                </button>
                <button
                  type="button"
                  onClick={handleNextStudent}
                  disabled={currentStudentIndex === totalStudentsCount - 1}
                  className="flex-1 sm:flex-none px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl disabled:opacity-40 transition-colors cursor-pointer"
                >
                  Next Student
                </button>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={handleConfirmCurrentStudent}
                  className="w-full sm:w-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm Student Marks</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------------- */}
      {/* MODALS: INVITE ASSISTANT & APPROVAL CONFIRMATION                           */}
      {/* ------------------------------------------------------------------------- */}
      <InviteAssistantModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        invites={assistantInvites}
        onAddInvite={handleAddInvite}
        onRevokeInvite={handleRevokeInvite}
        onOpenAssistantView={(invite) => setActiveAssistantInviteForPortal(invite)}
      />

      <ApprovalConfirmationModal
        isOpen={isApprovalModalOpen}
        onClose={() => setIsApprovalModalOpen(false)}
        students={students}
        courseCode={currentCourse.code}
        courseName={currentCourse.name}
        assessmentName={currentAssessment.name}
        onConfirmApproveAll={handleConfirmApproveAll}
      />
    </div>
  );
};
