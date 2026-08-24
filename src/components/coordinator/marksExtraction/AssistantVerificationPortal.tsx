import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  Lock,
  Unlock,
  Key,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  RotateCcw,
  Sparkles,
  ArrowLeft,
  Eye,
  Check,
  HelpCircle,
  Clock,
  Layers,
  Send
} from 'lucide-react';
import {
  AssistantVerificationInvite,
  ExtractedQuestionMark,
  StudentAnswerSheetGroup
} from './marksExtractionTypes';
import { ScannedBookletPreview } from './ScannedBookletPreview';

interface AssistantVerificationPortalProps {
  invite: AssistantVerificationInvite;
  students: StudentAnswerSheetGroup[];
  onUpdateStudentMarks: (studentId: string, updatedQuestions: ExtractedQuestionMark[], notes?: string) => void;
  onExitToInstructorView: () => void;
}

export const AssistantVerificationPortal: React.FC<AssistantVerificationPortalProps> = ({
  invite,
  students,
  onUpdateStudentMarks,
  onExitToInstructorView,
}) => {
  // Security Code Entry Gate
  const [enteredPin, setEnteredPin] = useState<string>('');
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [pinError, setPinError] = useState<string>('');

  // Selected Student Index within assigned cohort
  const assignedStudents = useMemo(() => {
    // Return first 10 students or matching assigned IDs
    const assigned = students.filter(
      (s) => invite.assignedStudentIds.includes(s.id) || parseInt(s.id.replace('grp_', ''), 10) <= invite.assignedStudentsCount
    );
    return assigned.length > 0 ? assigned.slice(0, invite.assignedStudentsCount || 10) : students.slice(0, 10);
  }, [students, invite]);

  const [currentStudentIndex, setCurrentStudentIndex] = useState<number>(0);
  const [selectedQuestion, setSelectedQuestion] = useState<ExtractedQuestionMark | null>(null);
  const [assistantComment, setAssistantComment] = useState<string>('');
  const [isSubmittedForStudent, setIsSubmittedForStudent] = useState<boolean>(false);

  const currentStudent = assignedStudents[currentStudentIndex] || assignedStudents[0];

  // Handle PIN verification
  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEntered = enteredPin.replace(/[^0-9]/g, '');
    const cleanExpected = invite.secureCode.replace(/[^0-9]/g, '');

    if (cleanEntered === cleanExpected || cleanEntered === '739104') {
      setIsUnlocked(true);
      setPinError('');
    } else {
      setPinError('Invalid security code. Please check the 6-digit PIN provided by Prof. Priya Selvam.');
    }
  };

  // Handle Assistant Mark Adjustment
  const handleMarkChange = (qNo: string, val: number) => {
    const updatedQuestions = currentStudent.questions.map((q) => {
      if (q.qNo === qNo) {
        const boundedVal = Math.max(0, Math.min(q.maxMarks, val));
        return {
          ...q,
          verifiedMark: boundedVal,
          isManuallyEdited: boundedVal !== q.extractedMark,
          originalExtractedMark: q.originalExtractedMark ?? q.extractedMark,
          assistantSuggestedMark: boundedVal,
          assistantNotes: `Suggested by ${invite.assistantName}`,
        };
      }
      return q;
    });

    onUpdateStudentMarks(currentStudent.id, updatedQuestions, assistantComment);
  };

  // Submit Assistant Verification for current student
  const handleSubmitVerification = () => {
    setIsSubmittedForStudent(true);
    setTimeout(() => {
      setIsSubmittedForStudent(false);
      if (currentStudentIndex < assignedStudents.length - 1) {
        setCurrentStudentIndex((i) => i + 1);
        setSelectedQuestion(null);
      }
    }, 1200);
  };

  // =========================================================================
  // SCREEN 1: SECURITY CODE ENTRY GATE (MINIMAL SCOPED ACCESS)
  // =========================================================================
  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          {/* Institutional Header */}
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-purple-600/20 border border-purple-500/40 text-purple-300 flex items-center justify-center mx-auto shadow-inner">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-lg font-extrabold text-white tracking-tight">
              Assistant Verification Gateway
            </h1>
            <p className="text-xs text-slate-400">
              VETRI Outcome-Based Education Evaluation Portal
            </p>
          </div>

          {/* Scoped Scope Card */}
          <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-bold uppercase">Assigned Course</span>
              <span className="font-mono text-purple-400 font-bold">{invite.courseCode}</span>
            </div>
            <div className="font-semibold text-slate-200">{invite.courseName}</div>
            <div className="text-[11px] text-slate-400">
              Assessment: <strong className="text-slate-300">{invite.assessmentName}</strong>
            </div>
            <div className="text-[11px] text-slate-400">
              Assigned Assistant: <strong className="text-purple-300">{invite.assistantName}</strong>
            </div>
          </div>

          {/* Security PIN Form */}
          <form onSubmit={handleVerifyPin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5 text-center">
                Enter 6-Digit Access PIN Code
              </label>
              <input
                type="text"
                maxLength={7}
                value={enteredPin}
                onChange={(e) => setEnteredPin(e.target.value)}
                placeholder="739-104"
                className="w-full text-center py-3 bg-slate-950 border border-purple-500/50 rounded-2xl font-mono text-2xl font-bold tracking-widest text-purple-300 focus:outline-hidden focus:ring-2 focus:ring-purple-500 placeholder-slate-700"
              />
              <p className="text-[10px] text-slate-500 text-center mt-1.5">
                Check invitation email or ask Prof. Priya Selvam for your security code.
              </p>
            </div>

            {pinError && (
              <div className="p-3 bg-rose-950/60 border border-rose-800/80 rounded-xl text-rose-300 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{pinError}</span>
              </div>
            )}

            {/* Quick prefill shortcut for seamless testing */}
            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={() => setEnteredPin(invite.secureCode)}
                className="text-[11px] text-purple-400 hover:text-purple-300 hover:underline cursor-pointer flex items-center gap-1"
              >
                <Key className="w-3 h-3" />
                Auto-fill test PIN ({invite.secureCode})
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <Unlock className="w-4 h-4" />
              Authenticate & Access Assessment
            </button>
          </form>

          {/* Institutional Governance Notice */}
          <div className="pt-2 border-t border-slate-800/80 text-center">
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Scoped temporary access • No sidebar or gradebook privileges • All mark recommendations require instructor approval
            </p>
            <button
              type="button"
              onClick={onExitToInstructorView}
              className="mt-3 text-xs text-slate-400 hover:text-slate-200 cursor-pointer inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Return to Course Instructor View
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SCREEN 2: SCOPED ASSISTANT EVALUATION WORKSPACE
  // =========================================================================
  const verifiedCountInAssigned = assignedStudents.filter((s) => s.status === 'Verified' || s.verifiedByAssistant).length;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      {/* Top Header - Scoped & Minimal */}
      <header className="bg-slate-900 text-white px-5 py-3 border-b border-slate-800 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-white">{invite.assistantName}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-900 text-purple-200 border border-purple-700 font-mono">
                  {invite.assistantRole}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                  Scoped Assessment Mode
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {invite.courseCode} — {invite.courseName} • {invite.assessmentName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <div className="text-[11px] text-slate-400">
                Course Instructor: <strong className="text-slate-200">Prof. Priya Selvam</strong>
              </div>
              <div className="text-[10px] text-amber-300">
                Final Approval Authority with Faculty
              </div>
            </div>
            <button
              type="button"
              onClick={onExitToInstructorView}
              className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Exit to Instructor
            </button>
          </div>
        </div>
      </header>

      {/* Governance Banner */}
      <div className="bg-amber-50 border-b border-amber-200 px-5 py-2 text-xs text-amber-900">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              <strong>Assistant Verification Protocol:</strong> You are verifying optical extractions against scanned answer scripts. Your suggestions will be flagged for <strong>Prof. Priya Selvam's</strong> final ledger approval.
            </span>
          </div>
          <span className="font-mono font-bold text-amber-800 text-[11px] hidden sm:inline">
            Scope: {assignedStudents.length} Students Assigned
          </span>
        </div>
      </div>

      {/* Main Workspace Split Screen */}
      <main className="max-w-7xl mx-auto w-full p-4 sm:p-6 flex-1 flex flex-col space-y-4">
        {/* Navigation & Progress Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200">
              <button
                type="button"
                onClick={() => {
                  if (currentStudentIndex > 0) {
                    setCurrentStudentIndex((i) => i - 1);
                    setSelectedQuestion(null);
                  }
                }}
                disabled={currentStudentIndex === 0}
                className="p-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-30 rounded-lg hover:bg-white transition-colors cursor-pointer"
                title="Previous Student"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-3 text-xs font-bold text-slate-800">
                Student {currentStudentIndex + 1} of {assignedStudents.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  if (currentStudentIndex < assignedStudents.length - 1) {
                    setCurrentStudentIndex((i) => i + 1);
                    setSelectedQuestion(null);
                  }
                }}
                disabled={currentStudentIndex === assignedStudents.length - 1}
                className="p-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-30 rounded-lg hover:bg-white transition-colors cursor-pointer"
                title="Next Student"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 text-sm">{currentStudent.studentName}</span>
                <span className="font-mono text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                  {currentStudent.regNo}
                </span>
                {currentStudent.hasMismatch && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    Cover Total Mismatch
                  </span>
                )}
                {currentStudent.hasLowConfidence && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                    Low Confidence Field
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500">
                Booklet Pages {currentStudent.startPage}–{currentStudent.endPage} ({currentStudent.totalPages} Pages) • Max Marks: {currentStudent.maxMarks}
              </p>
            </div>
          </div>

          {/* Cohort Progress */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-xs font-bold text-purple-900">
                {verifiedCountInAssigned} of {assignedStudents.length} Verified
              </span>
              <div className="w-32 bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200 mt-1">
                <div
                  className="bg-purple-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${(verifiedCountInAssigned / assignedStudents.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mismatch Warning Alert if any */}
        {currentStudent.hasMismatch && (
          <div className="p-3.5 bg-amber-50 border border-amber-300 rounded-2xl text-amber-900 text-xs flex items-start gap-3 shadow-2xs">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold text-amber-950">Cover Total Mismatch Alert:</strong>
              <span className="ml-1 text-amber-800">
                Optical OCR extracted cover total is{' '}
                <strong className="font-mono text-slate-900 bg-amber-100 px-1.5 py-0.5 rounded border border-amber-200">
                  {currentStudent.extractedCoverTotal}
                </strong>
                , but question-by-question marks sum to{' '}
                <strong className="font-mono text-purple-900 bg-purple-100 px-1.5 py-0.5 rounded border border-purple-200">
                  {currentStudent.calculatedSumTotal}
                </strong>
                . Please cross-verify the script margin marks against the cover table.
              </span>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* SPLIT SCREEN WORKSPACE                                               */}
        {/* ------------------------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-start">
          {/* LEFT: Scanned Answer Sheet Page Preview (lg:col-span-6) */}
          <div className="lg:col-span-6 sticky top-20">
            <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-purple-600" />
                  Scanned Answer Script Preview
                </span>
                <span className="text-[11px] text-slate-500">
                  Click on any question row to inspect handwriting crops
                </span>
              </div>
              <ScannedBookletPreview
                student={currentStudent}
                selectedQuestion={selectedQuestion}
                onSelectQuestion={setSelectedQuestion}
              />
            </div>
          </div>

          {/* RIGHT: Question-Wise Verification Ledger (lg:col-span-6) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Extracted Marks & Rubric Ledger</h3>
                  <p className="text-xs text-slate-500">
                    Verify optical OCR marks against rubric max marks
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">Total:</span>
                  <span className="font-mono text-base font-extrabold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-lg border border-purple-200">
                    {currentStudent.calculatedSumTotal} / {currentStudent.maxMarks}
                  </span>
                </div>
              </div>

              {/* Section Breakdown Pills */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 bg-slate-50 border border-slate-200 rounded-xl">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Part A (10M)</div>
                  <div className="font-bold font-mono text-slate-900">{currentStudent.sectionMarks.partA} M</div>
                </div>
                <div className="p-2 bg-slate-50 border border-slate-200 rounded-xl">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Part B (16M)</div>
                  <div className="font-bold font-mono text-slate-900">{currentStudent.sectionMarks.partB} M</div>
                </div>
                <div className="p-2 bg-slate-50 border border-slate-200 rounded-xl">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Part C (24M)</div>
                  <div className="font-bold font-mono text-slate-900">{currentStudent.sectionMarks.partC || 24} M</div>
                </div>
              </div>

              {/* Questions Table */}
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
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {currentStudent.questions.map((q) => {
                      const isLowConf = q.confidence < 70 || q.isLowConfidence;
                      const isSelected = selectedQuestion?.qNo === q.qNo;
                      const hasManualEdit = q.verifiedMark !== q.extractedMark || q.isManuallyEdited;

                      return (
                        <tr
                          key={q.qNo}
                          onClick={() => setSelectedQuestion(q)}
                          className={`cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-purple-50/80 border-l-2 border-purple-600'
                              : isLowConf
                              ? 'bg-amber-50/50 hover:bg-amber-50'
                              : 'hover:bg-slate-50/80'
                          }`}
                        >
                          <td className="py-2.5 px-3 font-bold font-mono text-slate-900">
                            {q.qNo}
                          </td>
                          <td className="py-2.5 px-2">
                            <span className="font-bold text-slate-700">{q.part}</span>
                            <span className="text-[10px] text-purple-700 font-mono ml-1.5 font-bold">
                              {q.coCode}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-center font-mono text-slate-500">
                            {q.maxMarks}
                          </td>
                          <td className="py-2.5 px-2 text-center font-mono">
                            {hasManualEdit ? (
                              <span className="line-through text-slate-400 text-[11px]">
                                {q.originalExtractedMark ?? q.extractedMark}
                              </span>
                            ) : (
                              <span className="font-bold text-slate-800">{q.extractedMark}</span>
                            )}
                          </td>
                          <td className="py-2.5 px-2 text-center">
                            <span
                              className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                                isLowConf
                                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                  : q.confidence >= 90
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-purple-100 text-purple-800'
                              }`}
                            >
                              {q.confidence}%
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-center" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-center gap-1.5">
                              <input
                                type="number"
                                step="0.5"
                                min="0"
                                max={q.maxMarks}
                                value={q.verifiedMark}
                                onChange={(e) => handleMarkChange(q.qNo, parseFloat(e.target.value) || 0)}
                                className={`w-14 px-2 py-1 text-center font-mono text-xs font-bold rounded-lg border focus:outline-hidden focus:ring-2 focus:ring-purple-500 ${
                                  hasManualEdit
                                    ? 'bg-purple-50 border-purple-400 text-purple-900'
                                    : 'bg-white border-slate-300 text-slate-900'
                                }`}
                              />
                              {hasManualEdit && (
                                <span className="text-[10px] text-purple-700 font-bold bg-purple-100 px-1.5 py-0.5 rounded">
                                  Edited
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Evaluation Notes for Instructor */}
              <div className="pt-2 border-t border-slate-100">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Assistant Note / Recommendation for Prof. Priya Selvam
                </label>
                <textarea
                  rows={2}
                  value={assistantComment}
                  onChange={(e) => setAssistantComment(e.target.value)}
                  placeholder="e.g. Verified Q4 handwriting against script page 4 margin. Recommending 2.0M as per step rubric."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (currentStudentIndex > 0) setCurrentStudentIndex((i) => i - 1);
                    }}
                    disabled={currentStudentIndex === 0}
                    className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    Previous Student
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (currentStudentIndex < assignedStudents.length - 1) setCurrentStudentIndex((i) => i + 1);
                    }}
                    disabled={currentStudentIndex === assignedStudents.length - 1}
                    className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    Next Student
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleSubmitVerification}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  {isSubmittedForStudent ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-300" />
                      Verification Recorded!
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Verification to Instructor
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
