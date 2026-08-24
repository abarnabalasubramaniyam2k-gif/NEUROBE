import React, { useState } from 'react';
import {
  Award,
  Users,
  CheckCircle2,
  TrendingUp,
  BarChart3,
  BrainCircuit,
  Search,
  Filter,
  Download,
  Eye,
  FileCheck,
  Sparkles,
  ArrowUpDown,
  ChevronRight,
  ShieldCheck,
  BookOpen,
  Calendar,
  Layers,
  ChevronDown
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend
} from 'recharts';
import { MOCK_FINALIZED_MCQ_RESULTS } from './mockMcqResultsData';
import { FinalizedMcqTestResult, StudentAttemptSummary } from './mcqResultsTypes';
import { StudentAttemptDetailModal } from './StudentAttemptDetailModal';

interface InstructorMcqResultsViewProps {
  onTriggerAiJob?: (title: string, module: string) => void;
  onOpenExportModal?: () => void;
  initialTestId?: string;
}

export const InstructorMcqResultsView: React.FC<InstructorMcqResultsViewProps> = ({
  onTriggerAiJob,
  onOpenExportModal,
  initialTestId = 'test_mcq_001',
}) => {
  const [selectedTestId, setSelectedTestId] = useState<string>(initialTestId);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Submitted' | 'In-Progress' | 'Not Attempted' | 'Absent'>('All');
  const [sortField, setSortField] = useState<'score' | 'regNo' | 'name' | 'time'>('score');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedAttemptForModal, setSelectedAttemptForModal] = useState<StudentAttemptSummary | null>(null);

  const finalizedTests = Object.values(MOCK_FINALIZED_MCQ_RESULTS);
  const currentTest: FinalizedMcqTestResult =
    MOCK_FINALIZED_MCQ_RESULTS[selectedTestId] || finalizedTests[0];

  // Filter and sort students
  const filteredStudents = currentTest.studentResults.filter((st) => {
    const matchesSearch =
      st.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.studentRegNo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || st.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    let result = 0;
    if (sortField === 'score') {
      result = b.score - a.score;
    } else if (sortField === 'regNo') {
      result = a.studentRegNo.localeCompare(b.studentRegNo);
    } else if (sortField === 'name') {
      result = a.studentName.localeCompare(b.studentName);
    } else if (sortField === 'time') {
      result = (b.timeTakenSeconds || 0) - (a.timeTakenSeconds || 0);
    }
    return sortOrder === 'asc' ? -result : result;
  });

  const toggleSort = (field: 'score' | 'regNo' | 'name' | 'time') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const handleExportResults = () => {
    onTriggerAiJob?.(
      `Exported official result ledger & Bloom's OBE matrix for "${currentTest.testName}" (${currentTest.version})`,
      'Assessment Evaluation'
    );
    if (onOpenExportModal) {
      onOpenExportModal();
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* 1. TOP HEADER & FINALIZED TEST VERSION SELECTOR */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-indigo-50 text-indigo-700 border border-indigo-200/80 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                MCQ Assessment Results & Attainment Ledger
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                {currentTest.version}
              </span>
            </div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              {currentTest.testName}
            </h2>
            <p className="text-xs text-slate-500">
              Course: <strong>{currentTest.courseCode} — {currentTest.courseTitle}</strong> • {currentTest.batch} • Finalized on {currentTest.finalizedAt}
            </p>
          </div>

          {/* Test Selector Dropdown */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <label className="block text-[10px] uppercase font-extrabold text-slate-400 mb-1">
                Select Finalized Test
              </label>
              <select
                value={selectedTestId}
                onChange={(e) => setSelectedTestId(e.target.value)}
                className="bg-slate-50 border border-slate-300 text-slate-900 text-xs font-bold rounded-xl px-3 py-2 pr-8 focus:ring-2 focus:ring-indigo-500 focus:outline-none cursor-pointer appearance-none"
              >
                {finalizedTests.map((t) => (
                  <option key={t.testId} value={t.testId}>
                    {t.testCode} — {t.testName} ({t.version})
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 bottom-2.5 pointer-events-none" />
            </div>

            <div className="pt-4 sm:pt-0">
              <button
                type="button"
                onClick={handleExportResults}
                className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Export Results</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. TEST SUMMARY METRIC CARDS (5 REQUIRED METRICS)                         */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {/* Metric 1: Students (Total Enrolled) */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Students
            </span>
            <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {currentTest.summary.students}
          </div>
          <p className="text-[11px] text-slate-500 font-medium">Total Enrolled Cohort</p>
        </div>

        {/* Metric 2: Attempted */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Attempted
            </span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Eye className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {currentTest.summary.attempted}
          </div>
          <p className="text-[11px] text-blue-700 font-bold">
            {((currentTest.summary.attempted / currentTest.summary.students) * 100).toFixed(1)}% Participation
          </p>
        </div>

        {/* Metric 3: Submitted */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Submitted
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {currentTest.summary.submitted}
          </div>
          <p className="text-[11px] text-emerald-700 font-bold">
            100% Auto-Evaluated
          </p>
        </div>

        {/* Metric 4: Average Score */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Average Score
            </span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-purple-700">
            {currentTest.summary.averageScore.toFixed(1)}
            <span className="text-xs text-slate-400 font-normal"> / {currentTest.summary.totalMarks}</span>
          </div>
          <p className="text-[11px] text-purple-800 font-bold">
            {currentTest.summary.averagePercentage.toFixed(1)}% Attainment
          </p>
        </div>

        {/* Metric 5: Highest Score */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Highest Score
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-700">
            {currentTest.summary.highestScore}
            <span className="text-xs text-slate-400 font-normal"> / {currentTest.summary.totalMarks}</span>
          </div>
          <p className="text-[11px] text-emerald-700 font-bold">
            Pass Rate: {currentTest.summary.passPercentage}%
          </p>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. CHARTS ROW: SCORE DISTRIBUTION & KNOWLEDGE LEVEL ANALYSIS             */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Score Distribution Chart */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-black text-slate-900 tracking-tight flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-indigo-600" />
                Score Distribution Chart
              </h3>
              <p className="text-xs text-slate-500">
                Cohort marks quartile spread ({currentTest.summary.submitted} submitted scripts)
              </p>
            </div>
            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
              Max {currentTest.summary.totalMarks} Marks
            </span>
          </div>

          {/* Recharts Bar Chart */}
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={currentTest.scoreDistribution}
                margin={{ top: 10, right: 10, left: -20, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis
                  dataKey="scoreRangeText"
                  tick={{ fontSize: 11, fill: '#64748B', fontWeight: 600 }}
                  axisLine={{ stroke: '#CBD5E1' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs space-y-1">
                          <div className="font-bold text-indigo-300">{data.range}</div>
                          <div className="flex justify-between gap-4">
                            <span className="text-slate-300">Students:</span>
                            <span className="font-black text-emerald-400">{data.count} ({data.percentage}%)</span>
                          </div>
                          <div className="text-[10px] text-slate-400">
                            Score Band: {data.minScore} to {data.maxScore} Marks
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {currentTest.scoreDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Distribution Legend Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 border-t border-slate-100">
            {currentTest.scoreDistribution.map((bin) => (
              <div
                key={bin.range}
                className="p-2 bg-slate-50 rounded-xl border border-slate-100 text-center space-y-0.5"
              >
                <div className="flex items-center justify-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: bin.color }}
                  />
                  <span className="text-[11px] font-bold text-slate-800">{bin.scoreRangeText}</span>
                </div>
                <div className="text-xs font-black text-slate-900">
                  {bin.count} <span className="text-[10px] font-normal text-slate-500">({bin.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Knowledge Level Analysis */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-black text-slate-900 tracking-tight flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-purple-600" />
                Knowledge Level Analysis
              </h3>
              <p className="text-xs text-slate-500">
                Bloom's taxonomy cognitive performance across class cohort
              </p>
            </div>
            <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-100">
              OBE Alignment
            </span>
          </div>

          {/* Knowledge Level Table & Progress Bars */}
          <div className="space-y-3.5">
            {currentTest.knowledgeAnalysis.map((item) => {
              const isHigh = item.averagePerformance >= 80;
              const isMedium = item.averagePerformance >= 70 && item.averagePerformance < 80;
              return (
                <div
                  key={item.level}
                  className="p-3.5 bg-slate-50/70 rounded-2xl border border-slate-200/80 space-y-2 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md text-xs font-black bg-purple-600 text-white shadow-2xs">
                          {item.levelShort}
                        </span>
                        <span className="text-xs font-bold text-slate-900">{item.level}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                        {item.description}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-sm font-black text-slate-900">
                        {item.averagePerformance.toFixed(1)}%
                      </div>
                      <div className="text-[10px] text-slate-500 font-medium">
                        {item.questions} Questions ({item.totalMarksAllocated} M)
                      </div>
                    </div>
                  </div>

                  {/* Visual Attainment Progress Bar */}
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isHigh
                          ? 'bg-emerald-500'
                          : isMedium
                          ? 'bg-blue-500'
                          : 'bg-amber-500'
                      }`}
                      style={{ width: `${item.averagePerformance}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-medium pt-0.5">
                    <span>
                      Avg Marks: <strong className="text-slate-700">{item.averageMarksObtained.toFixed(2)}</strong> / {item.totalMarksAllocated}
                    </span>
                    <span
                      className={`font-bold ${
                        isHigh ? 'text-emerald-700' : isMedium ? 'text-blue-700' : 'text-amber-700'
                      }`}
                    >
                      {item.statusText || 'Attained'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. STUDENT RESULTS TABLE (WITH ATTEMPT DETAIL CLICK)                     */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-600" />
              Student Results Table
            </h3>
            <p className="text-xs text-slate-500">
              Showing {sortedStudents.length} candidate attempts. Click on any student row to view full attempt details and answer key comparison.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search register number or name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-56 font-medium"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Submitted">Submitted ({currentTest.studentResults.filter(s => s.status === 'Submitted').length})</option>
              <option value="In-Progress">In-Progress ({currentTest.studentResults.filter(s => s.status === 'In-Progress').length})</option>
              <option value="Not Attempted">Not Attempted ({currentTest.studentResults.filter(s => s.status === 'Not Attempted').length})</option>
              <option value="Absent">Absent ({currentTest.studentResults.filter(s => s.status === 'Absent').length})</option>
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-700 font-black uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th
                  onClick={() => toggleSort('regNo')}
                  className="py-3.5 px-4 cursor-pointer hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    <span>Register Number</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th
                  onClick={() => toggleSort('name')}
                  className="py-3.5 px-4 cursor-pointer hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    <span>Student Name</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th
                  onClick={() => toggleSort('score')}
                  className="py-3.5 px-4 cursor-pointer hover:bg-slate-100 transition-colors text-right"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Score</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-3.5 px-4 text-right">Percentage</th>
                <th className="py-3.5 px-4">Status</th>
                <th
                  onClick={() => toggleSort('time')}
                  className="py-3.5 px-4 cursor-pointer hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    <span>Submitted At</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-3.5 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70">
              {sortedStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500 font-medium">
                    No student results match the current search filter.
                  </td>
                </tr>
              ) : (
                sortedStudents.map((student) => {
                  const isSubmitted = student.status === 'Submitted';
                  const isHighScorer = student.percentage >= 80;

                  return (
                    <tr
                      key={student.studentRegNo}
                      onClick={() => setSelectedAttemptForModal(student)}
                      className="hover:bg-indigo-50/40 cursor-pointer transition-colors group"
                    >
                      {/* Register Number */}
                      <td className="py-3 px-4 font-mono font-bold text-slate-900 group-hover:text-indigo-700">
                        {student.studentRegNo}
                      </td>

                      {/* Student Name */}
                      <td className="py-3 px-4 font-semibold text-slate-900">
                        <div className="flex items-center gap-2">
                          <span>{student.studentName}</span>
                          {student.studentRegNo === '24CS1042' && (
                            <span className="px-1.5 py-0.2 rounded-full text-[9px] font-black bg-purple-100 text-purple-900 border border-purple-200">
                              Logged-in Student
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Score */}
                      <td className="py-3 px-4 text-right font-black text-slate-900">
                        {isSubmitted ? (
                          <span className={isHighScorer ? 'text-emerald-700 font-black' : 'text-slate-800'}>
                            {student.score} <span className="text-slate-400 font-normal">/ {student.maxScore}</span>
                          </span>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>

                      {/* Percentage */}
                      <td className="py-3 px-4 text-right font-bold">
                        {isSubmitted ? (
                          <span
                            className={`px-2 py-0.5 rounded-lg text-xs font-black ${
                              isHighScorer
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : student.percentage >= 60
                                ? 'bg-blue-50 text-blue-800 border border-blue-200'
                                : 'bg-amber-50 text-amber-800 border border-amber-200'
                            }`}
                          >
                            {student.percentage.toFixed(1)}%
                          </span>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-black ${
                            student.status === 'Submitted'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              : student.status === 'In-Progress'
                              ? 'bg-blue-100 text-blue-800 border border-blue-200 animate-pulse'
                              : student.status === 'Not Attempted'
                              ? 'bg-amber-100 text-amber-800 border border-amber-200'
                              : 'bg-rose-100 text-rose-800 border border-rose-200'
                          }`}
                        >
                          {student.status}
                        </span>
                      </td>

                      {/* Submitted At */}
                      <td className="py-3 px-4 text-slate-600 font-medium text-[11px]">
                        {student.submittedAt}
                      </td>

                      {/* Action Button */}
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedAttemptForModal(student);
                          }}
                          className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white rounded-lg font-bold text-xs transition-colors cursor-pointer inline-flex items-center gap-1"
                        >
                          <span>Attempt Detail</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. STUDENT ATTEMPT DETAIL MODAL                                           */}
      {/* ========================================================================= */}
      {selectedAttemptForModal && (
        <StudentAttemptDetailModal
          isOpen={true}
          onClose={() => setSelectedAttemptForModal(null)}
          attempt={selectedAttemptForModal}
          testName={currentTest.testName}
          testCode={currentTest.testCode}
          courseCode={currentTest.courseCode}
          version={currentTest.version}
        />
      )}
    </div>
  );
};
