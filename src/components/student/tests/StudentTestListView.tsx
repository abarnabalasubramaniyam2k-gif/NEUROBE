import React, { useState } from 'react';
import {
  GraduationCap,
  Clock,
  CheckCircle2,
  Play,
  FileQuestion,
  Award,
  BookOpen,
  Calendar,
  AlertCircle,
  BarChart3,
  ChevronRight,
  ShieldCheck,
  Zap,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import {
  StudentTestItem,
  StudentTestStatus,
  StudentTestFlowStep,
  StudentTestResult,
  QuestionResultItem
} from './studentTestTypes';
import { INITIAL_STUDENT_TESTS } from './mockStudentTestData';
import { JoinTestScreen } from './JoinTestScreen';
import { TestInstructionsScreen } from './TestInstructionsScreen';
import { TestAttemptScreen } from './TestAttemptScreen';
import { TestReviewScreen } from './TestReviewScreen';
import { TestSuccessScreen } from './TestSuccessScreen';
import { TestResultView } from './TestResultView';

interface StudentTestListViewProps {
  studentName?: string;
  studentRegNo?: string;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const StudentTestListView: React.FC<StudentTestListViewProps> = ({
  studentName = 'Kavin Raj',
  studentRegNo = '24CS1042',
  onTriggerAiJob,
}) => {
  // Test State List
  const [tests, setTests] = useState<StudentTestItem[]>(INITIAL_STUDENT_TESTS);
  const [activeTab, setActiveTab] = useState<StudentTestStatus>('Active');

  // Navigation / Flow Controller
  const [flowStep, setFlowStep] = useState<StudentTestFlowStep>('TEST_LIST');
  const [selectedTest, setSelectedTest] = useState<StudentTestItem | null>(null);

  // Active in-progress test attempt state
  const [currentAnswers, setCurrentAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D' | null>>({});
  const [currentRemainingTime, setCurrentRemainingTime] = useState<number>(1800); // 30 mins
  const [latestSubmissionResult, setLatestSubmissionResult] = useState<StudentTestResult | null>(null);

  // Filter tests by status
  const activeTests = tests.filter((t) => t.status === 'Active');
  const upcomingTests = tests.filter((t) => t.status === 'Upcoming');
  const completedTests = tests.filter((t) => t.status === 'Completed');

  // Handlers
  const handleInitiateJoin = (test: StudentTestItem) => {
    setSelectedTest(test);
    setFlowStep('JOIN_CODE_MODAL');
  };

  const handleCodeValidated = (test: StudentTestItem) => {
    setSelectedTest(test);
    setFlowStep('TEST_INSTRUCTIONS');
  };

  const handleStartAttempt = () => {
    if (!selectedTest) return;
    // Initialize answers
    const initAns: Record<number, 'A' | 'B' | 'C' | 'D' | null> = {};
    selectedTest.questions.forEach((q) => {
      initAns[q.qNo] = null;
    });
    setCurrentAnswers(initAns);
    setCurrentRemainingTime((selectedTest.durationMinutes || 30) * 60);
    setFlowStep('TEST_ATTEMPT');
  };

  const handleGoToReview = (
    answers: Record<number, 'A' | 'B' | 'C' | 'D' | null>,
    timeRemaining: number
  ) => {
    setCurrentAnswers(answers);
    setCurrentRemainingTime(timeRemaining);
    setFlowStep('TEST_REVIEW');
  };

  const handleReturnToQuestion = (qNo?: number) => {
    setFlowStep('TEST_ATTEMPT');
  };

  const handleFinalSubmitTest = () => {
    if (!selectedTest) return;

    // Calculate score
    let score = 0;
    let answered = 0;

    const questionResults: QuestionResultItem[] = selectedTest.questions.map((q) => {
      const userAns = currentAnswers[q.qNo] || null;
      if (userAns !== null) answered++;
      const isCorrect = userAns === q.correctAnswer;
      const marksAwarded = isCorrect ? (q.marks || 1) : 0;
      if (isCorrect) score += marksAwarded;

      return {
        qNo: q.qNo,
        questionText: q.questionText,
        userAnswer: userAns,
        correctAnswer: q.correctAnswer,
        isCorrect,
        marksAwarded,
        maxMarks: q.marks || 1,
        explanation: q.explanation,
        coCode: q.coCode,
        knowledgeLevel: q.knowledgeLevel,
        options: q.options,
      };
    });

    const totalQuestions = selectedTest.questions.length;
    const unanswered = totalQuestions - answered;
    const maxScore = selectedTest.totalMarks || totalQuestions;
    const percentage = maxScore > 0 ? (score / maxScore) * 100 : 0;

    let grade = 'B (Average)';
    if (percentage >= 90) grade = 'O (Outstanding)';
    else if (percentage >= 80) grade = 'A+ (Excellent)';
    else if (percentage >= 70) grade = 'A (Very Good)';
    else if (percentage >= 60) grade = 'B+ (Good)';

    const now = new Date();
    const formattedTime = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }) + ' at ' + now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const result: StudentTestResult = {
      submittedAt: formattedTime,
      totalQuestions,
      answeredCount: answered,
      unansweredCount: unanswered,
      score,
      maxScore,
      percentage,
      grade,
      status: 'Submitted • Auto-Graded',
      timeTakenSeconds: ((selectedTest.durationMinutes || 30) * 60) - currentRemainingTime,
      userAnswers: currentAnswers,
      questionResults,
    };

    setLatestSubmissionResult(result);

    // Update test status to Completed in state
    setTests((prev) =>
      prev.map((t) =>
        t.id === selectedTest.id
          ? {
              ...t,
              status: 'Completed',
              submissionResult: result,
              isResultPublished: true,
            }
          : t
      )
    );

    onTriggerAiJob?.(
      `Assessment ${selectedTest.testName} submitted by ${studentName} (${studentRegNo}) - Score: ${score}/${maxScore} (${percentage.toFixed(1)}%)`,
      'Student Evaluation Engine'
    );

    setFlowStep('TEST_SUCCESS');
  };

  const handleOpenResultView = (test: StudentTestItem) => {
    setSelectedTest(test);
    if (test.submissionResult) {
      setLatestSubmissionResult(test.submissionResult);
    }
    setFlowStep('TEST_RESULT_VIEW');
  };

  // =========================================================================
  // SUB-FLOW ROUTING
  // =========================================================================
  if (flowStep === 'JOIN_CODE_MODAL' && selectedTest) {
    return (
      <JoinTestScreen
        test={selectedTest}
        studentName={studentName}
        studentRegNo={studentRegNo}
        onBack={() => setFlowStep('TEST_LIST')}
        onCodeValidated={handleCodeValidated}
        onTriggerAiJob={onTriggerAiJob}
      />
    );
  }

  if (flowStep === 'TEST_INSTRUCTIONS' && selectedTest) {
    return (
      <TestInstructionsScreen
        test={selectedTest}
        studentName={studentName}
        studentRegNo={studentRegNo}
        onBack={() => setFlowStep('TEST_LIST')}
        onStartTest={handleStartAttempt}
        onTriggerAiJob={onTriggerAiJob}
      />
    );
  }

  if (flowStep === 'TEST_ATTEMPT' && selectedTest) {
    return (
      <TestAttemptScreen
        test={selectedTest}
        studentName={studentName}
        studentRegNo={studentRegNo}
        initialAnswers={currentAnswers}
        initialTimeRemaining={currentRemainingTime}
        onGoToReview={handleGoToReview}
        onTriggerAiJob={onTriggerAiJob}
      />
    );
  }

  if (flowStep === 'TEST_REVIEW' && selectedTest) {
    return (
      <TestReviewScreen
        test={selectedTest}
        userAnswers={currentAnswers}
        timeRemainingSeconds={currentRemainingTime}
        studentName={studentName}
        studentRegNo={studentRegNo}
        onReturnToQuestion={handleReturnToQuestion}
        onSubmitTest={handleFinalSubmitTest}
      />
    );
  }

  if (flowStep === 'TEST_SUCCESS' && selectedTest && latestSubmissionResult) {
    return (
      <TestSuccessScreen
        test={selectedTest}
        result={latestSubmissionResult}
        studentName={studentName}
        studentRegNo={studentRegNo}
        onBackToTests={() => setFlowStep('TEST_LIST')}
        onViewResult={() => setFlowStep('TEST_RESULT_VIEW')}
      />
    );
  }

  if (flowStep === 'TEST_RESULT_VIEW' && selectedTest && latestSubmissionResult) {
    return (
      <TestResultView
        test={selectedTest}
        result={latestSubmissionResult}
        studentName={studentName}
        studentRegNo={studentRegNo}
        onBackToTests={() => setFlowStep('TEST_LIST')}
      />
    );
  }

  // =========================================================================
  // DEFAULT: TEST LIST VIEW
  // =========================================================================
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Student Identity Header Strip */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200 text-xs font-semibold border border-indigo-400/30">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                {studentName} • Register No: {studentRegNo}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-200 text-xs font-bold border border-purple-400/30">
                B.E. Computer Science & Engineering
              </span>
            </div>

            <h1 className="text-2xl font-black tracking-tight text-white">
              Online Assessments & Tests
            </h1>
            <p className="text-xs text-slate-300 max-w-xl">
              Access active classroom evaluations, review upcoming schedules, and inspect outcome-based test performance receipts.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-right backdrop-blur-xs">
              <span className="text-[10px] uppercase font-bold text-slate-300 block">Assessment Status</span>
              <span className="text-xs font-black text-emerald-300 flex items-center justify-end gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {activeTests.length} Active Now
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TEST LIST TABS: Upcoming, Active, Completed                               */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('Active')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'Active'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Active</span>
          <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
            activeTab === 'Active' ? 'bg-indigo-700 text-white' : 'bg-emerald-100 text-emerald-800'
          }`}>
            {activeTests.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('Upcoming')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'Upcoming'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Upcoming</span>
          <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
            activeTab === 'Upcoming' ? 'bg-indigo-700 text-white' : 'bg-indigo-100 text-indigo-800'
          }`}>
            {upcomingTests.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('Completed')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'Completed'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Completed</span>
          <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
            activeTab === 'Completed' ? 'bg-indigo-700 text-white' : 'bg-slate-100 text-slate-700'
          }`}>
            {completedTests.length}
          </span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* 1. ACTIVE TESTS TAB                                                       */}
      {/* ========================================================================= */}
      {activeTab === 'Active' && (
        <div className="space-y-4">
          {activeTests.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-slate-400 mx-auto" />
              <h3 className="text-sm font-bold text-slate-800">No active tests right now</h3>
              <p className="text-xs text-slate-500">
                You have completed all active tests or your course instructor has not yet scheduled an active slot.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {activeTests.map((test) => (
                <div
                  key={test.id}
                  className="bg-white rounded-2xl border-2 border-indigo-200/90 hover:border-indigo-400 shadow-sm transition-all overflow-hidden flex flex-col justify-between"
                >
                  {/* Top Card Banner */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                            {test.courseCode}
                          </span>
                          <span className="text-xs text-slate-500 font-medium">
                            {test.courseTitle}
                          </span>
                        </div>
                        <h3 className="text-base font-black text-slate-900 mt-1.5 leading-snug">
                          {test.testName}
                        </h3>
                      </div>

                      {/* Active Now Badge */}
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1 shrink-0 animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Active Now
                      </span>
                    </div>

                    {/* Metadata Specs: 20 Questions, 30 Minutes */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                        <span className="text-[10px] font-bold text-slate-500 uppercase block">Questions</span>
                        <span className="font-extrabold text-slate-900">{test.numberOfQuestions} Questions</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                        <span className="text-[10px] font-bold text-slate-500 uppercase block">Duration</span>
                        <span className="font-extrabold text-slate-900">{test.durationMinutes} Minutes</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs col-span-2 sm:col-span-1">
                        <span className="text-[10px] font-bold text-slate-500 uppercase block">Total Marks</span>
                        <span className="font-extrabold text-slate-900">{test.totalMarks} Marks</span>
                      </div>
                    </div>

                    {test.topicsCovered && (
                      <div className="text-xs text-slate-600 pt-1">
                        <span className="font-bold text-slate-700">Topics: </span>
                        <span>{test.topicsCovered}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{test.scheduledWindowText}</span>
                    </div>

                    {/* CTA: Join Test */}
                    <button
                      type="button"
                      onClick={() => handleInitiateJoin(test)}
                      className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Join Test</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. UPCOMING TESTS TAB                                                     */}
      {/* ========================================================================= */}
      {activeTab === 'Upcoming' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {upcomingTests.map((test) => (
              <div
                key={test.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4 hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full">
                          {test.courseCode}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">{test.courseTitle}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mt-1">{test.testName}</h3>
                    </div>

                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 shrink-0">
                      Scheduled
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2">
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                      <span className="text-[10px] font-bold text-slate-500 uppercase block">Questions</span>
                      <span className="font-extrabold text-slate-900">{test.numberOfQuestions}</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                      <span className="text-[10px] font-bold text-slate-500 uppercase block">Duration</span>
                      <span className="font-extrabold text-slate-900">{test.durationMinutes} Mins</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                      <span className="text-[10px] font-bold text-slate-500 uppercase block">Hall / Lab</span>
                      <span className="font-bold text-slate-800 truncate block">{test.hall || 'Exam Hall'}</span>
                    </div>
                  </div>

                  {test.topicsCovered && (
                    <p className="text-xs text-slate-600 pt-1">
                      <strong className="text-slate-700">Syllabus:</strong> {test.topicsCovered}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {test.scheduledWindowText}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleInitiateJoin(test)}
                    className="text-xs font-bold text-slate-700 hover:text-indigo-600 cursor-pointer flex items-center gap-1"
                  >
                    <span>Pre-Check</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. COMPLETED TESTS TAB                                                    */}
      {/* ========================================================================= */}
      {activeTab === 'Completed' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {completedTests.map((test) => {
              const res = test.submissionResult;

              return (
                <div
                  key={test.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4 hover:border-slate-300 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full">
                            {test.courseCode}
                          </span>
                          <span className="text-xs text-slate-500 font-medium">{test.courseTitle}</span>
                        </div>
                        <h3 className="text-base font-bold text-slate-900 mt-1">{test.testName}</h3>
                      </div>

                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Completed
                      </span>
                    </div>

                    {/* Score Highlights */}
                    {res && (
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                        <div>
                          <span className="text-slate-500 font-medium block text-[10px] uppercase">Score Scored</span>
                          <span className="text-base font-black text-slate-900">
                            <span className="text-emerald-600">{res.score}</span> / {res.maxScore} Marks ({res.percentage.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-slate-500 font-medium block text-[10px] uppercase">Grade Rating</span>
                          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
                            {res.grade || 'O (Outstanding)'}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="text-xs text-slate-500">
                      <span>Submitted on: <strong>{res?.submittedAt || test.scheduledDate || 'Recent'}</strong></span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      {test.numberOfQuestions} Questions Attempted
                    </span>

                    {test.isResultPublished && res && (
                      <button
                        type="button"
                        onClick={() => handleOpenResultView(test)}
                        className="px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <BarChart3 className="w-3.5 h-3.5" />
                        <span>View Result</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
