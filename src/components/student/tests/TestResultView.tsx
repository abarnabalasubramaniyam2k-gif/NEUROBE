import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  BookOpen,
  Sparkles,
  HelpCircle,
  Filter,
  Check,
  X,
  BrainCircuit,
  ShieldCheck,
  TrendingUp,
  BarChart2
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { StudentTestItem, StudentTestResult, QuestionResultItem } from './studentTestTypes';

interface TestResultViewProps {
  test: StudentTestItem;
  result: StudentTestResult;
  studentName?: string;
  studentRegNo?: string;
  onBackToTests: () => void;
}

export const TestResultView: React.FC<TestResultViewProps> = ({
  test,
  result,
  studentName = 'Kavin Raj',
  studentRegNo = '24CS1042',
  onBackToTests,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'correct' | 'incorrect' | 'unanswered'>('all');

  const filteredQuestions = result.questionResults.filter((q) => {
    if (filterType === 'correct') return q.isCorrect;
    if (filterType === 'incorrect') return !q.isCorrect && q.userAnswer !== null;
    if (filterType === 'unanswered') return q.userAnswer === null;
    return true;
  });

  const correctCount = result.questionResults.filter((q) => q.isCorrect).length;
  const incorrectCount = result.questionResults.filter((q) => !q.isCorrect && q.userAnswer !== null).length;
  const unansweredCount = result.questionResults.filter((q) => q.userAnswer === null).length;

  // Calculate student's personal Bloom's knowledge level performance
  const levels = [
    { key: 'K1', name: 'K1 Remember', desc: 'Definition, syntax & invariant recall', color: '#10B981' },
    { key: 'K2', name: 'K2 Understand', desc: 'Structural concepts & operation mechanics', color: '#3B82F6' },
    { key: 'K3', name: 'K3 Apply', desc: 'Pointer updates & arithmetic conversion', color: '#8B5CF6' },
    { key: 'K4', name: 'K4 Analyze', desc: 'Complexity analysis & worst-case proofs', color: '#F59E0B' },
  ];

  const knowledgeChartData = levels.map((lvl) => {
    const questionsInLvl = result.questionResults.filter((q) =>
      (q.knowledgeLevel || '').toUpperCase().startsWith(lvl.key)
    );
    const total = questionsInLvl.length || 1;
    const correct = questionsInLvl.filter((q) => q.isCorrect).length;
    const pct = Number(((correct / total) * 100).toFixed(1));

    return {
      level: lvl.name,
      shortLevel: lvl.key,
      desc: lvl.desc,
      totalQuestions: questionsInLvl.length,
      correctQuestions: correct,
      performance: pct,
      color: lvl.color,
    };
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn py-4">
      {/* Top Navigation & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBackToTests}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer group mb-2"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to My Tests</span>
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              {test.testName}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-purple-600" />
              Finalized Test Version
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Course: <strong>{test.courseCode} ({test.courseTitle})</strong> • Test Code: {test.testCode}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="px-3 py-1 rounded-full text-xs font-black text-emerald-800 bg-emerald-100 border border-emerald-300">
            {result.status || 'Graded • Verified'}
          </span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. STUDENT SUMMARY METRIC CARD (REQUIRED STUDENT SPECIFICATIONS)         */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 rounded-3xl p-6 text-white shadow-md relative overflow-hidden border border-slate-800">
        <div className="absolute right-0 top-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Main Score & Percentage */}
          <div className="md:col-span-6 space-y-3 border-b md:border-b-0 md:border-r border-slate-800/80 md:pr-6 pb-4 md:pb-0">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase font-extrabold tracking-widest text-indigo-300">
                Final Obtained Score
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                Grade: {result.grade || 'O (Outstanding)'}
              </span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-black text-emerald-400 tracking-tight">
                {result.score}
              </span>
              <span className="text-lg text-slate-300 font-bold">
                / {result.maxScore} Marks
              </span>
              <span className="ml-auto text-2xl font-black text-white bg-white/10 px-3 py-1 rounded-xl">
                {result.percentage.toFixed(1)}%
              </span>
            </div>

            <div className="text-xs text-slate-300 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>Attainment Target Met for Continuous Evaluation</span>
            </div>
          </div>

          {/* Correct / Incorrect / Metadata Metrics */}
          <div className="md:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {/* Correct */}
            <div className="bg-emerald-950/40 border border-emerald-500/30 p-3 rounded-2xl space-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                Correct
              </span>
              <div className="text-2xl font-black text-emerald-400">{correctCount}</div>
              <span className="text-[10px] text-slate-300">+{correctCount} Marks</span>
            </div>

            {/* Incorrect */}
            <div className="bg-rose-950/40 border border-rose-500/30 p-3 rounded-2xl space-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-300 flex items-center gap-1">
                <XCircle className="w-3 h-3 text-rose-400" />
                Incorrect
              </span>
              <div className="text-2xl font-black text-rose-400">{incorrectCount}</div>
              <span className="text-[10px] text-slate-300">0 Marks</span>
            </div>

            {/* Result Status & Time */}
            <div className="bg-white/10 border border-white/10 p-3 rounded-2xl space-y-0.5 col-span-2 sm:col-span-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1">
                <Clock className="w-3 h-3 text-indigo-300" />
                Submitted
              </span>
              <div className="text-xs font-bold text-white mt-1">{result.submittedAt}</div>
              <span className="text-[10px] text-slate-400 block truncate">
                Candidate: {studentName}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SIMPLE, UNDERSTANDABLE KNOWLEDGE-LEVEL PERFORMANCE CHART               */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-indigo-600" />
              My Knowledge-Level Cognitive Mastery
            </h3>
            <p className="text-xs text-slate-500">
              Bloom's taxonomy breakdown of your performance across cognitive depth tiers.
            </p>
          </div>
          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100 self-start sm:self-auto">
            Personal Performance
          </span>
        </div>

        {/* Clean, Simple Recharts Bar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={knowledgeChartData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  unit="%"
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  axisLine={{ stroke: '#CBD5E1' }}
                  tickLine={false}
                />
                <YAxis
                  dataKey="shortLevel"
                  type="category"
                  tick={{ fontSize: 12, fill: '#1E293B', fontWeight: 700 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs space-y-1">
                          <div className="font-bold text-indigo-300">{data.level}</div>
                          <div className="text-slate-300">{data.desc}</div>
                          <div className="pt-1 flex justify-between gap-4 font-bold text-emerald-400">
                            <span>Mastery Score:</span>
                            <span>{data.performance}%</span>
                          </div>
                          <div className="text-[10px] text-slate-400">
                            Correct: {data.correctQuestions} of {data.totalQuestions} Questions
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="performance" radius={[0, 8, 8, 0]} barSize={20}>
                  {knowledgeChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Simple Explanation Cards */}
          <div className="lg:col-span-5 space-y-2.5">
            {knowledgeChartData.map((item) => {
              const isHigh = item.performance >= 80;
              const isMed = item.performance >= 60 && item.performance < 80;
              return (
                <div
                  key={item.level}
                  className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900">{item.level}</span>
                    <span
                      className={`text-xs font-black ${
                        isHigh ? 'text-emerald-700' : isMed ? 'text-blue-700' : 'text-amber-700'
                      }`}
                    >
                      {item.performance}% ({item.correctQuestions}/{item.totalQuestions})
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-snug">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. QUESTION RESPONSE BREAKDOWN                                            */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <button
              type="button"
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterType === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              All Questions ({result.questionResults.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterType('correct')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                filterType === 'correct'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-emerald-700 hover:bg-emerald-50'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Correct</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-emerald-100 text-emerald-900 font-black">
                {correctCount}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setFilterType('incorrect')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                filterType === 'incorrect'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-rose-700 hover:bg-rose-50'
              }`}
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>Incorrect</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-rose-100 text-rose-900 font-black">
                {incorrectCount}
              </span>
            </button>
            {unansweredCount > 0 && (
              <button
                type="button"
                onClick={() => setFilterType('unanswered')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  filterType === 'unanswered'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-amber-700 hover:bg-amber-50'
                }`}
              >
                <span>Unanswered</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-100 text-amber-900 font-black">
                  {unansweredCount}
                </span>
              </button>
            )}
          </div>

          <span className="text-xs text-slate-500 font-medium hidden sm:block">
            Showing {filteredQuestions.length} of {result.questionResults.length} Questions
          </span>
        </div>

        {/* Question Details List */}
        <div className="space-y-4">
          {filteredQuestions.map((q) => {
            const isCorrect = q.isCorrect;
            const isUnanswered = q.userAnswer === null;

            return (
              <div
                key={q.qNo}
                className={`bg-white rounded-2xl border p-5 space-y-4 shadow-2xs transition-all ${
                  isCorrect
                    ? 'border-emerald-200'
                    : isUnanswered
                    ? 'border-amber-200 bg-amber-50/20'
                    : 'border-rose-200 bg-rose-50/10'
                }`}
              >
                {/* Question Header Strip */}
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg text-xs font-black bg-slate-900 text-white">
                      Q{q.qNo}
                    </span>
                    {q.coCode && (
                      <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
                        {q.coCode}
                      </span>
                    )}
                    {q.knowledgeLevel && (
                      <span className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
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

                {/* Question Text */}
                <div className="text-sm font-semibold text-slate-900 leading-relaxed">
                  {q.questionText}
                </div>

                {/* Options Breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {q.options.map((opt) => {
                    const isUserAns = q.userAnswer === opt.key;
                    const isCorrectAns = q.correctAnswer === opt.key;

                    let cardStyle = 'border-slate-200 bg-slate-50/50 text-slate-700';
                    let pillStyle = 'bg-slate-200 text-slate-700';

                    if (isCorrectAns) {
                      cardStyle = 'border-emerald-500 bg-emerald-50/90 text-emerald-950 ring-1 ring-emerald-500 font-medium';
                      pillStyle = 'bg-emerald-600 text-white';
                    } else if (isUserAns && !isCorrect) {
                      cardStyle = 'border-rose-500 bg-rose-50/90 text-rose-950 ring-1 ring-rose-500 font-medium';
                      pillStyle = 'bg-rose-600 text-white';
                    }

                    return (
                      <div
                        key={opt.key}
                        className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${cardStyle}`}
                      >
                        <span className={`w-5 h-5 rounded-md text-[10px] font-black flex items-center justify-center shrink-0 ${pillStyle}`}>
                          {opt.key}
                        </span>
                        <div className="flex-1 leading-snug">
                          <span>{opt.text}</span>
                          {isUserAns && (
                            <span className={`block text-[10px] font-bold mt-1 ${isCorrectAns ? 'text-emerald-700' : 'text-rose-700'}`}>
                              {isCorrectAns ? '✓ Your Selection (Correct)' : '✗ Your Selection (Incorrect)'}
                            </span>
                          )}
                          {!isUserAns && isCorrectAns && (
                            <span className="block text-[10px] font-bold text-emerald-700 mt-1">
                              ✓ Correct Option Key
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Explanation & Rationale */}
                {q.explanation && (
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                    <span className="font-bold text-slate-900 block flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                      Conceptual Solution & Rationale:
                    </span>
                    <p className="leading-relaxed">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Action */}
      <div className="text-center pt-4">
        <button
          type="button"
          onClick={onBackToTests}
          className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-xs"
        >
          Return to My Tests
        </button>
      </div>
    </div>
  );
};
