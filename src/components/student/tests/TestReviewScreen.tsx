import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Send,
  HelpCircle,
  Clock,
  RotateCcw,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { StudentTestItem } from './studentTestTypes';

interface TestReviewScreenProps {
  test: StudentTestItem;
  userAnswers: Record<number, 'A' | 'B' | 'C' | 'D' | null>;
  timeRemainingSeconds: number;
  studentName?: string;
  studentRegNo?: string;
  onReturnToQuestion: (qNo?: number) => void;
  onSubmitTest: () => void;
}

export const TestReviewScreen: React.FC<TestReviewScreenProps> = ({
  test,
  userAnswers,
  timeRemainingSeconds,
  studentName = 'Kavin Raj',
  studentRegNo = '24CS1042',
  onReturnToQuestion,
  onSubmitTest,
}) => {
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);

  const totalQuestions = test.questions.length;
  const answeredCount = Object.values(userAnswers).filter((ans) => ans !== null).length;
  const unansweredCount = totalQuestions - answeredCount;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn py-4">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => onReturnToQuestion(1)}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer group mb-2"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Return to Question Attempt</span>
          </button>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Review Test Responses</h1>
          <p className="text-xs text-slate-500">
            {test.testName} • {test.courseCode}
          </p>
        </div>

        {/* Remaining Timer */}
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-2 flex items-center gap-2.5 self-start sm:self-auto">
          <Clock className="w-4 h-4 text-indigo-600" />
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase block leading-tight">Time Left</span>
            <span className="text-sm font-extrabold font-mono text-indigo-900">{formatTime(timeRemainingSeconds)}</span>
          </div>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Answered */}
        <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
              Answered Questions
            </span>
            <div className="text-2xl font-black text-emerald-950 mt-1">
              {answeredCount} <span className="text-xs font-bold text-emerald-700">/ {totalQuestions}</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
            ✓
          </div>
        </div>

        {/* Unanswered */}
        <div className={`rounded-2xl p-4 border flex items-center justify-between ${
          unansweredCount > 0
            ? 'bg-amber-50/80 border-amber-200 text-amber-950'
            : 'bg-slate-50 border-slate-200 text-slate-700'
        }`}>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider block opacity-80">
              Unanswered Questions
            </span>
            <div className="text-2xl font-black mt-1">
              {unansweredCount} <span className="text-xs font-bold opacity-70">/ {totalQuestions}</span>
            </div>
          </div>
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
            unansweredCount > 0 ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-600'
          }`}>
            {unansweredCount > 0 ? '!' : '0'}
          </div>
        </div>

        {/* Candidate */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Candidate
            </span>
            <div className="text-sm font-bold text-slate-900 mt-1">{studentName}</div>
            <div className="text-xs font-mono font-bold text-indigo-700">{studentRegNo}</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center font-bold">
            ID
          </div>
        </div>
      </div>

      {/* Interactive Question Navigator Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Question Status Matrix</h3>
            <p className="text-xs text-slate-500">Click any question number to navigate back directly</p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 text-emerald-700">
              <span className="w-3 h-3 rounded-full bg-emerald-600" />
              <span>Answered ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500">
              <span className="w-3 h-3 rounded-full bg-slate-200 border border-slate-300" />
              <span>Unanswered ({unansweredCount})</span>
            </div>
          </div>
        </div>

        {/* Grid 1 to 20 */}
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2.5">
          {test.questions.map((q) => {
            const ans = userAnswers[q.qNo];
            const isAnswered = ans !== null && ans !== undefined;

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => onReturnToQuestion(q.qNo)}
                className={`h-12 rounded-xl text-xs font-black transition-all cursor-pointer flex flex-col items-center justify-center relative ${
                  isAnswered
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-300 hover:bg-emerald-100'
                    : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>Q{q.qNo}</span>
                <span className={`text-[10px] font-mono ${isAnswered ? 'text-emerald-700 font-bold' : 'text-slate-400'}`}>
                  {isAnswered ? `Opt ${ans}` : '—'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Comprehensive Question Breakdown List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-0">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
            Full Question Summary
          </h3>
          <span className="text-xs text-slate-500">
            {answeredCount} of {totalQuestions} answered
          </span>
        </div>

        <div className="divide-y divide-slate-100 max-h-[380px] overflow-y-auto">
          {test.questions.map((q) => {
            const ans = userAnswers[q.qNo];
            const isAnswered = ans !== null && ans !== undefined;
            const selectedOptObj = q.options.find((o) => o.key === ans);

            return (
              <div
                key={q.id}
                className="p-4 hover:bg-slate-50/80 transition-colors flex items-start justify-between gap-4"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-900">Question {q.qNo}</span>
                    {q.coCode && (
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                        {q.coCode}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-700 line-clamp-1">{q.questionText}</p>
                  
                  {isAnswered ? (
                    <div className="text-xs font-medium text-emerald-800 flex items-center gap-1.5 pt-0.5">
                      <span className="font-bold font-mono px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                        Option {ans}
                      </span>
                      <span className="text-slate-600 truncate">{selectedOptObj?.text}</span>
                    </div>
                  ) : (
                    <span className="text-xs text-amber-700 font-semibold italic">Not Answered</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onReturnToQuestion(q.qNo)}
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 shrink-0 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span>{isAnswered ? 'Edit' : 'Answer'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Review Actions Bar */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onReturnToQuestion(1)}
          className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors cursor-pointer flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Questions</span>
        </button>

        <button
          type="button"
          onClick={() => setShowConfirmModal(true)}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:from-emerald-800 active:to-teal-800 text-white text-xs font-bold shadow-md shadow-emerald-950/20 transition-all cursor-pointer flex items-center gap-2"
        >
          <Send className="w-4 h-4" />
          <span>Submit Test</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* SUBMISSION CONFIRMATION MODAL                                             */}
      {/* ========================================================================= */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-5 animate-scaleUp">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-100">
              <HelpCircle className="w-6 h-6" />
            </div>

            <div className="text-center space-y-2">
              <h3 className="text-lg font-black text-slate-900">
                Are you sure you want to submit?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                You have answered <strong className="text-slate-900">{answeredCount} of {totalQuestions}</strong> questions.
                {unansweredCount > 0 && (
                  <span className="block mt-1 text-amber-700 font-medium">
                    ⚠️ You have {unansweredCount} unanswered questions remaining.
                  </span>
                )}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5">
              <div className="flex items-center justify-between">
                <span>Test:</span>
                <span className="font-bold text-slate-900">{test.testName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Candidate:</span>
                <span className="font-bold text-slate-900">{studentName} ({studentRegNo})</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Time Remaining:</span>
                <span className="font-bold font-mono text-indigo-700">{formatTime(timeRemainingSeconds)}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                Keep Reviewing
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowConfirmModal(false);
                  onSubmitTest();
                }}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm & Submit Final</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
