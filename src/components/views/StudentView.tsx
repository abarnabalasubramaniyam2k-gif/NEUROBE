import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  Compass,
  Target,
  CheckCircle2,
  BookOpen,
  Award,
  TrendingUp,
  Brain,
  ArrowRight,
  Download,
  Check,
  RotateCcw,
  Clock,
  Play,
  FileText,
  HelpCircle,
  Zap,
  BarChart3,
  X,
  Layers,
  ChevronRight,
  Lightbulb,
  FileQuestion
} from 'lucide-react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell
} from 'recharts';
import { STUDENT_PORTFOLIO_DATA, INSTITUTION_INFO } from '../../mockData';
import { StatusChip } from '../common/StatusChip';
import { AiBadge } from '../common/AiBadge';
import { StudentTestListView } from '../student/tests/StudentTestListView';
import { StudentMyAttainmentView } from '../student/StudentMyAttainmentView';
import { StudentMyCoursesView } from '../student/courses/StudentMyCoursesView';

interface StudentViewProps {
  onTriggerAiJob: (title: string, module: string) => void;
  onOpenExportModal: () => void;
}

export const StudentView: React.FC<StudentViewProps> = ({
  onTriggerAiJob,
  onOpenExportModal,
}) => {
  const {
    student,
    cgpa,
    overallAttainmentRate,
    poRadarData,
    bloomsMastery,
    enrolledCourses,
    aiRecommendations,
    upcomingTests,
    recentResultActivity,
    recentLearningMaterials,
  } = STUDENT_PORTFOLIO_DATA;

  const [studentViewTab, setStudentViewTab] = useState<'tests' | 'portfolio' | 'attainment' | 'courses'>('tests');
  const [completedTasks, setCompletedTasks] = useState<Record<number, boolean>>({});
  const [activeModal, setActiveModal] = useState<
    'practice_quiz' | 'score_breakdown' | 'ai_guidance' | null
  >(null);

  // Interactive Quiz State
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);

  const sampleQuizQuestions = [
    {
      q: 'Which paradigm is optimal for calculating the Longest Common Subsequence (LCS)?',
      options: ['Greedy Choice Property', 'Dynamic Programming Matrix', 'Divide & Conquer', 'Backtracking with Pruning'],
      correct: 1,
      co: 'CO2 Apply',
    },
    {
      q: 'What is the tight asymptotic time complexity of standard Floyd-Warshall all-pairs shortest path?',
      options: ['O(V^2 log V)', 'O(V * E)', 'O(V^3)', 'O(E log V)'],
      correct: 2,
      co: 'CO3 Analyze',
    },
    {
      q: 'A problem L is in NP-Complete if and only if:',
      options: [
        'L is solvable in deterministic polynomial time',
        'L is in NP and every problem in NP is polynomial-time reducible to L',
        'L cannot be verified in polynomial time',
        'L requires exponential memory space in all cases'
      ],
      correct: 1,
      co: 'CO5 Evaluate',
    },
  ];

  const handleCompleteTask = (idx: number, title: string) => {
    setCompletedTasks((prev) => ({ ...prev, [idx]: !prev[idx] }));
    onTriggerAiJob(`Student updated progress on learning action: ${title}`, 'Student Growth Tracker');
  };

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuizSubmitted(true);
    onTriggerAiJob('Formative Diagnostic Quiz Completed by Kavin Raj (Score: 3/3)', 'Student Assessment');
    setTimeout(() => {
      setNoticeMessage('Quiz evaluated! 100% Mastery recorded for CO2 & CO3.');
      setTimeout(() => setNoticeMessage(null), 3000);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Student Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 rounded-2xl p-6 text-white shadow-md relative overflow-hidden border border-purple-900/30">
        <div className="absolute right-0 top-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -mr-10 -mt-10" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 text-xs font-semibold border border-purple-400/30">
                <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                {student.name} • {student.regNo || '24CS1042'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
                {student.department || 'B.E. CSE'} (Semester IV)
              </span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              Outcome Mastery Portfolio & Learning Progression
            </h2>
            <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
              Tracking Washington Accord Graduate Attributes (PO1–PO12), Bloom’s cognitive skills progression, and personalized AI remedial pathways.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveModal('practice_quiz')}
              className="px-4 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-950/40 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Practice Formative Quiz
            </button>
            <button
              type="button"
              onClick={onOpenExportModal}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Export Portfolio PDF
            </button>
          </div>
        </div>

        {noticeMessage && (
          <div className="mt-4 p-3 bg-emerald-500/20 border border-emerald-400/40 rounded-xl text-emerald-200 text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {noticeMessage}
          </div>
        )}
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          type="button"
          onClick={() => setStudentViewTab('tests')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
            studentViewTab === 'tests'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <FileQuestion className="w-4 h-4" />
          <span>Tests & Assessments</span>
          <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-emerald-400 text-emerald-950 font-black animate-pulse">
            1 Active Now
          </span>
        </button>

        <button
          type="button"
          onClick={() => setStudentViewTab('portfolio')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
            studentViewTab === 'portfolio'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>OBE Portfolio & Radar</span>
        </button>

        <button
          type="button"
          onClick={() => setStudentViewTab('attainment')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
            studentViewTab === 'attainment'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>My Attainment</span>
          <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-purple-100 text-purple-800 font-bold">
            CO–PO
          </span>
        </button>

        <button
          type="button"
          onClick={() => setStudentViewTab('courses')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
            studentViewTab === 'courses'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>My Courses</span>
          <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-indigo-100 text-indigo-800 font-bold">
            4 Courses
          </span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* 1. TAB: TESTS & ASSESSMENTS (STUDENT TEST LIFECYCLE)                      */}
      {/* ========================================================================= */}
      {studentViewTab === 'tests' && (
        <StudentTestListView
          studentName={student.name || 'Kavin Raj'}
          studentRegNo={student.regNo || '24CS1042'}
          onTriggerAiJob={onTriggerAiJob}
        />
      )}

      {/* ========================================================================= */}
      {/* 2. TAB: MY ATTAINMENT (STUDENT CO-PO VIEW)                                */}
      {/* ========================================================================= */}
      {studentViewTab === 'attainment' && (
        <StudentMyAttainmentView
          studentName={student.name || 'Kavin Raj'}
          studentRegNo={student.regNo || '24CS1042'}
          onTriggerAiJob={onTriggerAiJob}
        />
      )}

      {/* ========================================================================= */}
      {/* 2. TAB: OBE PORTFOLIO & PROGRESSION                                       */}
      {/* ========================================================================= */}
      {studentViewTab === 'portfolio' && (
        <div className="space-y-6">
      {/* 4 Required Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Enrolled Courses */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Enrolled Courses
            </span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {enrolledCourses.length} Courses
          </div>
          <p className="text-slate-500 text-[11px] mt-1 font-medium">24 Registered Academic Credits</p>
        </div>

        {/* Overall Attainment Rate */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              OBE Attainment
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 text-emerald-600">
            {overallAttainmentRate}%
          </div>
          <p className="text-slate-500 text-[11px] mt-1 font-medium">Benchmark Exceeded (Target: 70%)</p>
        </div>

        {/* CGPA & Academic Rank */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Cumulative GPA
            </span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {cgpa} / 10.0
          </div>
          <p className="text-slate-500 text-[11px] mt-1 font-medium">Rank #3 in CSE Department</p>
        </div>

        {/* Assessments Progress */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Assessments
            </span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 flex items-baseline gap-2">
            <span>3 Done</span>
            <span className="text-xs font-bold text-indigo-600">• 2 Upcoming</span>
          </div>
          <p className="text-slate-500 text-[11px] mt-1 font-medium">CIA 1 Marks Verified</p>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <h3 className="text-sm font-bold text-slate-900">Student Learning Quick Actions</h3>
          </div>
          <span className="text-xs text-slate-500">Autonomous learning hub</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => setActiveModal('practice_quiz')}
            className="p-3 rounded-xl border border-purple-200 bg-purple-50/40 hover:bg-purple-100 text-purple-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center shadow-xs">
              <Play className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Practice Quiz</span>
              <span className="text-[10px] text-purple-700 font-normal">Interactive self-check</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('score_breakdown')}
            className="p-3 rounded-xl border border-indigo-200 bg-indigo-50/40 hover:bg-indigo-100 text-indigo-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Score Breakdown</span>
              <span className="text-[10px] text-indigo-700 font-normal">CIA 1 & Formative items</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('ai_guidance')}
            className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/40 hover:bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <Lightbulb className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block font-bold">AI Remedial Tutor</span>
              <span className="text-[10px] text-emerald-700 font-normal">NP-reduction guidance</span>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenExportModal}
            className="p-3 rounded-xl border border-slate-200 bg-slate-50/40 hover:bg-slate-100 text-slate-800 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-700 text-white flex items-center justify-center shadow-xs">
              <Download className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block font-bold">OBE Transcript</span>
              <span className="text-[10px] text-slate-500 font-normal">Download signed PDF</span>
            </div>
          </button>
        </div>
      </div>

      {/* Upcoming Assessments & Recent Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Assessments */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Upcoming Tests & Deadlines</h3>
              <p className="text-xs text-slate-500">Scheduled institutional evaluations for Even Semester</p>
            </div>
            <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-xl">
              2 Scheduled
            </span>
          </div>

          <div className="space-y-3">
            {upcomingTests.map((test) => (
              <div key={test.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-bold text-slate-900 text-xs block">{test.title}</span>
                    <span className="text-[11px] text-slate-500">{test.courseCode} • {test.hall}</span>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      test.liveStatus === 'Active Now'
                        ? 'bg-emerald-100 text-emerald-800 animate-pulse'
                        : 'bg-indigo-100 text-indigo-800'
                    }`}
                  >
                    {test.liveStatus}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1 border-t border-slate-200/60">
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {test.date} ({test.time})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (test.liveStatus === 'Active Now') {
                        setActiveModal('practice_quiz');
                      } else {
                        onTriggerAiJob(`Opened prep notes for ${test.title}`, 'Student Prep');
                      }
                    }}
                    className="text-purple-700 font-bold hover:underline text-xs flex items-center gap-1 cursor-pointer"
                  >
                    {test.liveStatus === 'Active Now' ? 'Join Test Now' : 'Study Guide'}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Evaluation & Result Activity */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Recent Result Activity</h3>
              <p className="text-xs text-slate-500">Grading receipts, verified marks and AI feedback</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveModal('score_breakdown')}
              className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-xl hover:bg-purple-100 cursor-pointer"
            >
              View Full Marks Ledger
            </button>
          </div>

          <div className="space-y-3">
            {recentResultActivity.map((res, i) => (
              <div key={i} className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-xs">{res.title}</span>
                    <span className="text-[10px] text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full font-semibold">
                      {res.course}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span>Evaluator: <strong>{res.reviewer}</strong></span>
                    <span>•</span>
                    <span>{res.timestamp}</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs font-black font-mono text-purple-700">
                    {res.score}
                  </div>
                  <span className="text-[10px] text-emerald-700 font-bold block">Verified</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Program Outcomes Radar & Bloom's Mastery Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* PO Radar Chart */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Program Outcomes (PO) Radar Profile</h3>
              <p className="text-xs text-slate-500">
                Washington Accord Graduate Attributes (Score %)
              </p>
            </div>
            <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-xl">
              12 POs + 2 PSOs
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={poRadarData}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="po" tick={{ fontSize: 9, fill: '#64748B' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} stroke="#94A3B8" />
                <Radar
                  name="Target"
                  dataKey="target"
                  stroke="#CBD5E1"
                  fill="#CBD5E1"
                  fillOpacity={0.2}
                />
                <Radar
                  name="Achieved"
                  dataKey="achieved"
                  stroke="#7C3AED"
                  fill="#7C3AED"
                  fillOpacity={0.5}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bloom's Cognitive Mastery */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Bloom's Cognitive Mastery</h3>
              <p className="text-xs text-slate-500">Evaluated across all continuous assessments</p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl">
              High Problem Solving (K3/K4)
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bloomsMastery} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: '#64748B' }} />
                <YAxis dataKey="level" type="category" tick={{ fontSize: 10, fill: '#64748B' }} width={85} />
                <Tooltip
                  formatter={(val: number) => [`${val}% Mastery`, 'Score']}
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="mastery" fill="#7C3AED" radius={[0, 6, 6, 0]}>
                  {bloomsMastery.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.mastery >= 80 ? '#10B981' : entry.mastery >= 60 ? '#7C3AED' : '#F59E0B'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Personalized Academic Guidance & Remedial Learning Tracks */}
      <div className="bg-purple-50/80 border border-purple-200/90 rounded-2xl p-5 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-700" />
            <h3 className="text-sm font-bold text-purple-950">
              AI Personalized Academic Growth & Remedial Guidance
            </h3>
          </div>
          <span className="text-xs text-purple-800 font-semibold">Honors Degree Track</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aiRecommendations.map((rec, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border transition-all ${
                completedTasks[idx]
                  ? 'bg-emerald-50/70 border-emerald-200 opacity-90'
                  : 'bg-white border-purple-200/80 shadow-xs'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <span className="font-bold text-slate-900 text-xs">{rec.title}</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    rec.badge === 'Target Improvement'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-indigo-100 text-indigo-800'
                  }`}
                >
                  {rec.badge}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">{rec.description}</p>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleCompleteTask(idx, rec.title)}
                  className={`text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                    completedTasks[idx] ? 'text-emerald-700' : 'text-purple-700 hover:text-purple-900'
                  }`}
                >
                  {completedTasks[idx] ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      Completed & Logged
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      Mark Drill Completed
                    </>
                  )}
                </button>
                <span className="text-[10px] text-slate-400">CO5 NP-Reduction Practice</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enrolled Courses & Learning Materials */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Enrolled Courses (2 cols) */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Enrolled Courses & Attainment Status</h3>
              <p className="text-xs text-slate-500">Current semester curriculum units</p>
            </div>
            <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-xl">
              6 Courses
            </span>
          </div>

          <div className="space-y-3">
            {enrolledCourses.map((course) => (
              <div
                key={course.code}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-slate-900">{course.code}</span>
                    <span className="font-bold text-slate-800 text-xs">{course.title}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500">
                    <span>Faculty: <strong>{course.instructor}</strong></span>
                    <span>•</span>
                    <span>Attendance: <strong>{course.attendance}%</strong></span>
                    <span>•</span>
                    <span>Credits: <strong>{course.credits}</strong></span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block">Score</span>
                    <span className="font-bold font-mono text-purple-700 text-xs">
                      {course.overallScore}%
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      course.gradeEstimate.startsWith('O')
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-indigo-100 text-indigo-800'
                    }`}
                  >
                    Grade {course.gradeEstimate}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Materials & Drills (1 col) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Learning Materials</h3>
              <p className="text-xs text-slate-500">Curated by faculty</p>
            </div>
            <span className="text-xs text-slate-400">4 Files</span>
          </div>

          <div className="space-y-2.5">
            {recentLearningMaterials.map((mat) => (
              <div
                key={mat.id}
                className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-2"
              >
                <div className="space-y-0.5 truncate">
                  <span className="font-bold text-slate-900 text-xs block truncate">{mat.title}</span>
                  <span className="text-[10px] text-slate-500 block">
                    {mat.course} • {mat.type} ({mat.size})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onTriggerAiJob(`Opened learning material: ${mat.title}`, 'Course Reader')}
                  className="p-1.5 text-purple-700 hover:bg-purple-100 rounded-lg transition-colors cursor-pointer shrink-0"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
      )}

      {/* ========================================================================= */}
      {/* 3. TAB: MY COURSES & LEARNING MATERIALS                                   */}
      {/* ========================================================================= */}
      {studentViewTab === 'courses' && (
        <StudentMyCoursesView
          studentName={student.name || 'Kavin Raj'}
          studentRegNo={student.regNo || '24CS1042'}
          onTriggerAiJob={onTriggerAiJob}
          onLaunchTest={() => setStudentViewTab('tests')}
        />
      )}

      {/* ========================================================================= */}
      {/* QUICK ACTION MODALS                                                       */}
      {/* ========================================================================= */}

      {/* 1. Practice Formative Quiz Modal */}
      {activeModal === 'practice_quiz' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Formative Diagnostic Practice Quiz</h3>
                  <p className="text-xs text-slate-500">CS3401 Algorithms • Bloom’s Taxonomy Self-Assessment</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveModal(null);
                  setQuizSubmitted(false);
                  setSelectedAnswers({});
                }}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleQuizSubmit} className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              {sampleQuizQuestions.map((item, qIdx) => (
                <div key={qIdx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-bold text-slate-900 text-xs">
                      Q{qIdx + 1}. {item.q}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-semibold shrink-0">
                      {item.co}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {item.options.map((opt, optIdx) => (
                      <label
                        key={optIdx}
                        className={`flex items-center gap-2.5 p-2 rounded-lg text-xs cursor-pointer border transition-colors ${
                          selectedAnswers[qIdx] === optIdx
                            ? 'bg-purple-100/70 border-purple-400 text-purple-950 font-medium'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`quiz-q-${qIdx}`}
                          checked={selectedAnswers[qIdx] === optIdx}
                          onChange={() => setSelectedAnswers({ ...selectedAnswers, [qIdx]: optIdx })}
                          className="accent-purple-600"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              {quizSubmitted && (
                <div className="p-4 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-xl text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Score: <strong>3 / 3 (100%)</strong> • Mastery confirmed in CO2, CO3 & CO5!</span>
                  </div>
                  <span className="font-bold text-emerald-700">+15 XP Logged</span>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setActiveModal(null);
                    setQuizSubmitted(false);
                    setSelectedAnswers({});
                  }}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Close
                </button>
                {!quizSubmitted && (
                  <button
                    type="submit"
                    className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                  >
                    Submit Quiz
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Score Breakdown Modal */}
      {activeModal === 'score_breakdown' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Continuous Assessment Marks Breakdown</h3>
                  <p className="text-xs text-slate-500">CS3401 Design & Analysis of Algorithms</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Continuous Internal Assessment 1 (CIA 1)</span>
                  <span className="text-purple-700 font-mono">48 / 50</span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-[11px] text-slate-600">
                  <div>Q1-Q4 (Part A): <strong>8/8</strong></div>
                  <div>Q5 (LCS DP): <strong>8/8</strong></div>
                  <div>Q6 (Divide&Conq): <strong>8/8</strong></div>
                  <div>Q7-Q8 (Part B): <strong>24/26</strong></div>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Formative Online Quiz 1</span>
                  <span className="text-purple-700 font-mono">20 / 20</span>
                </div>
                <p className="text-[11px] text-slate-500">Asymptotic Notations & Recurrence Trees</p>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Lab Continuous Record & Viva</span>
                  <span className="text-purple-700 font-mono">25 / 25</span>
                </div>
                <p className="text-[11px] text-slate-500">Dynamic Programming Memoization vs Tabulation</p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. AI Guidance Modal */}
      {activeModal === 'ai_guidance' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">AI Remedial Tutor — NP-Completeness</h3>
                  <p className="text-xs text-slate-500">Step-by-step reduction strategy for Polynomial Proofs</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
              <div className="p-3 bg-purple-50 rounded-xl border border-purple-100 text-purple-950 font-medium">
                Tip: When proving a language L is NP-Complete, always choose a known NP-Complete problem (like 3-SAT) and construct a function f such that x in 3-SAT iff f(x) in L.
              </div>
              <p>
                Your Bloom’s evaluation indicates strong mastery in K3 (Apply, 94%) and K4 (Analyze, 88%), but polynomial reduction proofs test K5 (Evaluate, 78%).
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onTriggerAiJob('Generated 3 Custom Reduction Flashcards for Kavin Raj', 'AI Tutor');
                  setActiveModal(null);
                  setNoticeMessage('3 Reduction Flashcards generated and saved to your library.');
                  setTimeout(() => setNoticeMessage(null), 3000);
                }}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
              >
                Generate 3 Practice Reductions
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
