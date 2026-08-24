import React, { useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  Key,
  ShieldCheck,
  Zap,
  Users,
  Copy,
  Check,
  RefreshCw,
  AlertCircle,
  Play,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { McqAssessmentTest, TestScheduleConfig } from './mcqAssessmentTypes';
import { generateSecureTestCode } from './mockMcqAssessmentData';

interface ConfigureTestScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  test: McqAssessmentTest;
  onUpdateScheduleAndActivate: (
    testId: string,
    schedule: TestScheduleConfig,
    secureCode: string,
    activateNow: boolean
  ) => void;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const ConfigureTestScheduleModal: React.FC<ConfigureTestScheduleModalProps> = ({
  isOpen,
  onClose,
  test,
  onUpdateScheduleAndActivate,
  onTriggerAiJob,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(test.schedule?.startDate || todayStr);
  const [startTime, setStartTime] = useState(test.schedule?.startTime || '10:00');
  const [endDate, setEndDate] = useState(test.schedule?.endDate || todayStr);
  const [endTime, setEndTime] = useState(test.schedule?.endTime || '11:30');
  const [durationMinutes, setDurationMinutes] = useState(test.schedule?.durationMinutes || 45);
  const [secureTestCode, setSecureTestCode] = useState(
    test.secureTestCode && test.secureTestCode !== 'DS-PENDING'
      ? test.secureTestCode
      : generateSecureTestCode('DS')
  );
  const [copiedCode, setCopiedCode] = useState(false);
  const [proctoringMode, setProctoringMode] = useState<'Standard' | 'Strict AI Anti-Cheat' | 'Kiosk Lockdown'>('Strict AI Anti-Cheat');

  const handleGenerateNewCode = () => {
    const newCode = generateSecureTestCode('DS');
    setSecureTestCode(newCode);
    onTriggerAiJob?.(`Regenerated cryptographic test access token: ${newCode}`, 'Proctoring Token');
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(secureTestCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const formattedScheduledWindow = `${startDate} ${startTime} — ${endDate} ${endTime} (${durationMinutes}m duration)`;

  const handleSaveOnly = () => {
    const schedule: TestScheduleConfig = {
      startDate,
      startTime,
      endDate,
      endTime,
      durationMinutes,
      timezone: 'IST (UTC+05:30)',
      scheduledWindowText: formattedScheduledWindow,
    };
    onUpdateScheduleAndActivate(test.id, schedule, secureTestCode, false);
    onClose();
  };

  const handleActivateTest = () => {
    const schedule: TestScheduleConfig = {
      startDate,
      startTime,
      endDate,
      endTime,
      durationMinutes,
      timezone: 'IST (UTC+05:30)',
      scheduledWindowText: formattedScheduledWindow,
    };
    onUpdateScheduleAndActivate(test.id, schedule, secureTestCode, true);
    onTriggerAiJob?.(`Activated Live MCQ Assessment: "${test.testName}" with secure code ${secureTestCode}`, 'Live Assessment Session');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-tight">Configure & Activate Assessment</h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 uppercase">
                  Course Instructor
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Setup test window, generate student passcode, and launch the proctored test session.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 bg-slate-50/50 flex-1">
          {/* Target Assessment Overview Banner */}
          <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider">
                {test.courseCode} — {test.courseTitle}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-indigo-100 text-indigo-800">
                {test.numberOfQuestions} MCQs ({test.totalMarks} Marks)
              </span>
            </div>
            <div className="text-base font-bold text-slate-900">{test.testName}</div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 pt-1 border-t border-slate-100">
              <span className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-slate-500" />
                Target: {test.batch}
              </span>
              <span>•</span>
              <span className="font-semibold text-slate-800">
                Eligible Students: {test.eligibleStudentsCount} Enrolled
              </span>
            </div>
          </div>

          {/* Configuration Grid: Date/Time & Duration */}
          <div className="bg-white rounded-xl p-4.5 border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-600" />
              1. Scheduled Window & Time Constraints
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Start Date & Time <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
                  />
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  End Date & Time <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
                  />
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Attempt Duration (Minutes) <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={10}
                    max={180}
                    step={5}
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold text-slate-800"
                  />
                  <span className="text-xs font-bold text-slate-500 shrink-0">Mins</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Proctoring Security Mode
                </label>
                <select
                  value={proctoringMode}
                  onChange={(e) => setProctoringMode(e.target.value as any)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 font-medium"
                >
                  <option value="Strict AI Anti-Cheat">Strict AI Anti-Cheat (Tab switch detection + Webcam lock)</option>
                  <option value="Kiosk Lockdown">Kiosk Lockdown (Full screen enforcement)</option>
                  <option value="Standard">Standard (Open browser session)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Secure Test Code Generator */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-xl p-5 shadow-sm space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-indigo-200 uppercase tracking-wider flex items-center gap-2">
                <Key className="w-4 h-4 text-emerald-400" />
                2. Secure Test Code Passcode
              </h3>
              <span className="text-[10px] font-bold text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
                Proctoring Guard Active
              </span>
            </div>

            <p className="text-xs text-slate-300">
              Students must input this encrypted passcode to access the exam session during the scheduled window:
            </p>

            <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl border border-white/15">
              <div className="text-2xl font-mono font-extrabold tracking-widest text-emerald-300 px-3 py-1 bg-black/40 rounded-lg border border-emerald-500/40">
                {secureTestCode}
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="px-3 py-2 text-xs font-bold bg-white/10 hover:bg-white/20 text-white rounded-lg border border-white/20 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleGenerateNewCode}
                  className="px-3 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Regenerate Code</span>
                </button>
              </div>
            </div>
          </div>

          {/* Mandatory Test Overview Summary Checklist */}
          <div className="bg-slate-100/90 rounded-xl p-4 border border-slate-200 text-xs space-y-2">
            <div className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">
              Ready for Activation Verification
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>Scheduled window:</strong> {startDate} ({startTime} — {endTime})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>Duration:</strong> {durationMinutes} Minutes
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>Eligible Students:</strong> {test.eligibleStudentsCount} Enrolled (CSE-A & B)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>Test Status:</strong>{' '}
                  <span className="font-bold text-indigo-700">Ready to Activate</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveOnly}
              className="px-4 py-2 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-xl transition-colors cursor-pointer"
            >
              Save Schedule Config
            </button>

            {/* CTA: ACTIVATE TEST */}
            <button
              type="button"
              onClick={handleActivateTest}
              className="px-5 py-2 text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Activate Test</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
