import React from 'react';
import {
  Search,
  Filter,
  Layers,
  LayoutGrid,
  List,
  Sparkles,
  PlusCircle,
  RotateCcw,
  CheckCircle2,
  BookOpen
} from 'lucide-react';
import { QuestionBankFilterState, QuestionType, QuestionLifecycleStatus } from './questionBankTypes';
import { BloomKnowledgeLevel } from '../topicTypes';

interface FilterBarProps {
  filters: QuestionBankFilterState;
  onFilterChange: (newFilters: Partial<QuestionBankFilterState>) => void;
  onResetFilters: () => void;
  viewMode: 'card' | 'table';
  onChangeViewMode: (mode: 'card' | 'table') => void;
  onOpenManualModal: () => void;
  onOpenAiDrawer: () => void;
  totalFilteredCount: number;
  totalCount: number;
}

export const QuestionBankFilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  viewMode,
  onChangeViewMode,
  onOpenManualModal,
  onOpenAiDrawer,
  totalFilteredCount,
  totalCount,
}) => {
  const isAnyFilterActive =
    filters.searchTerm !== '' ||
    filters.unit !== 'all' ||
    filters.topic !== 'all' ||
    filters.coCode !== 'all' ||
    filters.knowledgeLevel !== 'all' ||
    filters.type !== 'all' ||
    filters.status !== 'all' ||
    filters.onlyApprovedForTests;

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3.5">
      {/* Top row: Search Bar + View Mode Switcher + Action Buttons */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Search input */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filters.searchTerm}
            onChange={(e) => onFilterChange({ searchTerm: e.target.value })}
            placeholder="Search questions by text, Q-code, topic, or options..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
          {filters.searchTerm && (
            <button
              type="button"
              onClick={() => onFilterChange({ searchTerm: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-bold"
            >
              ×
            </button>
          )}
        </div>

        {/* View Switcher & Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Card / Table Toggle */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => onChangeViewMode('card')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'card'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Card View"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Cards</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('table')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Table View"
            >
              <List className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Table</span>
            </button>
          </div>

          {/* Create Question: Manual Button */}
          <button
            type="button"
            onClick={onOpenManualModal}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 border border-slate-200 transition-colors cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5 text-slate-700" />
            <span>Manual Question</span>
          </button>

          {/* Create Question: Generate with NEURO AI */}
          <button
            type="button"
            onClick={onOpenAiDrawer}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate with NEURO AI</span>
          </button>
        </div>
      </div>

      {/* Filter Selectors Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-2 border-t border-slate-100">
        {/* 1. Unit */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Unit
          </label>
          <select
            value={filters.unit}
            onChange={(e) => onFilterChange({ unit: e.target.value })}
            className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="all">All Units (1–5)</option>
            <option value="1">Unit 1 (Linear DS)</option>
            <option value="2">Unit 2 (Trees & AVL)</option>
            <option value="3">Unit 3 (Heaps & Sets)</option>
            <option value="4">Unit 4 (Graphs & MST)</option>
            <option value="5">Unit 5 (B-Trees & Hash)</option>
          </select>
        </div>

        {/* 2. Topic */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Topic
          </label>
          <select
            value={filters.topic}
            onChange={(e) => onFilterChange({ topic: e.target.value })}
            className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 truncate"
          >
            <option value="all">All Topics</option>
            <option value="AVL">AVL Tree Rotations</option>
            <option value="BST">BST Deletions</option>
            <option value="Stack">Stacks & Postfix</option>
            <option value="Queue">Circular Queue</option>
            <option value="Heap">Min-Heap Percolate</option>
            <option value="Disjoint">Disjoint Sets</option>
            <option value="Dijkstra">Dijkstra Shortest Path</option>
            <option value="MST">Kruskal vs Prim MST</option>
            <option value="B-Tree">B-Trees & Order M</option>
            <option value="Hashing">Hashing & Probing</option>
          </select>
        </div>

        {/* 3. CO */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            CO (Course Outcome)
          </label>
          <select
            value={filters.coCode}
            onChange={(e) => onFilterChange({ coCode: e.target.value })}
            className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="all">All COs</option>
            <option value="CO1">CO1 (Linear DS & Stacks)</option>
            <option value="CO2">CO2 (Trees & AVL)</option>
            <option value="CO3">CO3 (Heaps & Sets)</option>
            <option value="CO4">CO4 (Graphs & Paths)</option>
            <option value="CO5">CO5 (Advanced Trees & Hash)</option>
            <option value="CO6">CO6 (Advanced Heuristics)</option>
          </select>
        </div>

        {/* 4. Knowledge Level (Bloom) */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Knowledge Level
          </label>
          <select
            value={filters.knowledgeLevel}
            onChange={(e) => onFilterChange({ knowledgeLevel: e.target.value })}
            className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="all">All Bloom Levels</option>
            <option value="K1">K1 Remember</option>
            <option value="K2">K2 Understand</option>
            <option value="K3">K3 Apply</option>
            <option value="K4">K4 Analyze</option>
            <option value="K5">K5 Evaluate</option>
            <option value="K6">K6 Create</option>
          </select>
        </div>

        {/* 5. Question Type */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Question Type
          </label>
          <select
            value={filters.type}
            onChange={(e) => onFilterChange({ type: e.target.value })}
            className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="all">All Types</option>
            <option value="MCQ">MCQ (Multiple Choice)</option>
            <option value="Short Answer">Short Answer (2–4 Marks)</option>
            <option value="Descriptive">Descriptive (8–16 Marks)</option>
            <option value="Code Analysis">Code Analysis</option>
            <option value="Numerical Problem">Numerical Problem</option>
          </select>
        </div>

        {/* 6. Status */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Status (Lifecycle)
          </label>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange({ status: e.target.value })}
            className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="all">All Statuses</option>
            <option value="Draft">Draft</option>
            <option value="Generated">Generated (AI Inferred)</option>
            <option value="Reviewed">Reviewed</option>
            <option value="Approved">Approved (Test-Ready)</option>
            <option value="Retired">Retired</option>
          </select>
        </div>
      </div>

      {/* Filter status summary & reset row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-500">
        <div className="flex items-center gap-3">
          <span>
            Showing <strong>{totalFilteredCount}</strong> of <strong>{totalCount}</strong> questions
          </span>
          {isAnyFilterActive && (
            <button
              type="button"
              onClick={onResetFilters}
              className="text-indigo-600 hover:text-indigo-800 font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Toggle: Only Approved for Tests */}
        <label className="inline-flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.onlyApprovedForTests}
            onChange={(e) => onFilterChange({ onlyApprovedForTests: e.target.checked })}
            className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5 cursor-pointer"
          />
          <span className="text-xs font-bold text-emerald-800 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Show Only Test-Ready (Approved) Questions</span>
          </span>
        </label>
      </div>
    </div>
  );
};
