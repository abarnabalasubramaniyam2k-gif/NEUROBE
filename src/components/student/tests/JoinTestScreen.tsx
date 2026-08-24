import React, { useState } from 'react';
import {
  Key,
  Lock,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  GraduationCap,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { StudentTestItem, CodeValidationState } from './studentTestTypes';
import { ExpiredTestCodeState } from '../../common/systemStates';

interface JoinTestScreenProps {
  test: StudentTestItem;
  studentName?: string;
  studentRegNo?: string;
  onBack: () => void;
  onCodeValidated: (test: StudentTestItem) => void;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const JoinTestScreen: React.FC<JoinTestScreenProps> = ({
  test,
  studentName = 'Kavin Raj',
  studentRegNo = '24CS1042',
  onBack,
  onCodeValidated,
  onTriggerAiJob,
}) => {
  const [inputCode, setInputCode] = useState<string>('');
  const [validationState, setValidationState] = useState<CodeValidationState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleValidateAndEnter = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanCode = inputCode.trim().toUpperCase();

    if (!cleanCode) {
      setValidationState('invalid');
      setErrorMessage('Please enter the 6 to 8 character test passcode provided by your instructor.');
      return;
    }

    // 1. EXPIRED CODE SCENARIO
    if (cleanCode === 'DS-EXPIRED' || cleanCode === 'EXPIRED') {
      setValidationState('expired');
      setErrorMessage('This test passcode has expired. The active test attempt window has elapsed.');
      return;
    }

    // 2. TEST NOT STARTED SCENARIO
    if (cleanCode === 'DS-NOTSTARTED' || cleanCode === 'NOTSTARTED' || test.status === 'Upcoming') {
      setValidationState('not_started');
      setErrorMessage(`This test has not started yet. The scheduled window opens at ${test.scheduledDate || 'the designated time'} (${test.startTime || 'Scheduled'}). Please wait for your course instructor to activate.`);
      return;
    }

    // 3. TEST CLOSED SCENARIO
    if (cleanCode === 'DS-CLOSED' || cleanCode === 'CLOSED' || test.status === 'Completed') {
      setValidationState('closed');
      setErrorMessage('This test has already closed and is no longer accepting submissions. Contact your course instructor if you require an authorized exception.');
      return;
    }

    // 4. VALID CODE SCENARIO (Matches test's secure code e.g. "DS-8K4P" or testCode or demo bypass)
    const validCodes = [
      test.secureTestCode.toUpperCase(),
      test.testCode.toUpperCase(),
      'DS-8K4P',
      'VALID',
      'START2026',
    ];

    if (validCodes.includes(cleanCode)) {
      setValidationState('valid');
      setErrorMessage(null);
      onTriggerAiJob?.(
        `Passcode verified for student ${studentName} (${studentRegNo}) on test ${test.testName}`,
        'Student Assessment Auth'
      );
      setTimeout(() => {
        onCodeValidated(test);
      }, 500);
      return;
    }

    // 5. INVALID CODE SCENARIO
    setValidationState('invalid');
    setErrorMessage('Invalid test passcode. Please check the code written on the board or announced by your instructor and try again.');
  };

  const handleSetSampleCode = (code: string) => {
    setInputCode(code);
    setValidationState('idle');
    setErrorMessage(null);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn py-4">
      {/* Top Navigation */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
        <span>Back to Test List</span>
      </button>

      {/* Main Join Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 p-6 text-white relative overflow-hidden">
          <div className="absolute right-0 top-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="relative z-10 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold tracking-widest text-indigo-400 bg-indigo-900/60 px-2.5 py-0.5 rounded-full border border-indigo-400/30">
                Join Test
              </span>
              <span className="text-xs text-slate-300 font-mono">
                {test.courseCode}
              </span>
            </div>

            <h2 className="text-xl font-black text-white tracking-tight">{test.testName}</h2>
            <p className="text-xs text-slate-300">
              {test.courseTitle} • {test.numberOfQuestions} Questions • {test.durationMinutes} Minutes
            </p>
          </div>
        </div>

        {/* Student Verification Strip */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-700">
            <GraduationCap className="w-4 h-4 text-indigo-600" />
            <span>Candidate: <strong>{studentName}</strong></span>
            <span className="text-slate-300">•</span>
            <span className="font-mono font-bold text-indigo-900">Reg: {studentRegNo}</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-700 font-medium bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Eligible Batch: {test.batch}</span>
          </div>
        </div>

        {/* Code Input Form */}
        <form onSubmit={handleValidateAndEnter} className="p-6 space-y-6">
          <div className="space-y-2 text-center max-w-md mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto border border-indigo-100 shadow-2xs">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Enter Secure Test Passcode</h3>
            <p className="text-xs text-slate-500">
              Enter the access passcode provided by your course instructor for this proctored session.
            </p>
          </div>

          {/* Passcode Input Field */}
          <div className="max-w-md mx-auto space-y-2">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Key className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={inputCode}
                onChange={(e) => {
                  setInputCode(e.target.value.toUpperCase());
                  setValidationState('idle');
                  setErrorMessage(null);
                }}
                placeholder="e.g. DS-8K4P"
                maxLength={12}
                autoFocus
                className={`w-full pl-11 pr-4 py-3 text-center font-mono font-bold text-lg tracking-widest bg-slate-50 rounded-xl border transition-all focus:outline-none focus:ring-2 ${
                  validationState === 'invalid' || validationState === 'expired' || validationState === 'closed'
                    ? 'border-rose-300 focus:ring-rose-400 text-rose-900 bg-rose-50/30'
                    : validationState === 'not_started'
                    ? 'border-amber-300 focus:ring-amber-400 text-amber-900 bg-amber-50/30'
                    : validationState === 'valid'
                    ? 'border-emerald-400 focus:ring-emerald-400 text-emerald-900 bg-emerald-50/30'
                    : 'border-slate-300 focus:ring-indigo-500 text-slate-900'
                }`}
              />
            </div>

            {/* Validation State Feedback Alerts */}
            {validationState === 'expired' ? (
              <div className="pt-2">
                <ExpiredTestCodeState
                  inputCode={inputCode || 'DS-EXPIRED'}
                  testName={test.testName}
                  scheduledWindow={`${test.scheduledDate || 'Today'} (${test.startTime || '10:00 AM'} – ${test.endTime || '11:30 AM'})`}
                  expiredAt={`${test.endTime || '11:30 AM'} (Window Elapsed)`}
                  instructorName="Dr. Priya Selvam (Course Instructor)"
                  onRetryNewCode={() => {
                    setInputCode('');
                    setValidationState('idle');
                    setErrorMessage(null);
                  }}
                  onBackToTestList={onBack}
                />
              </div>
            ) : errorMessage && (
              <div
                className={`p-3.5 rounded-xl text-xs flex items-start gap-2.5 animate-fadeIn ${
                  validationState === 'invalid' || validationState === 'closed'
                    ? 'bg-rose-50 text-rose-800 border border-rose-200'
                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                <div className="space-y-1">
                  <span className="font-bold block">
                    {validationState === 'invalid' && 'Passcode Not Recognized'}
                    {validationState === 'not_started' && 'Test Session Not Started'}
                    {validationState === 'closed' && 'Test Session Closed'}
                  </span>
                  <p className="leading-relaxed">{errorMessage}</p>
                </div>
              </div>
            )}

            {validationState === 'valid' && (
              <div className="p-3.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs flex items-center gap-2 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Passcode verified successfully! Preparing test instructions...</span>
              </div>
            )}
          </div>

          {/* CTA: Enter Test */}
          <div className="max-w-md mx-auto">
            <button
              type="submit"
              disabled={validationState === 'valid'}
              className="w-full py-3 px-6 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-75 rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <Key className="w-4 h-4" />
              <span>Enter Test</span>
            </button>
          </div>

          {/* State Demo Helper / Quick testing pills */}
          <div className="pt-4 border-t border-slate-100 max-w-md mx-auto space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span className="font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-600" />
                Quick-Test Passcode Presets:
              </span>
              <span>Click to populate</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSetSampleCode(test.secureTestCode || 'DS-8K4P')}
                className="px-2.5 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-bold text-left transition-colors cursor-pointer flex items-center justify-between"
              >
                <span>Valid Code:</span>
                <span className="font-mono">{test.secureTestCode || 'DS-8K4P'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleSetSampleCode('INVALID99')}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-bold text-left transition-colors cursor-pointer flex items-center justify-between"
              >
                <span>Invalid:</span>
                <span className="font-mono">INVALID99</span>
              </button>

              <button
                type="button"
                onClick={() => handleSetSampleCode('DS-EXPIRED')}
                className="px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-800 text-[11px] font-bold text-left transition-colors cursor-pointer flex items-center justify-between"
              >
                <span>Expired:</span>
                <span className="font-mono">DS-EXPIRED</span>
              </button>

              <button
                type="button"
                onClick={() => handleSetSampleCode('DS-NOTSTARTED')}
                className="px-2.5 py-1.5 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800 text-[11px] font-bold text-left transition-colors cursor-pointer flex items-center justify-between"
              >
                <span>Not Started:</span>
                <span className="font-mono">DS-NOTSTARTED</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
