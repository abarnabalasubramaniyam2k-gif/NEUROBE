import React from 'react';
import {
  ListTodo,
  Sparkles,
  CheckCircle2,
  FileSearch,
  Archive,
  Layers,
  FileCheck2,
  Lock,
  ArrowUpRight,
  TrendingUp,
  BrainCircuit,
  Check
} from 'lucide-react';
import { QuestionBankItem, QuestionLifecycleStatus } from './questionBankTypes';

interface QuestionBankStatsProps {
  questions: QuestionBankItem[];
  activeStatusFilter: string;
  onSelectStatusFilter: (status: string) => void;
  onOpenTestPoolPreview: () => void;
}

export const QuestionBankStats: React.FC<QuestionBankStatsProps> = ({
  questions,
  activeStatusFilter,
  onSelectStatusFilter,
  onOpenTestPoolPreview,
}) => {
  const total = questions.length;
  const draftCount = questions.filter((q) => q.status === 'Draft').length;
  const generatedCount = questions.filter((q) => q.status === 'Generated').length;
  const reviewedCount = questions.filter((q) => q.status === 'Reviewed').length;
  const approvedCount = questions.filter((q) => q.status === 'Approved').length;
  const retiredCount = questions.filter((q) => q.status === 'Retired').length;

  const approvedPct = total > 0 ? Math.round((approvedCount / total) * 100) : 0;

  // Blooms distribution
  const bloomsBreakdown = [
    { level: 'K1', name: 'Remember', count: questions.filter((q) => q.knowledgeLevel.startsWith('K1')).length, color: 'bg-slate-500' },
    { level: 'K2', name: 'Understand', count: questions.filter((q) => q.knowledgeLevel.startsWith('K2')).length, color: 'bg-blue-500' },
    { level: 'K3', name: 'Apply', count: questions.filter((q) => q.knowledgeLevel.startsWith('K3')).length, color: 'bg-emerald-500' },
    { level: 'K4', name: 'Analyze', count: questions.filter((q) => q.knowledgeLevel.startsWith('K4')).length, color: 'bg-indigo-500' },
    { level: 'K5', name: 'Evaluate', count: questions.filter((q) => q.knowledgeLevel.startsWith('K5')).length, color: 'bg-purple-500' },
    { level: 'K6', name: 'Create', count: questions.filter((q) => q.knowledgeLevel.startsWith('K6')).length, color: 'bg-amber-500' },
  ];

  const higherOrderCount = questions.filter((q) => ['K3', 'K4', 'K5', 'K6'].some((k) => q.knowledgeLevel.startsWith(k))).length;
  const higherOrderPct = total > 0 ? Math.round((higherOrderCount / total) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* 5 Primary Mandatory Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {/* Total Questions */}
        <button
          type="button"
          onClick={() => onSelectStatusFilter('all')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
            activeStatusFilter === 'all'
              ? 'bg-slate-900 text-white border-slate-800 shadow-md ring-2 ring-indigo-500/50'
              : 'bg-white hover:bg-slate-50 border-slate-200/80 text-slate-800 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${activeStatusFilter === 'all' ? 'text-slate-400' : 'text-slate-500'}`}>
              Total Questions
            </span>
            <div className={`p-1.5 rounded-lg ${activeStatusFilter === 'all' ? 'bg-white/10 text-white' : 'bg-slate-100 text-slate-700'}`}>
              <ListTodo className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black">{total}</span>
            <span className={`text-[11px] font-medium ${activeStatusFilter === 'all' ? 'text-slate-300' : 'text-slate-500'}`}>
              in Repository
            </span>
          </div>
          <div className="mt-2 text-[10px] text-indigo-400 font-mono">
            Across 5 Units
          </div>
        </button>

        {/* Generated */}
        <button
          type="button"
          onClick={() => onSelectStatusFilter('Generated')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
            activeStatusFilter === 'Generated'
              ? 'bg-purple-900 text-white border-purple-800 shadow-md ring-2 ring-purple-500/50'
              : 'bg-white hover:bg-purple-50/50 border-purple-200 text-slate-800 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${activeStatusFilter === 'Generated' ? 'text-purple-200' : 'text-purple-700'}`}>
              Generated
            </span>
            <div className={`p-1.5 rounded-lg ${activeStatusFilter === 'Generated' ? 'bg-white/10 text-white' : 'bg-purple-100 text-purple-700'}`}>
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-purple-600">{generatedCount}</span>
            <span className={`text-[11px] font-medium ${activeStatusFilter === 'Generated' ? 'text-purple-200' : 'text-slate-500'}`}>
              Awaiting Peer Review
            </span>
          </div>
          <div className="mt-2 text-[10px] text-purple-600 font-semibold flex items-center gap-1">
            <span>NEURO AI Inferred</span>
          </div>
        </button>

        {/* Reviewed */}
        <button
          type="button"
          onClick={() => onSelectStatusFilter('Reviewed')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
            activeStatusFilter === 'Reviewed'
              ? 'bg-blue-900 text-white border-blue-800 shadow-md ring-2 ring-blue-500/50'
              : 'bg-white hover:bg-blue-50/50 border-blue-200 text-slate-800 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${activeStatusFilter === 'Reviewed' ? 'text-blue-200' : 'text-blue-700'}`}>
              Reviewed
            </span>
            <div className={`p-1.5 rounded-lg ${activeStatusFilter === 'Reviewed' ? 'bg-white/10 text-white' : 'bg-blue-100 text-blue-700'}`}>
              <FileSearch className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-blue-600">{reviewedCount}</span>
            <span className={`text-[11px] font-medium ${activeStatusFilter === 'Reviewed' ? 'text-blue-200' : 'text-slate-500'}`}>
              Faculty Verified
            </span>
          </div>
          <div className="mt-2 text-[10px] text-blue-600 font-semibold">
            Ready for Sign-off
          </div>
        </button>

        {/* Approved */}
        <button
          type="button"
          onClick={() => onSelectStatusFilter('Approved')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
            activeStatusFilter === 'Approved'
              ? 'bg-emerald-900 text-white border-emerald-800 shadow-md ring-2 ring-emerald-500/50'
              : 'bg-emerald-50/40 hover:bg-emerald-50 border-emerald-200 text-slate-800 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${activeStatusFilter === 'Approved' ? 'text-emerald-200' : 'text-emerald-800'}`}>
              Approved
            </span>
            <div className={`p-1.5 rounded-lg ${activeStatusFilter === 'Approved' ? 'bg-white/10 text-white' : 'bg-emerald-100 text-emerald-800'}`}>
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-emerald-700">{approvedCount}</span>
            <span className={`text-[11px] font-medium ${activeStatusFilter === 'Approved' ? 'text-emerald-200' : 'text-emerald-800'}`}>
              ({approvedPct}%)
            </span>
          </div>
          <div className="mt-2 text-[10px] text-emerald-700 font-bold flex items-center gap-1">
            <Check className="w-3 h-3" />
            <span>Test-Ready Pool</span>
          </div>
        </button>

        {/* Retired */}
        <button
          type="button"
          onClick={() => onSelectStatusFilter('Retired')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
            activeStatusFilter === 'Retired'
              ? 'bg-slate-800 text-white border-slate-700 shadow-md ring-2 ring-slate-400/50'
              : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${activeStatusFilter === 'Retired' ? 'text-slate-300' : 'text-slate-500'}`}>
              Retired
            </span>
            <div className={`p-1.5 rounded-lg ${activeStatusFilter === 'Retired' ? 'bg-white/10 text-white' : 'bg-slate-100 text-slate-500'}`}>
              <Archive className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-600">{retiredCount}</span>
            <span className={`text-[11px] font-medium ${activeStatusFilter === 'Retired' ? 'text-slate-300' : 'text-slate-500'}`}>
              Archived
            </span>
          </div>
          <div className="mt-2 text-[10px] text-slate-400 font-mono">
            Legacy Syllabi
          </div>
        </button>
      </div>

      {/* Governance Banner & Bloom Breakdown Strip */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Left: Reusable Test Eligibility Notice */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
            <FileCheck2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-900">
                Institutional Test Blueprint Gate:
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase">
                {approvedCount} Questions Live in Test Pool
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Only questions with <strong className="text-emerald-700">Approved</strong> lifecycle status are unlocked for CIA-1, CIA-2, and Semester Question Paper synthesis.
            </p>
          </div>
        </div>

        {/* Right: Quick Action to Preview Test Pool */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenTestPoolPreview}
            className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition-colors cursor-pointer border border-indigo-200 flex items-center gap-1.5"
          >
            <span>View Test-Ready Pool ({approvedCount})</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bloom's Cognitive Distribution Strip */}
      <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-800 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-bold text-slate-200">
              Bloom’s Taxonomy Distribution
            </span>
            <span className="text-[11px] text-slate-400 font-mono">
              (NBA Tier-1 Target: &gt;50% Higher Order)
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
            <TrendingUp className="w-3 h-3" />
            <span>{higherOrderPct}% Higher-Order (K3–K6)</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
          {bloomsBreakdown.map((b) => (
            <div
              key={b.level}
              className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-2.5 flex items-center justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  {b.level} {b.name}
                </span>
                <span className="text-base font-black text-white">{b.count}</span>
              </div>
              <div className={`w-2.5 h-2.5 rounded-full ${b.color}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
