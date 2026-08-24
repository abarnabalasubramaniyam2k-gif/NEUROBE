import React from 'react';
import {
  ArrowLeft,
  Clock,
  FileQuestion,
  Award,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Play,
  GraduationCap,
  ShieldCheck
} from 'lucide-react';
import { StudentTestItem } from './studentTestTypes';

interface TestInstructionsScreenProps {
  test: StudentTestItem;
  studentName?: string;
  studentRegNo?: string;
  onBack: () => void;
  onStartTest: () => void;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const TestInstructionsScreen: React.FC<TestInstructionsScreenProps> = ({
  test,
  studentName = 'Kavin Raj',
  studentRegNo = '24CS1042',
  onBack,
  onStartTest,
  onTriggerAiJob,
}) => {
  const handleStart = () => {
    onTriggerAiJob?.(
      `Assessment session started by ${studentName} (${studentRegNo}) for ${test.testName}`,
      'Student Assessment Engine'
    );
    onStartTest();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn py-4">
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
        <span>Back to Test List</span>
      </button>

      {/* Main Instructions Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-0">
        {/* Top Gradient Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 p-6 text-white relative">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              {test.courseCode} — {test.courseTitle}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Active Assessment
            </span>
          </div>

          <h1 className="text-2xl font-black tracking-tight text-white">{test.testName}</h1>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            Please read the instructions carefully before initiating your assessment countdown.
          </p>
        </div>

        {/* Candidate Info Strip */}
        <div className="bg-slate-50 px-6 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Candidate</span>
              <span className="font-bold text-slate-900">{studentName} ({studentRegNo})</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-slate-600">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Batch</span>
              <span className="font-medium text-slate-800">{test.batch}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Instructor</span>
              <span className="font-medium text-slate-800">{test.instructor}</span>
            </div>
          </div>
        </div>

        {/* Key Test Specs Grid */}
        <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-slate-100 bg-white">
          <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/70">
            <div className="flex items-center gap-2 text-indigo-600 mb-1">
              <FileQuestion className="w-4 h-4" />
              <span className="text-[11px] font-bold text-slate-500 uppercase">Questions</span>
            </div>
            <div className="text-xl font-black text-slate-900">{test.numberOfQuestions} MCQs</div>
            <span className="text-[10px] text-slate-500 font-medium">Single Best Answer</span>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/70">
            <div className="flex items-center gap-2 text-purple-600 mb-1">
              <Clock className="w-4 h-4" />
              <span className="text-[11px] font-bold text-slate-500 uppercase">Duration</span>
            </div>
            <div className="text-xl font-black text-slate-900">{test.durationMinutes} Mins</div>
            <span className="text-[10px] text-slate-500 font-medium">Auto-timed countdown</span>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/70">
            <div className="flex items-center gap-2 text-emerald-600 mb-1">
              <Award className="w-4 h-4" />
              <span className="text-[11px] font-bold text-slate-500 uppercase">Total Marks</span>
            </div>
            <div className="text-xl font-black text-slate-900">{test.totalMarks} Marks</div>
            <span className="text-[10px] text-slate-500 font-medium">{test.marksPerQuestion} mark / question</span>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/70">
            <div className="flex items-center gap-2 text-blue-600 mb-1">
              <BookOpen className="w-4 h-4" />
              <span className="text-[11px] font-bold text-slate-500 uppercase">Course</span>
            </div>
            <div className="text-base font-black text-slate-900 truncate">{test.courseCode}</div>
            <span className="text-[10px] text-slate-500 font-medium truncate block">{test.courseTitle}</span>
          </div>
        </div>

        {/* Basic Instructions */}
        <div className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span>Assessment Guidelines & Navigation Rules</span>
          </h3>

          <ul className="space-y-3 text-xs text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Format:</strong> All {test.numberOfQuestions} questions are multiple choice with four options (A–D). Select the single best answer for each question.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Flexible Navigation:</strong> You can jump directly to any question at any time using the left/top Question Navigator (1 through {test.numberOfQuestions}).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Editing & Clearing Responses:</strong> You can change your selected answer or click <em>Clear Response</em> on any question before final submission.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Pre-Submission Review:</strong> On the final question, click <em>Review Answers</em> to view a consolidated summary of all answered and unanswered questions.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Timer:</strong> The {test.durationMinutes}-minute countdown will start as soon as you click <em>Start Test</em>.
              </span>
            </li>
          </ul>

          {/* Alert Notice */}
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p>
              Ensure you have an uninterrupted network connection. Do not close or refresh this tab while the assessment is in progress.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2.5 text-xs font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          >
            Cancel & Return
          </button>

          <button
            type="button"
            onClick={handleStart}
            className="px-6 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:from-indigo-800 active:to-purple-800 rounded-xl shadow-md shadow-indigo-950/20 transition-all cursor-pointer flex items-center gap-2"
          >
            <Play className="w-4 h-4" />
            <span>Start Test Now ({test.durationMinutes} Mins)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
