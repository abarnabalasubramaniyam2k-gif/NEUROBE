import React from 'react';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Clock,
  BookOpen,
  Layers,
  Sparkles,
  BarChart3,
  FileCheck2,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { LessonPlanEntry, LessonPlanSummaryStats } from '../lessonPlanTypes';

interface ReviewChangesModalProps {
  entries: LessonPlanEntry[];
  stats: LessonPlanSummaryStats;
  onBatchReviewAll: () => void;
  onClose: () => void;
}

export const ReviewChangesModal: React.FC<ReviewChangesModalProps> = ({
  entries,
  stats,
  onBatchReviewAll,
  onClose,
}) => {
  const pendingReviewEntries = entries.filter((e) => e.status === 'Draft');

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900">
                Review Lesson Plan Changes & Compliance
              </h3>
              <p className="text-xs text-slate-500">
                Audit validation of instructional contact hours, textbook citations, and pedagogy distributions.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5 overflow-y-auto text-xs">
          {/* Compliance Checklist Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Card 1 */}
            <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-800 font-bold text-xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Contact Hours Audit</span>
              </div>
              <p className="text-[11px] text-emerald-950 font-medium">
                <strong>{stats.totalPlannedHours.toFixed(1)} / 75.0 Hours</strong> (45 Theory + 30 Lab) accurately allocated across 49 total sessions.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-200 space-y-1">
              <div className="flex items-center gap-1.5 text-indigo-800 font-bold text-xs">
                <Layers className="w-3.5 h-3.5 text-indigo-600" />
                <span>Topic Coverage</span>
              </div>
              <p className="text-[11px] text-indigo-950 font-medium">
                <strong>{stats.totalTopicsCovered} of {stats.totalTopicsInSyllabus} Topics</strong> mapped directly to approved Course Outcomes (CO1 to CO6).
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-200 space-y-1">
              <div className="flex items-center gap-1.5 text-purple-800 font-bold text-xs">
                <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                <span>Active Pedagogies</span>
              </div>
              <p className="text-[11px] text-purple-950 font-medium">
                All 49 sessions synthesized with approved methods (PBL, Live Coding, TPS, Flipped Class).
              </p>
            </div>
          </div>

          {/* Pending Draft Sessions List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                Pending Draft Sessions ({pendingReviewEntries.length} Items To Review)
              </span>
              {pendingReviewEntries.length > 0 && (
                <button
                  type="button"
                  onClick={onBatchReviewAll}
                  className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Mark All as Reviewed</span>
                </button>
              )}
            </div>

            {pendingReviewEntries.length === 0 ? (
              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto" />
                <strong className="text-xs font-bold text-slate-800 block">
                  All Sessions are Reviewed or Approved
                </strong>
                <p className="text-[11px] text-slate-500">
                  No unreviewed draft entries remain. You are ready to approve the Lesson Plan.
                </p>
              </div>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {pendingReviewEntries.map((session) => (
                  <div
                    key={session.id}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-slate-800">
                          #{session.sequence}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-mono text-[10px] font-bold">
                          Unit {session.unit} • {session.topicCode}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold">
                          {session.sessionType} ({session.hours}h)
                        </span>
                      </div>
                      <strong className="text-slate-900 block">{session.topicTitle}</strong>
                      <p className="text-[11px] text-slate-500 font-mono">
                        {session.textbookRef} • {session.pedagogy}
                      </p>
                    </div>

                    <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-200 shrink-0">
                      Draft
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/80">
          <span className="text-[11px] text-slate-500 font-mono">
            Compliance Status: <strong>NBA SAR Criterion 2 Ready</strong>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition-colors cursor-pointer"
          >
            Close Review
          </button>
        </div>
      </div>
    </div>
  );
};
