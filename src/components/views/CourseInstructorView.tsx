import React, { useState } from 'react';
import {
  ListTodo,
  ScanLine,
  Calculator,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  Eye,
  Edit2,
  Check,
  RotateCcw,
  BookOpen,
  ArrowRight,
  TrendingUp,
  Download,
  AlertCircle,
  Clock,
  UserCheck,
  X,
  UploadCloud,
  FileText,
  HelpCircle,
  Zap,
  Target,
  Plus,
  Play,
  CheckCheck,
  Award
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
import {
  INITIAL_QUESTIONS,
  STUDENT_MARKS_DATA,
  ATTAINMENT_SUMMARY,
  REMEDIATION_ACTIONS,
  INSTRUCTOR_DASHBOARD_DATA,
  INSTITUTION_INFO,
  USER_PROFILES
} from '../../mockData';
import { QuestionItem, StudentMarkRow, RemediationAction } from '../../types';
import { StatusChip } from '../common/StatusChip';
import { AiBadge } from '../common/AiBadge';
import { OcrInspectionModal } from './OcrInspectionModal';
import { RationaleModal } from '../common/RationaleModal';
import { InstructorMcqAssessmentModule } from '../coordinator/mcqAssessment/InstructorMcqAssessmentModule';
import { InstructorMcqResultsView } from '../coordinator/mcqAssessment/InstructorMcqResultsView';
import { AnswerSheetMarksExtractionView } from '../coordinator/marksExtraction/AnswerSheetMarksExtractionView';
import { InstructorCoPoAttainmentView } from '../instructor/attainment/InstructorCoPoAttainmentView';
import { McqAssessmentTest, McqTestStatus, TestScheduleConfig } from '../coordinator/mcqAssessment/mcqAssessmentTypes';
import { INITIAL_MCQ_TESTS } from '../coordinator/mcqAssessment/mockMcqAssessmentData';

interface CourseInstructorViewProps {
  onTriggerAiJob: (title: string, module: string) => void;
  onOpenExportModal: () => void;
  mcqTests?: McqAssessmentTest[];
  onUpdateScheduleAndActivate?: (
    testId: string,
    schedule: TestScheduleConfig,
    secureCode: string,
    activateNow: boolean
  ) => void;
  onUpdateTestStatus?: (testId: string, status: McqTestStatus) => void;
}

export const CourseInstructorView: React.FC<CourseInstructorViewProps> = ({
  onTriggerAiJob,
  onOpenExportModal,
  mcqTests: propsMcqTests,
  onUpdateScheduleAndActivate: propsOnUpdateScheduleAndActivate,
  onUpdateTestStatus: propsOnUpdateTestStatus,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'mcq_tests' | 'mcq_results' | 'ocr_marks' | 'blueprint' | 'attainment'>('overview');
  const [selectedResultTestId, setSelectedResultTestId] = useState<string>('test_mcq_001');
  const [localMcqTests, setLocalMcqTests] = useState<McqAssessmentTest[]>(INITIAL_MCQ_TESTS);

  const tests = propsMcqTests || localMcqTests;

  const handleUpdateScheduleAndActivate = (
    testId: string,
    schedule: TestScheduleConfig,
    secureCode: string,
    activateNow: boolean
  ) => {
    if (propsOnUpdateScheduleAndActivate) {
      propsOnUpdateScheduleAndActivate(testId, schedule, secureCode, activateNow);
    } else {
      setLocalMcqTests((prev) =>
        prev.map((t) =>
          t.id === testId
            ? {
                ...t,
                schedule,
                secureTestCode: secureCode,
                status: activateNow ? 'Active' : 'Scheduled',
                liveStats: activateNow
                  ? {
                      totalEnrolled: t.eligibleStudentsCount || 68,
                      inProgress: 52,
                      submitted: 12,
                      notStarted: 4,
                      averageScorePercentage: 74.2,
                      highestScore: 38,
                      lowestScore: 22,
                      startedAt: 'Just now',
                      timeRemainingMinutes: schedule.durationMinutes || 45,
                    }
                  : t.liveStats,
              }
            : t
        )
      );
    }
    setNoticeMessage(
      activateNow
        ? `Live MCQ Test Activated! Passcode: ${secureCode}. Proctoring session initiated.`
        : `Test schedule confirmed and published.`
    );
    setTimeout(() => setNoticeMessage(null), 4000);
    onTriggerAiJob(
      activateNow
        ? `Activated Live Assessment with Passcode "${secureCode}" for student batch`
        : `Updated schedule for test ID ${testId}`,
      'Assessment Engine'
    );
  };

  const handleUpdateTestStatus = (testId: string, status: McqTestStatus) => {
    if (propsOnUpdateTestStatus) {
      propsOnUpdateTestStatus(testId, status);
    } else {
      setLocalMcqTests((prev) =>
        prev.map((t) => (t.id === testId ? { ...t, status } : t))
      );
    }
    setNoticeMessage(`Test ${testId} status updated to "${status}".`);
    setTimeout(() => setNoticeMessage(null), 3000);
    onTriggerAiJob(`Instructor changed test ${testId} state to ${status}`, 'Assessment Operations');
  };

  const activeTest = tests.find((t) => t.status === 'Active');
  const [questions, setQuestions] = useState<QuestionItem[]>(INITIAL_QUESTIONS);
  const [studentMarks, setStudentMarks] = useState<StudentMarkRow[]>(STUDENT_MARKS_DATA);
  const [remediations, setRemediations] = useState<RemediationAction[]>(REMEDIATION_ACTIONS);
  const [verificationTasks, setVerificationTasks] = useState(INSTRUCTOR_DASHBOARD_DATA.verificationTasks);

  const [selectedStudentForOcr, setSelectedStudentForOcr] = useState<StudentMarkRow | null>(null);
  const [isOcrModalOpen, setIsOcrModalOpen] = useState(false);

  // Quick Action Modals
  const [activeModal, setActiveModal] = useState<
    'ingest_sheets' | 'create_test' | 'remedial_drill' | null
  >(null);

  const [ingestFileCount, setIngestFileCount] = useState(60);
  const [ingestProgress, setIngestProgress] = useState(false);
  const [newTestTitle, setNewTestTitle] = useState('');
  const [newTestType, setNewTestType] = useState('Online Quiz');
  const [newTestCos, setNewTestCos] = useState('CO2, CO3');
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);

  const handleOpenOcrModal = (row: StudentMarkRow) => {
    setSelectedStudentForOcr(row);
    setIsOcrModalOpen(true);
  };

  const handleSaveVerifiedMarks = (studentId: string, updatedMarks: Record<string, number>) => {
    setStudentMarks((prev) =>
      prev.map((row) => {
        if (row.id === studentId) {
          const total = Object.values(updatedMarks).reduce((a, b) => a + b, 0);
          return {
            ...row,
            marks: updatedMarks,
            total,
            status: 'Verified',
          };
        }
        return row;
      })
    );
    setNoticeMessage(`Marks for student verified and locked into internal assessment ledger.`);
    setTimeout(() => setNoticeMessage(null), 3000);
    onTriggerAiJob(`Verified OCR Extractions for ${studentId}`, 'Assessment Verification');
  };

  const handleVerifyTask = (taskId: string) => {
    setVerificationTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: 'Verified' } : t))
    );
    onTriggerAiJob(`Instructor Priya Selvam verified mark ambiguity on task ${taskId}`, 'OCR Human Review');
  };

  const handleIngestSheets = (e: React.FormEvent) => {
    e.preventDefault();
    setIngestProgress(true);
    onTriggerAiJob(`Batch OCR parsing initiated for ${ingestFileCount} student answer booklets`, 'Computer Vision OCR');
    setTimeout(() => {
      setIngestProgress(false);
      setActiveModal(null);
      setNoticeMessage(`OCR parsed ${ingestFileCount} answer sheets. 42 ready for verification.`);
      setTimeout(() => setNoticeMessage(null), 3500);
    }, 1500);
  };

  const handleCreateTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestTitle) return;
    onTriggerAiJob(`Created test offering: ${newTestTitle} [Mapped to ${newTestCos}]`, 'Test Authoring');
    setActiveModal(null);
    setNoticeMessage(`Test "${newTestTitle}" scheduled and roster notified.`);
    setTimeout(() => setNoticeMessage(null), 3000);
    setNewTestTitle('');
  };

  const handleTriggerRemediation = (actionId: string, title: string) => {
    setRemediations((prev) =>
      prev.map((a) => (a.id === actionId ? { ...a, status: 'In Progress' } : a))
    );
    onTriggerAiJob(`Deployed AI Remediation Action: ${title}`, 'OBE Gap Closure');
  };

  return (
    <div className="space-y-6">
      {/* Instructor Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 rounded-2xl p-6 text-white shadow-md relative overflow-hidden border border-purple-900/30">
        <div className="absolute right-0 top-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -mr-10 -mt-10" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 text-xs font-semibold border border-purple-400/30">
                <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                Priya Selvam • Course Instructor
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
                CS3401 Design & Analysis of Algorithms (Sec A & B)
              </span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              Classroom Delivery, AI OCR Grading & Attainment Remediation
            </h2>
            <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
              Managing 124 students across two cohorts. Reviewing computer vision optical mark extractions for CIA 1, evaluating Bloom’s mastery, and bridging CO5 attainment gaps.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveModal('ingest_sheets')}
              className="px-4 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-950/40 flex items-center gap-2 transition-all cursor-pointer"
            >
              <ScanLine className="w-4 h-4" />
              Ingest Answer Sheets
            </button>
            <button
              type="button"
              onClick={onOpenExportModal}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Export Section Attainment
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

      {/* 4 Required Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Assigned Courses */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Assigned Courses
            </span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {INSTRUCTOR_DASHBOARD_DATA.assignedCoursesCount} Courses
          </div>
          <p className="text-slate-500 text-[11px] mt-1 font-medium">CS3401 Theory & CS3491 Lab</p>
        </div>

        {/* Enrolled Students */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Enrolled Students
            </span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {INSTRUCTOR_DASHBOARD_DATA.enrolledStudentsCount} Students
          </div>
          <p className="text-slate-500 text-[11px] mt-1 font-medium">62 in Sec A • 62 in Sec B</p>
        </div>

        {/* Scheduled Active Tests */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Active Tests
            </span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {INSTRUCTOR_DASHBOARD_DATA.scheduledActiveTestsCount} Active
          </div>
          <p className="text-slate-500 text-[11px] mt-1 font-medium">CIA 1, Formative Quiz 2, CIA 2</p>
        </div>

        {/* Pending Marks Verification */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              OCR Verification
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-600 flex items-baseline gap-2">
            <span>{INSTRUCTOR_DASHBOARD_DATA.pendingMarksVerificationCount}</span>
            <span className="text-xs font-bold text-slate-500">Booklets</span>
          </div>
          <p className="text-slate-500 text-[11px] mt-1 font-medium">Human-in-the-loop review</p>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <h3 className="text-sm font-bold text-slate-900">Instructor Quick Actions</h3>
          </div>
          <span className="text-xs text-slate-500">Assessment and evaluation shortcuts</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => setActiveModal('ingest_sheets')}
            className="p-3 rounded-xl border border-purple-200 bg-purple-50/40 hover:bg-purple-100 text-purple-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center shadow-xs">
              <ScanLine className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Ingest Answer Sheets</span>
              <span className="text-[10px] text-purple-700 font-normal">AI OCR Vision Scan</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('create_test')}
            className="p-3 rounded-xl border border-indigo-200 bg-indigo-50/40 hover:bg-indigo-100 text-indigo-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <Plus className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Create Test</span>
              <span className="text-[10px] text-indigo-700 font-normal">Quiz or CIA Assessment</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('ocr_marks')}
            className="p-3 rounded-xl border border-amber-200 bg-amber-50/40 hover:bg-amber-100 text-amber-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center shadow-xs">
              <CheckCheck className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Verify Marks</span>
              <span className="text-[10px] text-amber-700 font-normal">Human-in-the-loop grid</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('remedial_drill')}
            className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/40 hover:bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <Zap className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Remedial Drill</span>
              <span className="text-[10px] text-emerald-700 font-normal">Target CO5 gap</span>
            </div>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs for Deep Modules */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'overview'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Dashboard Overview
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('mcq_tests')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'mcq_tests'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>MCQ Assessments & Tests</span>
          {activeTest ? (
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-1" />
          ) : (
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-indigo-50 text-indigo-700 font-bold ml-1">
              {tests.length}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('mcq_results')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'mcq_results'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>MCQ Results & Analytics</span>
          <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-800 font-black ml-1">
            New
          </span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('ocr_marks')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'ocr_marks'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ScanLine className="w-3.5 h-3.5" />
          <span>Answer Sheets / Marks Extraction</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('blueprint')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'blueprint'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ListTodo className="w-3.5 h-3.5" />
          Question Paper Blueprint
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('attainment')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'attainment'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Calculator className="w-3.5 h-3.5" />
          Attainment & Remediation Engine
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: OVERVIEW                                                           */}
      {/* ========================================================================= */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Scheduled Active Tests & Recently Published Results */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Scheduled Active Tests */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Scheduled Active Tests</h3>
                  <p className="text-xs text-slate-500">Exams and formative evaluations for Section A & B</p>
                </div>
                <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-xl">
                  3 Tests
                </span>
              </div>

              <div className="space-y-3">
                {INSTRUCTOR_DASHBOARD_DATA.scheduledTests.map((test) => (
                  <div key={test.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-bold text-slate-900 text-xs block">{test.title}</span>
                        <span className="text-[11px] text-slate-500">{test.type} • {test.hall}</span>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                          test.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-indigo-100 text-indigo-800'
                        }`}
                      >
                        {test.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1 border-t border-slate-200/60">
                      <span>{test.date} ({test.time})</span>
                      <span className="font-semibold text-purple-700">
                        {test.cosMapped.join(', ')} ({test.bloomsCovered})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recently Published Results */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Recently Published Results</h3>
                  <p className="text-xs text-slate-500">Student evaluation feedback and performance summaries</p>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl">
                  Synced to Portal
                </span>
              </div>

              <div className="space-y-3">
                {INSTRUCTOR_DASHBOARD_DATA.recentlyPublishedResults.map((res, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 text-xs">{res.title}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{res.date}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="p-2 rounded-lg bg-white border border-slate-200">
                        <span className="text-[10px] text-slate-400 block">Pass Rate</span>
                        <span className="font-bold text-slate-900">{res.passRate}%</span>
                      </div>
                      <div className="p-2 rounded-lg bg-white border border-slate-200">
                        <span className="text-[10px] text-slate-400 block">CO1 Attained</span>
                        <span className="font-bold text-purple-700">{res.co1Attained}%</span>
                      </div>
                      <div className="p-2 rounded-lg bg-white border border-slate-200">
                        <span className="text-[10px] text-slate-400 block">Avg Score</span>
                        <span className="font-bold text-slate-900">{res.avgScore} / {res.maxScore}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Performance Distribution & CO Attainment Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Student Performance Distribution Chart (2 cols) */}
            <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Student Performance Distribution</h3>
                  <p className="text-xs text-slate-500">124 students binned by percentage in continuous internal assessments</p>
                </div>
                <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-xl">
                  Benchmark: ≥ 60%
                </span>
              </div>

              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={INSTRUCTOR_DASHBOARD_DATA.performanceDistribution} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      formatter={(val: number) => [`${val} students`, 'Count']}
                      contentStyle={{
                        backgroundColor: '#0F172A',
                        borderColor: '#334155',
                        borderRadius: '12px',
                        color: '#F8FAFC',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                      {INSTRUCTOR_DASHBOARD_DATA.performanceDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Course Outcome Attainment Summary (1 col) */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">CO Attainment Summary</h3>
                <p className="text-xs text-slate-500">Target benchmark: 65% attainment threshold</p>
              </div>

              <div className="space-y-3 my-auto">
                {INSTRUCTOR_DASHBOARD_DATA.attainmentGauges.map((co) => (
                  <div key={co.coCode} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900 font-mono">{co.coCode}</span>
                      <span
                        className={`text-[10px] font-bold ${
                          co.attainment >= co.target ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        {co.attainment}% ({co.status})
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          co.attainment >= co.target ? 'bg-purple-600' : 'bg-rose-500'
                        }`}
                        style={{ width: `${co.attainment}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('attainment')}
                className="w-full py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Inspect Attainment Calculation Matrix →
              </button>
            </div>
          </div>

          {/* Pending Marks Verification Queue */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">Pending OCR Mark Verification Tasks</h3>
                <p className="text-xs text-slate-500">Human-in-the-loop validation queue for ambiguous handwritten cells</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('ocr_marks')}
                className="text-xs font-bold text-purple-700 hover:text-purple-900 bg-purple-50 px-3 py-1.5 rounded-xl cursor-pointer"
              >
                Open Full Marks Grid
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {verificationTasks.map((task) => (
                <div key={task.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-xs">{task.studentName}</span>
                      <span className="text-[10px] text-slate-400 font-mono">({task.regNo})</span>
                    </div>
                    <p className="text-[11px] text-slate-600">{task.issue}</p>
                    <div className="text-[10px] text-slate-400 font-mono">
                      Confidence: <strong>{task.confidence}%</strong> • {task.time}
                    </div>
                  </div>

                  <div className="shrink-0">
                    {task.status === 'Verified' ? (
                      <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Verified
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleVerifyTask(task.id)}
                        className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
                      >
                        Confirm Mark
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB: ANSWER SHEETS / MARKS EXTRACTION MODULE                              */}
      {/* ========================================================================= */}
      {activeTab === 'ocr_marks' && (
        <AnswerSheetMarksExtractionView
          onTriggerAiJob={onTriggerAiJob}
          onOpenExportModal={onOpenExportModal}
        />
      )}

      {/* ========================================================================= */}
      {/* TAB 3: QUESTION PAPER BLUEPRINT                                           */}
      {/* ========================================================================= */}
      {activeTab === 'blueprint' && (
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                CIA 1 Continuous Internal Assessment Blueprint (50 Marks)
              </h3>
              <p className="text-xs text-slate-500">
                Cognitive taxonomy balance: Part-A (10 Marks) + Part-B (40 Marks)
              </p>
            </div>
            <button
              type="button"
              onClick={() => onTriggerAiJob('Re-synthesize Bloom taxonomy balance for Part-B', 'Taxonomy Optimizer')}
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Re-balance Cognitive Weights
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold text-[11px]">
                  <th className="py-3 px-3">Q No</th>
                  <th className="py-3 px-4">Question Text</th>
                  <th className="py-3 px-3 text-center">Marks</th>
                  <th className="py-3 px-3 text-center">CO Mapped</th>
                  <th className="py-3 px-3 text-center">Bloom's Level</th>
                  <th className="py-3 px-3 text-center">AI Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {questions.map((q) => (
                  <tr key={q.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-3 font-mono font-bold text-slate-900">{q.qNo}</td>
                    <td className="py-3 px-4 text-slate-700 text-[11px] leading-snug">{q.text}</td>
                    <td className="py-3 px-3 text-center font-mono font-bold">{q.marks}</td>
                    <td className="py-3 px-3 text-center font-mono font-bold text-purple-700">{q.coCode}</td>
                    <td className="py-3 px-3 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 font-semibold text-[10px]">
                        {q.bloomsLevel}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center font-mono text-[11px] text-slate-600">
                      {q.confidence ?? 95}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: CO–PO ATTAINMENT & REMEDIATION ENGINE (DEEP WORKSPACE)              */}
      {/* ========================================================================= */}
      {activeTab === 'attainment' && (
        <InstructorCoPoAttainmentView
          onTriggerAiJob={onTriggerAiJob}
          onOpenExportModal={onOpenExportModal}
        />
      )}

      {/* ========================================================================= */}
      {/* TAB: MCQ ONLINE TESTS & INSTRUCTOR ACTIVATION (PART B)                    */}
      {/* ========================================================================= */}
      {activeTab === 'mcq_tests' && (
        <InstructorMcqAssessmentModule
          tests={tests}
          onUpdateScheduleAndActivate={handleUpdateScheduleAndActivate}
          onUpdateTestStatus={handleUpdateTestStatus}
          onTriggerAiJob={onTriggerAiJob}
          onNavigateToResults={(testId) => {
            if (testId) setSelectedResultTestId(testId);
            setActiveTab('mcq_results');
          }}
        />
      )}

      {/* ========================================================================= */}
      {/* TAB: MCQ RESULTS & BLOOM'S ATTAINMENT ANALYTICS MODULE                    */}
      {/* ========================================================================= */}
      {activeTab === 'mcq_results' && (
        <InstructorMcqResultsView
          initialTestId={selectedResultTestId}
          onTriggerAiJob={onTriggerAiJob}
          onOpenExportModal={onOpenExportModal}
        />
      )}

      {/* OCR Inspection Modal */}
      {selectedStudentForOcr && (
        <OcrInspectionModal
          isOpen={isOcrModalOpen}
          onClose={() => setIsOcrModalOpen(false)}
          student={selectedStudentForOcr}
          onApproveMarks={handleSaveVerifiedMarks}
        />
      )}

      {/* ========================================================================= */}
      {/* QUICK ACTION MODALS                                                       */}
      {/* ========================================================================= */}

      {/* 1. Ingest Answer Sheets Modal */}
      {activeModal === 'ingest_sheets' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                  <ScanLine className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Ingest CIA Answer Booklets</h3>
                  <p className="text-xs text-slate-500">Computer vision handwriting recognition & marks extraction</p>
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

            <form onSubmit={handleIngestSheets} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Assessment Stream</label>
                <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option>CS3401 - CIA 1 (March 2026 Batch)</option>
                  <option>CS3401 - Quiz 1 Spot Ingestion</option>
                  <option>CS3491 - Lab Model Exam Viva Record</option>
                </select>
              </div>

              <div className="border-2 border-dashed border-purple-200 bg-purple-50/40 rounded-2xl p-6 text-center">
                <UploadCloud className="w-10 h-10 text-purple-600 mx-auto mb-2" />
                <p className="text-xs font-bold text-purple-950">Upload scanned PDF booklet batches</p>
                <p className="text-[11px] text-slate-500 mt-1">
                  60 student cover pages detected ready for OCR pipeline
                </p>
              </div>

              {ingestProgress && (
                <div className="p-3 bg-purple-50 text-purple-900 border border-purple-200 rounded-xl text-xs flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-600 animate-spin" />
                  Running GPU Vision Transformer OCR on student cover pages...
                </div>
              )}

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={ingestProgress}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                >
                  Start OCR Ingestion
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Create Test Modal */}
      {activeModal === 'create_test' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Create Assessment Offering</h3>
                  <p className="text-xs text-slate-500">Configure quiz, lab test or continuous assessment</p>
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

            <form onSubmit={handleCreateTest} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Assessment Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Formative Quiz 3 - Dynamic Programming"
                  value={newTestTitle}
                  onChange={(e) => setNewTestTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Type</label>
                  <select
                    value={newTestType}
                    onChange={(e) => setNewTestType(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="Online Quiz">Online MCQ Quiz</option>
                    <option value="Physical CIA">Physical CIA (Paper + OCR)</option>
                    <option value="Lab Record">Lab Record & Viva</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">COs Mapped</label>
                  <input
                    type="text"
                    value={newTestCos}
                    onChange={(e) => setNewTestCos(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                >
                  Publish to Section
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Remedial Drill Modal */}
      {activeModal === 'remedial_drill' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Synthesize Remedial Drill</h3>
                  <p className="text-xs text-slate-500">Targeted tutorial pack for low-attainment student cohorts</p>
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

            <div className="space-y-3 text-xs text-slate-700">
              <div className="p-3 bg-purple-50 rounded-xl border border-purple-100">
                <strong>Target Gap:</strong> CO5 NP-Completeness & Polynomial Reductions (Attainment: 58.6% vs 65% Target)
              </div>
              <p>
                The AI engine will generate 12 interactive step-by-step reduction puzzles (3-SAT to Vertex Cover) and assign them specifically to the 20 students in Section A & B with scores under 60%.
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onTriggerAiJob('Dispatched CO5 Remedial Drill Pack to 20 identified students', 'Remediation Engine');
                  setActiveModal(null);
                  setNoticeMessage('Remedial Drill Pack generated and assigned to 20 students.');
                  setTimeout(() => setNoticeMessage(null), 3000);
                }}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
              >
                Generate & Assign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
