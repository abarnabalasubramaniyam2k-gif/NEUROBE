import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  Lock,
  ArrowRight,
  Database,
  Layers,
  Sparkles
} from 'lucide-react';
import { StudentAnswerSheetGroup } from './marksExtractionTypes';

interface ApprovalConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  students: StudentAnswerSheetGroup[];
  courseCode: string;
  courseName: string;
  assessmentName: string;
  onConfirmApproveAll: () => void;
}

export const ApprovalConfirmationModal: React.FC<ApprovalConfirmationModalProps> = ({
  isOpen,
  onClose,
  students,
  courseCode,
  courseName,
  assessmentName,
  onConfirmApproveAll,
}) => {
  const [facultySignature, setFacultySignature] = useState<string>('Prof. Priya Selvam');
  const [confirmedGovernance, setConfirmedGovernance] = useState<boolean>(true);
  const [isCommitting, setIsCommitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const totalStudents = students.length;
  const verifiedCount = students.filter((s) => s.status === 'Verified' || s.status === 'Approved').length;
  const manualEditsCount = students.filter((s) => s.hasManualCorrections || s.questions.some((q) => q.isManuallyEdited)).length;
  const mismatchRemainingCount = students.filter((s) => s.hasMismatch).length;
  const unverifiedCount = totalStudents - verifiedCount;

  const handleCommit = () => {
    setIsCommitting(true);
    setTimeout(() => {
      setIsCommitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        onConfirmApproveAll();
        onClose();
      }, 1400);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-purple-200" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">Final Marks Approval & OBE Ledger Lock</h2>
              <p className="text-xs text-purple-200">
                {courseCode} — {courseName} • {assessmentName}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {isSuccess ? (
            <div className="py-8 text-center space-y-3 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">Marks Approved & Committed Successfully!</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Verified marks have been committed into the Direct CO Attainment Matrix and Student OBE Portfolios. Audit hash recorded.
              </p>
            </div>
          ) : (
            <>
              {/* Batch Statistics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Total Cohort</span>
                  <div className="text-lg font-bold font-mono text-slate-900">{totalStudents}</div>
                </div>
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <span className="text-[10px] text-emerald-700 uppercase font-bold">Verified</span>
                  <div className="text-lg font-bold font-mono text-emerald-800">{verifiedCount}</div>
                </div>
                <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl">
                  <span className="text-[10px] text-purple-700 uppercase font-bold">Manual Edits</span>
                  <div className="text-lg font-bold font-mono text-purple-800">{manualEditsCount}</div>
                </div>
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl">
                  <span className="text-[10px] text-amber-700 uppercase font-bold">Unverified</span>
                  <div className="text-lg font-bold font-mono text-amber-800">{unverifiedCount}</div>
                </div>
              </div>

              {/* Notice if unverified students remain */}
              {unverifiedCount > 0 && (
                <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold">Pending Student Scripts Notice:</strong>
                    <p className="mt-0.5 text-amber-800 text-[11px]">
                      Currently <strong>{verifiedCount} of {totalStudents}</strong> students are verified. Approving now will verify and lock all {totalStudents} students using the verified / OCR extracted marks.
                    </p>
                  </div>
                </div>
              )}

              {/* Compliance & Audit Declaration */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 text-xs">
                <div className="flex items-center gap-2 text-slate-800 font-bold">
                  <ShieldCheck className="w-4 h-4 text-purple-600" />
                  Institutional NBA & OBE Compliance Statement
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  I hereby certify that all optical character recognition (OCR) marks have been audited and verified against the student answer booklets. These marks will feed directly into Course Outcome (CO1 & CO2) attainment tables.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Approving Faculty Name
                    </label>
                    <input
                      type="text"
                      value={facultySignature}
                      onChange={(e) => setFacultySignature(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Approval Timestamp
                    </label>
                    <div className="px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-mono text-slate-700">
                      {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}, {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>

                <label className="flex items-center gap-2 pt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={confirmedGovernance}
                    onChange={(e) => setConfirmedGovernance(e.target.checked)}
                    className="w-4 h-4 text-purple-600 rounded-md focus:ring-purple-500"
                  />
                  <span className="text-slate-700 font-medium text-[11px]">
                    I confirm final approval of this marks ledger for official NBA records.
                  </span>
                </label>
              </div>

              {/* Actions */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!confirmedGovernance || isCommitting}
                  onClick={handleCommit}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-2 cursor-pointer transition-colors"
                >
                  {isCommitting ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin" />
                      Committing Ledger...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Approve & Lock Marks Ledger
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
