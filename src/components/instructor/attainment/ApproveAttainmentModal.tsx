import React, { useState } from 'react';
import {
  X,
  Lock,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Award,
  FileCheck,
  UserCheck,
  Calendar,
  Sparkles
} from 'lucide-react';
import { CalculationAuditReport, AttainmentFormulaVersion, ProgramOutcomeVersion } from './attainmentTypes';

interface ApproveAttainmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  formulaVersion: AttainmentFormulaVersion;
  poVersion: ProgramOutcomeVersion;
  auditReport: CalculationAuditReport;
  onConfirmApprove: (facultyRemarks: string) => void;
}

export const ApproveAttainmentModal: React.FC<ApproveAttainmentModalProps> = ({
  isOpen,
  onClose,
  formulaVersion,
  poVersion,
  auditReport,
  onConfirmApprove,
}) => {
  const [remarks, setRemarks] = useState<string>(
    'All CIA, MCQ quiz, and lab evaluation evidence verified. Marks reconciled against physical booklets and rubric criteria. CO5 remedial action pack assigned.'
  );
  const [agreed, setAgreed] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onConfirmApprove(remarks);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Official CO-PO Attainment Approval & Lock
              </h3>
              <p className="text-xs text-slate-500">
                Institutional Course File Sign-off • Prof. Priya Selvam
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Audit Meta Card */}
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5 text-xs text-slate-700">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800">Course:</span>
            <span className="font-bold text-purple-900">CS301 Data Structures (Even 2026)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800">Formula Version:</span>
            <span className="font-mono text-purple-700 font-bold">{formulaVersion.versionCode.split(' - ')[0]}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800">PO Version:</span>
            <span className="font-mono text-slate-800">{poVersion.code}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800">Direct Attainment Overall:</span>
            <span className="font-mono font-black text-emerald-700 text-sm">75.34% (Level 2.51/3.0)</span>
          </div>
          <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
            <span>Audit Fingerprint:</span>
            <span className="font-mono text-slate-700 font-bold">{auditReport.auditHash.substring(0, 16)}...</span>
          </div>
        </div>

        {/* Warning Banner */}
        <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl text-xs text-purple-950 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed text-[11px]">
            Approving this attainment report locks the calculations into the institutional OBE ledger for <strong>NBA Self-Assessment Report (SAR) Criterion 3</strong>. Any subsequent edits to marks will mark this report as <em>Superseded</em>.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-800 mb-1">
              Course Instructor Remarks & Attainment Justification:
            </label>
            <textarea
              rows={3}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 rounded text-purple-600 focus:ring-purple-500"
            />
            <span className="text-[11px] text-slate-700 font-medium leading-normal">
              I, <strong>Prof. Priya Selvam</strong>, certify that all assessment evidence and continuous evaluation marks have been audited according to NBA R2024 standards.
            </span>
          </label>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!agreed || isSubmitting}
              className="px-5 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Signing & Locking Ledger...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Approve & Lock Attainment</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
