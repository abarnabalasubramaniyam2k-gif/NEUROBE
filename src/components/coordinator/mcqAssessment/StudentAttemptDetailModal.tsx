import React, { useState } from 'react';
import {
  X,
  User,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  Award,
  BookOpen,
  Filter,
  Download,
  BrainCircuit,
  FileCheck,
  Check,
  ChevronRight
} from 'lucide-react';
import { StudentAttemptSummary } from './mcqResultsTypes';

interface StudentAttemptDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  attempt: StudentAttemptSummary | null;
  testName: string;
  testCode: string;
  courseCode: string;
  version: string;
}

export const StudentAttemptDetailModal: React.FC<StudentAttemptDetailModalProps> = ({
  isOpen,
  onClose,
  attempt,
  testName,
  testCode,
  courseCode,
  version,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'correct' | 'incorrect' | 'unanswered'>('all');

  if (!isOpen || !attempt) return null;

  const filteredQuestions = attempt.questionResponses.filter((q) => {
    if (filterType === 'correct') return q.isCorrect;
    if (filterType === 'incorrect') return !q.isCorrect && q.userAnswer !== null;
    if (filterType === 'unanswered') return q.userAnswer === null;
    return true;
  });

  const formatSeconds = (sec?: number) => {
    if (!sec) return '—';
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s < 10 ? '0' : ''}${s}s`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden my-auto">
        {/* Modal Top Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
              <User className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-white tracking-tight">
                  {attempt.studentName}
                </h3>
                <span className="font-mono text-xs font-bold text-indigo-300 bg-indigo-900/60 px-2 py-0.5 rounded border border-indigo-500/30">
                  {attempt.studentRegNo}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  {attempt.status}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {testName} ({testCode}) • {courseCode} • <span className="text-purple-300 font-semibold">{version}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Key Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                Score Obtained
              </span>
              <div className="text-2xl font-black text-slate-900 flex items-baseline gap-1.5">
                <span className="text-emerald-600">{attempt.score}</span>
                <span className="text-xs text-slate-400 font-bold">/ {attempt.maxScore} Marks</span>
              </div>
              <span className="text-[11px] font-bold text-emerald-700 block">
                {attempt.percentage.toFixed(1)}% Attainment
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                Grade Awarded
              </span>
              <div className="text-xl font-black text-slate-900">
                {attempt.grade || 'A+ (Excellent)'}
              </div>
              <span className="text-[11px] text-slate-500 block">
                Relative Section Scale
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                Time Consumed
              </span>
              <div className="text-xl font-black text-slate-900 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-indigo-600" />
                <span>{formatSeconds(attempt.timeTakenSeconds)}</span>
              </div>
              <span className="text-[11px] text-slate-500 block truncate">
                {attempt.submittedAt}
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                Answer Accuracy
              </span>
              <div className="text-xl font-black text-slate-900">
                <span className="text-emerald-600 font-black">{attempt.correctCount}</span>
                <span className="text-slate-400 text-xs font-normal"> / {attempt.questionResponses.length}</span>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <span className="text-rose-600 font-semibold">{attempt.incorrectCount} Wrong</span>
                {attempt.unansweredCount > 0 && (
                  <span className="text-amber-600 font-semibold">• {attempt.unansweredCount} Skip</span>
                )}
              </div>
            </div>
          </div>

          {/* Knowledge Level Performance Breakdown for this Student */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-indigo-600" />
                Candidate Bloom’s Knowledge Level Mastery
              </h4>
              <span className="text-[11px] text-slate-500 font-medium">Cognitive Vector Profile</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {attempt.knowledgeBreakdown.map((kb) => {
                const isHigh = kb.percentage >= 80;
                const isMed = kb.percentage >= 60 && kb.percentage < 80;
                return (
                  <div
                    key={kb.level}
                    className="p-3 bg-slate-50/80 rounded-xl border border-slate-100 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800">{kb.level}</span>
                      <span
                        className={`text-[11px] font-black ${
                          isHigh ? 'text-emerald-700' : isMed ? 'text-blue-700' : 'text-amber-700'
                        }`}
                      >
                        {kb.percentage}%
                      </span>
                    </div>

                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isHigh ? 'bg-emerald-500' : isMed ? 'bg-blue-500' : 'bg-amber-500'
                        }`}
                        style={{ width: `${kb.percentage}%` }}
                      />
                    </div>

                    <div className="text-[10px] text-slate-500 flex justify-between font-medium">
                      <span>Correct:</span>
                      <span className="font-bold text-slate-700">{kb.correctQuestions} / {kb.totalQuestions}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Question-by-Question Attempt Detail with Filters */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <h4 className="text-sm font-black text-slate-900">
                  Question Response Ledger ({filteredQuestions.length} Questions)
                </h4>
                <p className="text-xs text-slate-500">
                  Detailed breakdown of candidate selections, correct answer keys, and pedagogical solutions.
                </p>
              </div>

              {/* Filter Pills */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setFilterType('all')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    filterType === 'all' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All ({attempt.questionResponses.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterType('correct')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                    filterType === 'correct' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  <span>Correct</span>
                  <span className="text-[10px] font-black">({attempt.correctCount})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFilterType('incorrect')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                    filterType === 'incorrect' ? 'bg-rose-600 text-white shadow-2xs' : 'text-rose-700 hover:bg-rose-50'
                  }`}
                >
                  <span>Incorrect</span>
                  <span className="text-[10px] font-black">({attempt.incorrectCount})</span>
                </button>
                {attempt.unansweredCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setFilterType('unanswered')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                      filterType === 'unanswered' ? 'bg-amber-600 text-white shadow-2xs' : 'text-amber-700 hover:bg-amber-50'
                    }`}
                  >
                    <span>Unanswered</span>
                    <span className="text-[10px] font-black">({attempt.unansweredCount})</span>
                  </button>
                )}
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-3.5">
              {filteredQuestions.map((q) => {
                const isCorrect = q.isCorrect;
                const isUnanswered = q.userAnswer === null;

                return (
                  <div
                    key={q.qNo}
                    className={`p-4 rounded-2xl border transition-all space-y-3 ${
                      isCorrect
                        ? 'bg-white border-emerald-200'
                        : isUnanswered
                        ? 'bg-amber-50/20 border-amber-200'
                        : 'bg-rose-50/20 border-rose-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg text-xs font-black bg-slate-900 text-white">
                          Q{q.qNo}
                        </span>
                        {q.coCode && (
                          <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                            {q.coCode}
                          </span>
                        )}
                        {q.knowledgeLevel && (
                          <span className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                            {q.knowledgeLevel}
                          </span>
                        )}
                      </div>

                      <div>
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            +{q.marksAwarded} Mark (Correct)
                          </span>
                        ) : isUnanswered ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                            <AlertCircle className="w-3.5 h-3.5" />
                            0 Marks (Unanswered)
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
                            <XCircle className="w-3.5 h-3.5" />
                            0 / {q.maxMarks} Marks (Incorrect)
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-xs font-semibold text-slate-900 leading-relaxed">
                      {q.questionText}
                    </div>

                    {/* Options Matrix */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => {
                        const isUserChoice = q.userAnswer === opt.key;
                        const isCorrectKey = q.correctAnswer === opt.key;

                        let style = 'bg-slate-50 border-slate-200 text-slate-700';
                        let pill = 'bg-slate-200 text-slate-700';

                        if (isCorrectKey) {
                          style = 'bg-emerald-50 border-emerald-400 text-emerald-950 ring-1 ring-emerald-400 font-medium';
                          pill = 'bg-emerald-600 text-white';
                        } else if (isUserChoice && !isCorrect) {
                          style = 'bg-rose-50 border-rose-400 text-rose-950 ring-1 ring-rose-400 font-medium';
                          pill = 'bg-rose-600 text-white';
                        }

                        return (
                          <div
                            key={opt.key}
                            className={`p-2.5 rounded-xl border text-xs flex items-start gap-2 ${style}`}
                          >
                            <span className={`w-4 h-4 rounded text-[10px] font-black flex items-center justify-center shrink-0 ${pill}`}>
                              {opt.key}
                            </span>
                            <div className="flex-1 leading-tight">
                              <span>{opt.text}</span>
                              {isUserChoice && (
                                <span className={`block text-[10px] font-bold mt-1 ${isCorrectKey ? 'text-emerald-700' : 'text-rose-700'}`}>
                                  {isCorrectKey ? '✓ Candidate Choice (Correct)' : '✗ Candidate Choice (Incorrect)'}
                                </span>
                              )}
                              {!isUserChoice && isCorrectKey && (
                                <span className="block text-[10px] font-bold text-emerald-700 mt-0.5">
                                  ✓ Verified Correct Key
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {q.explanation && (
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-700 space-y-1">
                        <span className="font-bold text-slate-900 block">Explanation & Rationale:</span>
                        <p className="leading-relaxed">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <div className="text-xs text-slate-500">
            Automated Proctor & Scoring Record • ID: <span className="font-mono font-bold text-slate-700">{attempt.studentRegNo}-{testCode}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-xl transition-colors cursor-pointer shadow-xs"
          >
            Close Attempt View
          </button>
        </div>
      </div>
    </div>
  );
};
