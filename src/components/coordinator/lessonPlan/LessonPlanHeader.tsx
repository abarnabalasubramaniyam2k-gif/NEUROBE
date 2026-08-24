import React from 'react';
import {
  Sparkles,
  Save,
  CheckCircle2,
  Clock,
  BookOpen,
  Layers,
  FileCheck,
  RotateCcw,
  AlertTriangle,
  Calendar,
  BarChart3,
  Cpu,
  ShieldCheck,
  HelpCircle,
  FileText
} from 'lucide-react';
import { LessonPlanStatus, LessonPlanSummaryStats } from '../lessonPlanTypes';
import { AssignedCourse } from '../types';

interface LessonPlanHeaderProps {
  course: AssignedCourse;
  planStatus: LessonPlanStatus;
  stats: LessonPlanSummaryStats;
  onGenerateAiPlan: () => void;
  onRegenerateDraft: () => void;
  onSaveDraft: () => void;
  onReviewChanges: () => void;
  onApprovePlan: () => void;
  isSaving?: boolean;
  viewMode: 'table' | 'timeline';
  onToggleViewMode: (mode: 'table' | 'timeline') => void;
}

export const LessonPlanHeader: React.FC<LessonPlanHeaderProps> = ({
  course,
  planStatus,
  stats,
  onGenerateAiPlan,
  onRegenerateDraft,
  onSaveDraft,
  onReviewChanges,
  onApprovePlan,
  isSaving = false,
  viewMode,
  onToggleViewMode,
}) => {
  const isApproved = planStatus === 'Approved';

  return (
    <div className="space-y-4">
      {/* Main Action Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold border flex items-center gap-1.5 ${
                planStatus === 'Approved'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 shadow-2xs'
                  : planStatus === 'Reviewed'
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : planStatus === 'Archived'
                  ? 'bg-slate-100 text-slate-700 border-slate-300'
                  : 'bg-blue-50 text-blue-800 border-blue-200'
              }`}
            >
              {planStatus === 'Approved' ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              ) : planStatus === 'Reviewed' ? (
                <Clock className="w-3.5 h-3.5 text-amber-600" />
              ) : (
                <FileCheck className="w-3.5 h-3.5 text-blue-600" />
              )}
              Lesson Plan Status: <strong>{planStatus}</strong>
            </span>

            <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
              <span>Aligned with:</span>
              <strong className="text-slate-800">Approved Syllabus & Pedagogies</strong>
            </span>
          </div>

          <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>Class-by-Class Lesson Plan — {course.code}</span>
          </h2>
          <p className="text-xs text-slate-500 max-w-3xl">
            Instructional delivery matrix synthesizing approved topic hierarchies, textbooks, reference citations, 
            prescribed contact hours, and NEURO AI pedagogical methods into lecture and lab sessions.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* View Toggle */}
          <div className="bg-slate-100 p-1 rounded-xl border border-slate-200 flex items-center gap-1 mr-1">
            <button
              type="button"
              onClick={() => onToggleViewMode('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Table Matrix
            </button>
            <button
              type="button"
              onClick={() => onToggleViewMode('timeline')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'timeline'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Timeline View
            </button>
          </div>

          {/* Generate / Regenerate */}
          <button
            type="button"
            onClick={onGenerateAiPlan}
            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
            title="Generate structured lesson plan from approved syllabus topics and pedagogies"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
            <span>Generate Lesson Plan with NEURO AI</span>
          </button>

          {/* Regenerate as New Draft */}
          <button
            type="button"
            onClick={onRegenerateDraft}
            className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 border border-slate-200 transition-colors cursor-pointer"
            title="Create a new draft revision without modifying or overwriting approved plans"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Regenerate as New Draft</span>
          </button>

          {/* Save Draft */}
          <button
            type="button"
            onClick={onSaveDraft}
            disabled={isSaving}
            className="px-3 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 border border-slate-200 transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5 text-slate-500" />
            <span>{isSaving ? 'Saving...' : 'Save Draft'}</span>
          </button>

          {/* Review Changes */}
          <button
            type="button"
            onClick={onReviewChanges}
            className="px-3 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold flex items-center gap-1.5 border border-purple-200 transition-colors cursor-pointer"
          >
            <BarChart3 className="w-3.5 h-3.5 text-purple-600" />
            <span>Review Changes</span>
          </button>

          {/* Approve Lesson Plan */}
          <button
            type="button"
            onClick={onApprovePlan}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer ${
              isApproved
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white ring-2 ring-emerald-500/20'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-white" />
            <span>{isApproved ? 'Approved & Locked' : 'Approve Lesson Plan'}</span>
          </button>
        </div>
      </div>

      {/* SUMMARY STATS TILES (Total Planned Hours, Theory Hours, Lab Hours, Topics Covered) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
        {/* Total Planned Hours */}
        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Total Planned Hours
            </span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <strong className="text-xl font-black text-slate-900 font-mono">
                {stats.totalPlannedHours.toFixed(1)} hrs
              </strong>
              <span className="text-[11px] text-slate-400">/ 75.0 Target</span>
            </div>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 mt-0.5">
              <CheckCircle2 className="w-3 h-3" />
              100% Target Met
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        {/* Theory Hours */}
        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Theory Hours
            </span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <strong className="text-xl font-black text-blue-700 font-mono">
                {stats.theoryHours.toFixed(1)} hrs
              </strong>
              <span className="text-[11px] text-slate-400">/ 45.0 Req</span>
            </div>
            <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
              39 Classroom Sessions
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <BookOpen className="w-5 h-5" />
          </div>
        </div>

        {/* Lab Hours */}
        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Lab Hours
            </span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <strong className="text-xl font-black text-purple-700 font-mono">
                {stats.labHours.toFixed(1)} hrs
              </strong>
              <span className="text-[11px] text-slate-400">/ 30.0 Req</span>
            </div>
            <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
              10 Practical Experiments
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <Cpu className="w-5 h-5" />
          </div>
        </div>

        {/* Topics Covered */}
        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Topics Covered
            </span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <strong className="text-xl font-black text-emerald-700 font-mono">
                {stats.totalTopicsCovered} / {stats.totalTopicsInSyllabus}
              </strong>
              <span className="text-[11px] text-emerald-600 font-bold">100%</span>
            </div>
            <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
              All Units 1–5 Mapped
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Layers className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Progress Distribution Bar */}
      <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-4">
          <span className="font-bold text-slate-700 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-indigo-600" />
            Status Breakdown ({stats.draftCount + stats.reviewedCount + stats.approvedCount + stats.archivedCount} Total Sessions):
          </span>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Approved: {stats.approvedCount}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Reviewed: {stats.reviewedCount}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              Draft: {stats.draftCount}
            </span>
            {stats.archivedCount > 0 && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                <span className="w-2 h-2 rounded-full bg-slate-400" />
                Archived: {stats.archivedCount}
              </span>
            )}
          </div>
        </div>

        <div className="text-slate-400 text-[11px] font-mono">
          <span>Editable Inline • Changes auto-staged for approval</span>
        </div>
      </div>
    </div>
  );
};
