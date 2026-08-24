import React from 'react';
import {
  X,
  FileCheck2,
  CheckCircle2,
  Lock,
  Unlock,
  Layers,
  Award,
  Sparkles,
  ArrowRight,
  Download,
  BookOpen
} from 'lucide-react';
import { QuestionBankItem } from './questionBankTypes';

interface TestPoolPreviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  questions: QuestionBankItem[];
  courseCode: string;
  courseTitle: string;
}

export const TestPoolPreviewDrawer: React.FC<TestPoolPreviewDrawerProps> = ({
  isOpen,
  onClose,
  questions,
  courseCode,
  courseTitle,
}) => {
  if (!isOpen) return null;

  const approvedQuestions = questions.filter((q) => q.status === 'Approved');
  const lockedQuestions = questions.filter((q) => q.status !== 'Approved');

  // Breakdown by Unit
  const unitBreakdown = [1, 2, 3, 4, 5].map((u) => {
    const approvedInUnit = approvedQuestions.filter((q) => q.unit === u);
    return {
      unit: u,
      count: approvedInUnit.length,
      totalMarks: approvedInUnit.reduce((sum, q) => sum + q.marks, 0),
    };
  });

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden border-l border-slate-200">
        {/* Drawer Header */}
        <div className="p-5 bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 text-white flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                <FileCheck2 className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Institutional Exam Gate
              </span>
            </div>
            <h2 className="text-base font-black">
              Reusable Test Paper Selection Pool — {courseCode}
            </h2>
            <p className="text-xs text-slate-300">
              Only questions approved by course coordinators and peer reviewers are authorized for test paper blueprints.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs flex-1">
          {/* Summary Metric Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block">
                Approved in Pool
              </span>
              <span className="text-2xl font-black text-emerald-900">
                {approvedQuestions.length}
              </span>
              <span className="text-[10px] text-emerald-700 block mt-1 font-medium">
                100% Eligible for CIA 1 &amp; CIA 2
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Locked / In Review
              </span>
              <span className="text-2xl font-black text-slate-700">
                {lockedQuestions.length}
              </span>
              <span className="text-[10px] text-slate-500 block mt-1 font-medium">
                Ineligible until approved
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 sm:col-span-1 col-span-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-800 block">
                Cumulative Marks Pool
              </span>
              <span className="text-2xl font-black text-indigo-900">
                {approvedQuestions.reduce((sum, q) => sum + q.marks, 0)} Marks
              </span>
              <span className="text-[10px] text-indigo-700 block mt-1 font-medium">
                Sufficient for 4 CIA Question Papers
              </span>
            </div>
          </div>

          {/* Unit Coverage Breakdown */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-xs flex items-center justify-between">
              <span>Unit-Wise Approved Availability:</span>
              <span className="text-slate-500 font-normal">CIA 1 covers Units 1 &amp; 2</span>
            </h3>

            <div className="grid grid-cols-5 gap-2">
              {unitBreakdown.map((u) => (
                <div
                  key={u.unit}
                  className={`p-2.5 rounded-xl border text-center ${
                    u.count > 0
                      ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase font-mono">Unit {u.unit}</div>
                  <div className="text-lg font-black">{u.count}</div>
                  <div className="text-[9px] text-slate-500 font-mono">{u.totalMarks} Marks</div>
                </div>
              ))}
            </div>
          </div>

          {/* Approved Question List */}
          <div className="space-y-2.5">
            <h3 className="font-bold text-slate-900 text-xs">
              Eligible Questions ({approvedQuestions.length}):
            </h3>

            <div className="space-y-2">
              {approvedQuestions.map((q) => (
                <div
                  key={q.id}
                  className="p-3.5 rounded-xl border border-emerald-200 bg-white hover:bg-emerald-50/30 transition-colors shadow-2xs space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-slate-900 text-white font-mono font-bold text-[10px]">
                        {q.qNo}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold text-[10px] border border-indigo-200">
                        {q.coCode}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold text-[10px]">
                        {q.knowledgeLevel}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-700 font-semibold text-[10px]">
                        {q.type}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-amber-800">{q.marks}M</span>
                      <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-0.5">
                        <Unlock className="w-3 h-3 text-emerald-600" /> Authorized
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-900 font-medium line-clamp-2">
                    {q.questionText}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 transition-colors cursor-pointer"
          >
            Close
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                alert(`Exporting ${approvedQuestions.length} Approved Questions in LaTeX & Word format for COE Printing Cell.`);
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Test Pool</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
