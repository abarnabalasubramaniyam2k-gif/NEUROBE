import React from 'react';
import {
  CheckCircle2,
  Clock,
  Award,
  BookOpen,
  ArrowRight,
  Sparkles,
  BarChart3,
  GraduationCap,
  RotateCcw,
  ShieldCheck
} from 'lucide-react';
import { StudentTestItem, StudentTestResult } from './studentTestTypes';

interface TestSuccessScreenProps {
  test: StudentTestItem;
  result: StudentTestResult;
  studentName?: string;
  studentRegNo?: string;
  onBackToTests: () => void;
  onViewResult: () => void;
}

export const TestSuccessScreen: React.FC<TestSuccessScreenProps> = ({
  test,
  result,
  studentName = 'Kavin Raj',
  studentRegNo = '24CS1042',
  onBackToTests,
  onViewResult,
}) => {
  const isResultAvailable = test.isResultPublished !== false;

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn py-6">
      {/* Main Success Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden text-center p-8 space-y-6">
        {/* Animated Checkmark Icon */}
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner border border-emerald-200 animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        {/* Title & Receipt */}
        <div className="space-y-2">
          <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Submission Confirmed
          </span>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Test Submitted Successfully
          </h1>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Your responses have been recorded and timestamped. Your attempt has been sealed for outcome assessment.
          </p>
        </div>

        {/* Test Summary Receipt Box */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 text-left text-xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-slate-500 font-medium">Test Name</span>
            <span className="font-bold text-slate-900">{test.testName}</span>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-slate-500 font-medium">Course Code</span>
            <span className="font-bold text-slate-900">{test.courseCode} ({test.courseTitle})</span>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-slate-500 font-medium">Candidate</span>
            <span className="font-bold text-slate-900">{studentName} ({studentRegNo})</span>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-slate-500 font-medium">Submitted Time</span>
            <span className="font-mono font-bold text-slate-900">{result.submittedAt}</span>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-slate-500 font-medium">Questions Attempted</span>
            <span className="font-bold text-slate-900">{result.answeredCount} of {result.totalQuestions} Questions</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-500 font-medium">Submission Status</span>
            <span className="px-2.5 py-0.5 rounded-full font-bold text-emerald-700 bg-emerald-100 border border-emerald-300">
              {result.status || 'Submitted • Auto-Graded'}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          {isResultAvailable && (
            <button
              type="button"
              onClick={onViewResult}
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:from-indigo-800 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-950/20 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              <span>View Result & Analysis</span>
            </button>
          )}

          <button
            type="button"
            onClick={onBackToTests}
            className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Back to My Tests</span>
          </button>
        </div>
      </div>
    </div>
  );
};
