import React, { useState, useEffect } from 'react';
import {
  Clock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  AlertCircle,
  HelpCircle,
  Sparkles,
  ArrowRight,
  ListChecks
} from 'lucide-react';
import { StudentTestItem, StudentTestQuestion } from './studentTestTypes';

interface TestAttemptScreenProps {
  test: StudentTestItem;
  studentName?: string;
  studentRegNo?: string;
  onGoToReview: (userAnswers: Record<number, 'A' | 'B' | 'C' | 'D' | null>, timeRemainingSeconds: number) => void;
  initialAnswers?: Record<number, 'A' | 'B' | 'C' | 'D' | null>;
  initialTimeRemaining?: number;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const TestAttemptScreen: React.FC<TestAttemptScreenProps> = ({
  test,
  studentName = 'Kavin Raj',
  studentRegNo = '24CS1042',
  onGoToReview,
  initialAnswers,
  initialTimeRemaining,
  onTriggerAiJob,
}) => {
  const totalQuestions = test.questions.length;
  const totalSeconds = (test.durationMinutes || 30) * 60;

  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D' | null>>(() => {
    if (initialAnswers) return initialAnswers;
    const init: Record<number, 'A' | 'B' | 'C' | 'D' | null> = {};
    test.questions.forEach((q) => {
      init[q.qNo] = null;
    });
    return init;
  });

  const [secondsRemaining, setSecondsRemaining] = useState<number>(() => {
    return initialTimeRemaining !== undefined ? initialTimeRemaining : totalSeconds;
  });

  // Countdown timer effect
  useEffect(() => {
    if (secondsRemaining <= 0) {
      // Auto submit when time runs out
      onGoToReview(userAnswers, 0);
      return;
    }

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onGoToReview(userAnswers, 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsRemaining, userAnswers, onGoToReview]);

  // Formatter for mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const currentQuestion: StudentTestQuestion = test.questions[currentQIndex] || test.questions[0];
  const currentSelectedOption = userAnswers[currentQuestion.qNo];

  // Calculate answered count
  const answeredCount = Object.values(userAnswers).filter((ans) => ans !== null).length;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  const handleSelectOption = (key: 'A' | 'B' | 'C' | 'D') => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentQuestion.qNo]: key,
    }));
  };

  const handleClearResponse = () => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentQuestion.qNo]: null,
    }));
  };

  const handleNext = () => {
    if (currentQIndex < totalQuestions - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      // Last question -> Go to Review
      onGoToReview(userAnswers, secondsRemaining);
    }
  };

  const handlePrevious = () => {
    if (currentQIndex > 0) {
      setCurrentQIndex((prev) => prev - 1);
    }
  };

  const isLowTime = secondsRemaining <= 300; // Less than 5 mins

  return (
    <div className="max-w-6xl mx-auto space-y-4 py-2 animate-fadeIn">
      {/* ========================================================================= */}
      {/* 1. TOP BAR: Test Name, Remaining Timer & Answered Count                  */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-16 z-20 backdrop-blur-sm bg-white/95">
        {/* Left: Test Info & Student Identity */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
              {test.courseCode}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Candidate: <strong>{studentName}</strong> ({studentRegNo})
            </span>
          </div>
          <h2 className="text-base font-black text-slate-900 tracking-tight">
            {test.testName}
          </h2>
        </div>

        {/* Right: Timer & Answered Counter */}
        <div className="flex items-center gap-4">
          {/* Answered Count Pill */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 flex items-center gap-3">
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                Progress
              </div>
              <div className="text-xs font-black text-slate-900">
                <span className="text-indigo-600 font-extrabold">{answeredCount}</span> of {totalQuestions} Answered
              </div>
            </div>
            {/* Circular / Bar mini indicator */}
            <div className="w-10 bg-slate-200 h-2 rounded-full overflow-hidden hidden sm:block">
              <div
                className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Remaining Timer Badge */}
          <div
            className={`px-4 py-2 rounded-xl border font-mono font-black text-sm flex items-center gap-2.5 transition-colors shadow-2xs ${
              isLowTime
                ? 'bg-rose-50 border-rose-300 text-rose-700 animate-pulse'
                : 'bg-indigo-50 border-indigo-200 text-indigo-900'
            }`}
          >
            <Clock className={`w-4 h-4 ${isLowTime ? 'text-rose-600' : 'text-indigo-600'}`} />
            <div>
              <span className="text-[10px] font-sans font-bold text-slate-500 block leading-tight">
                Time Remaining
              </span>
              <span className="text-base font-extrabold">{formatTime(secondsRemaining)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MAIN WORKSPACE: Question Navigator + Active Question Area             */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left / Top Question Navigator (4 cols on lg) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <ListChecks className="w-4 h-4 text-indigo-600" />
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-800">
                Question Navigator
              </h3>
            </div>
            <span className="text-[11px] font-bold text-slate-500">
              {totalQuestions} Total
            </span>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-3 text-[10px] text-slate-600 pb-1">
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-md bg-emerald-600 text-white flex items-center justify-center text-[9px] font-bold">
                ✓
              </span>
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-md border border-slate-300 bg-white" />
              <span>Unanswered</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-md border-2 border-indigo-600 bg-indigo-50" />
              <span>Current</span>
            </div>
          </div>

          {/* 1..20 Grid Matrix */}
          <div className="grid grid-cols-5 sm:grid-cols-5 gap-2 pt-1">
            {test.questions.map((q, idx) => {
              const isCurrent = idx === currentQIndex;
              const isAnswered = userAnswers[q.qNo] !== null && userAnswers[q.qNo] !== undefined;

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentQIndex(idx)}
                  className={`h-10 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center justify-center relative ${
                    isCurrent
                      ? 'bg-indigo-600 text-white ring-2 ring-indigo-600 ring-offset-2 shadow-xs'
                      : isAnswered
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100'
                      : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                  title={`Question ${q.qNo} ${isAnswered ? '(Answered)' : '(Unanswered)'}`}
                >
                  <span>{q.qNo}</span>
                  {isAnswered && !isCurrent && (
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-600 text-white rounded-full text-[8px] flex items-center justify-center">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Direct jump to review button */}
          <div className="pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => onGoToReview(userAnswers, secondsRemaining)}
              className="w-full py-2.5 px-3 rounded-xl border border-indigo-200 bg-indigo-50/50 hover:bg-indigo-100 text-indigo-900 text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Review All Answers ({answeredCount}/{totalQuestions})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Main Question Area (8 cols on lg) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[460px]">
          {/* Question Header */}
          <div className="px-6 py-4 bg-slate-50/70 border-b border-slate-100 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-indigo-600 text-white">
                Question {currentQuestion.qNo} of {totalQuestions}
              </span>
              {currentQuestion.coCode && (
                <span className="text-[11px] font-bold text-slate-500 bg-slate-200/70 px-2 py-0.5 rounded-full">
                  {currentQuestion.coCode}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <span>Marks: <strong>{currentQuestion.marks || 1} Mark</strong></span>
            </div>
          </div>

          {/* Question Body */}
          <div className="p-6 space-y-6 flex-1">
            {/* Question Text */}
            <div className="text-base font-semibold text-slate-900 leading-relaxed">
              {currentQuestion.questionText}
            </div>

            {/* Options List (A to D) */}
            <div className="space-y-3">
              {currentQuestion.options.map((opt) => {
                const isSelected = currentSelectedOption === opt.key;

                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleSelectOption(opt.key)}
                    className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3.5 group ${
                      isSelected
                        ? 'bg-indigo-50/80 border-indigo-600 shadow-xs ring-1 ring-indigo-600 text-indigo-950'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    {/* Option Letter Pill */}
                    <div
                      className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                      }`}
                    >
                      {opt.key}
                    </div>

                    {/* Option Text */}
                    <div className="text-sm font-medium pt-0.5 leading-snug flex-1">
                      {opt.text}
                    </div>

                    {/* Selected Checkmark Badge */}
                    {isSelected && (
                      <div className="shrink-0 text-indigo-600 mt-0.5">
                        <CheckCircle2 className="w-5 h-5 fill-indigo-100" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* Actions Bar: Previous, Clear Response, Next / Review Answers             */}
          {/* ========================================================================= */}
          <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            {/* Left: Previous Button */}
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentQIndex === 0}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {/* Middle: Clear Response */}
            {currentSelectedOption && (
              <button
                type="button"
                onClick={handleClearResponse}
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear Response</span>
              </button>
            )}

            {/* Right: Next or Review Answers (on last question) */}
            {currentQIndex < totalQuestions - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center gap-1.5 ml-auto"
              >
                <span>Next Question</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onGoToReview(userAnswers, secondsRemaining)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold shadow-md shadow-emerald-950/20 transition-all cursor-pointer flex items-center gap-2 ml-auto"
              >
                <span>Review Answers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
