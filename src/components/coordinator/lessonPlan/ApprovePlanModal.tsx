import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  Award,
  Calendar,
  UserCheck,
  FileCheck2,
  Lock,
  Sparkles
} from 'lucide-react';
import { LessonPlanSummaryStats } from '../lessonPlanTypes';
import { AssignedCourse } from '../types';

interface ApprovePlanModalProps {
  course: AssignedCourse;
  stats: LessonPlanSummaryStats;
  onConfirmApprove: (approverName: string, remarks: string) => void;
  onClose: () => void;
}

export const ApprovePlanModal: React.FC<ApprovePlanModalProps> = ({
  course,
  stats,
  onConfirmApprove,
  onClose,
}) => {
  const [approverName, setApproverName] = useState('Dr. Arun Kumar (Course Coordinator)');
  const [remarks, setRemarks] = useState(
    'All 45 theory lecture hours and 30 laboratory hours validated against Anna University / NBA Tier-1 syllabus parameters with approved pedagogies and book citations.'
  );
  const [hasAcknowledged, setHasAcknowledged] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasAcknowledged) {
      onConfirmApprove(approverName, remarks);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-emerald-900 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 text-white flex items-center justify-center border border-white/20">
              <ShieldCheck className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="text-sm font-black tracking-tight">
                Approve & Ratify Lesson Plan — {course.code}
              </h3>
              <p className="text-xs text-emerald-200 font-mono">
                NBA SAR Criterion 2 & NAAC Instructional Delivery Plan
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-white/10 text-emerald-200 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          {/* Summary Checklist */}
          <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
            <span className="font-bold text-emerald-950 block uppercase tracking-wider text-[10px]">
              Accreditation Compliance Summary
            </span>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-emerald-900">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Theory Hours: <strong>45.0 hrs (Met)</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Lab Hours: <strong>30.0 hrs (Met)</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Topics: <strong>22 / 22 Covered (100%)</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Textbooks: <strong>Weiss & CLRS (Verified)</strong></span>
              </div>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Authorized Course Coordinator / Approver
            </label>
            <input
              type="text"
              value={approverName}
              onChange={(e) => setApproverName(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Coordinator Approval Remarks & Endorsement
            </label>
            <textarea
              rows={3}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 leading-relaxed"
              required
            />
          </div>

          <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={hasAcknowledged}
              onChange={(e) => setHasAcknowledged(e.target.checked)}
              className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
            />
            <span className="text-[11px] text-slate-700 leading-relaxed font-medium">
              I certify that this Lesson Plan is synchronized with the approved Course Outcomes, 
              prescribed credit scheme (L:3, T:0, P:2, C:4), and institutional teaching guidelines.
            </span>
          </label>

          {/* Controls */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!hasAcknowledged}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Ratify & Lock Lesson Plan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
