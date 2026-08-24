import React, { useState } from 'react';
import {
  Zap,
  Play,
  Clock,
  Users,
  Key,
  CheckCircle2,
  AlertTriangle,
  Radio,
  Sliders,
  Calendar,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  ChevronRight,
  Eye,
  Copy,
  Check,
  RefreshCw,
  BellRing,
  Award
} from 'lucide-react';
import { McqAssessmentTest, TestScheduleConfig, McqTestStatus } from './mcqAssessmentTypes';
import { ConfigureTestScheduleModal } from './ConfigureTestScheduleModal';

interface InstructorMcqAssessmentModuleProps {
  tests: McqAssessmentTest[];
  onUpdateScheduleAndActivate: (
    testId: string,
    schedule: TestScheduleConfig,
    secureCode: string,
    activateNow: boolean
  ) => void;
  onUpdateTestStatus: (testId: string, status: McqTestStatus) => void;
  onTriggerAiJob?: (title: string, module: string) => void;
  onNavigateToResults?: (testId?: string) => void;
}

export const InstructorMcqAssessmentModule: React.FC<InstructorMcqAssessmentModuleProps> = ({
  tests,
  onUpdateScheduleAndActivate,
  onUpdateTestStatus,
  onTriggerAiJob,
  onNavigateToResults,
}) => {
  const [selectedTestForSchedule, setSelectedTestForSchedule] = useState<McqAssessmentTest | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [announcementText, setAnnouncementText] = useState('');
  const [activeAnnouncementToast, setActiveAnnouncementToast] = useState<string | null>(null);

  // Active tests
  const activeTest = tests.find((t) => t.status === 'Active');
  const approvedTests = tests.filter((t) => t.status === 'Scheduled' || t.isApprovedForInstructor);
  const otherTests = tests.filter((t) => t.status !== 'Active');

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleBroadcastAnnouncement = () => {
    if (!announcementText.trim()) return;
    setActiveAnnouncementToast(announcementText);
    onTriggerAiJob?.(`Broadcast proctoring announcement: "${announcementText}" to all 68 active student terminals`, 'Live Proctoring Alert');
    setAnnouncementText('');
    setTimeout(() => setActiveAnnouncementToast(null), 4000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* 1. LIVE ACTIVE TEST BANNER (IF ANY TEST IS ACTIVE) */}
      {activeTest ? (
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 rounded-2xl p-6 text-white shadow-lg border border-emerald-500/30 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                </span>
                <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-400 bg-emerald-900/50 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                  Live Test In Progress
                </span>
                <span className="text-xs text-slate-300">
                  {activeTest.courseCode} — {activeTest.courseTitle}
                </span>
              </div>

              {/* Secure Test Code in Header */}
              <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-xl border border-white/10">
                <Key className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-xs text-slate-300">Passcode:</span>
                <span className="font-mono font-bold text-emerald-300 tracking-wider">
                  {activeTest.secureTestCode}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(activeTest.secureTestCode)}
                  className="text-slate-400 hover:text-white p-1 transition-colors cursor-pointer"
                  title="Copy Test Code"
                >
                  {copiedCode === activeTest.secureTestCode ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div>
                <h2 className="text-xl font-extrabold text-white tracking-tight">{activeTest.testName}</h2>
                <p className="text-xs text-slate-300 mt-1">
                  Scheduled Window: <strong>{activeTest.schedule?.scheduledWindowText || 'Active Session'}</strong> •
                  Batch: <strong>{activeTest.batch}</strong>
                </p>
              </div>

              {/* Action: End Test or Extend */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onUpdateTestStatus(activeTest.id, 'Closed');
                    onTriggerAiJob?.(`Instructor closed active test session "${activeTest.testName}"`, 'MCQ Workflow');
                  }}
                  className="px-4 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  End & Finalize Submissions
                </button>
              </div>
            </div>

            {/* Real-time Participation Dashboard */}
            {activeTest.liveStats && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/10 backdrop-blur-xs p-3 rounded-xl border border-white/10">
                  <div className="text-xs text-emerald-200 font-medium">In Progress</div>
                  <div className="text-2xl font-bold text-white mt-0.5">
                    {activeTest.liveStats.inProgress}
                    <span className="text-xs text-slate-300 font-normal"> / {activeTest.liveStats.totalEnrolled}</span>
                  </div>
                  <div className="w-full bg-white/20 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div
                      className="bg-emerald-400 h-full rounded-full transition-all"
                      style={{ width: `${(activeTest.liveStats.inProgress / activeTest.liveStats.totalEnrolled) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-xs p-3 rounded-xl border border-white/10">
                  <div className="text-xs text-blue-200 font-medium">Submitted & Auto-Graded</div>
                  <div className="text-2xl font-bold text-white mt-0.5">{activeTest.liveStats.submitted}</div>
                  <div className="text-[11px] text-slate-300 mt-1">100% MCQ Key verified</div>
                </div>

                <div className="bg-white/10 backdrop-blur-xs p-3 rounded-xl border border-white/10">
                  <div className="text-xs text-amber-200 font-medium">Not Started</div>
                  <div className="text-2xl font-bold text-white mt-0.5">{activeTest.liveStats.notStarted}</div>
                  <div className="text-[11px] text-slate-300 mt-1">Passcode pending entry</div>
                </div>

                <div className="bg-white/10 backdrop-blur-xs p-3 rounded-xl border border-white/10">
                  <div className="text-xs text-purple-200 font-medium">Current Average Score</div>
                  <div className="text-2xl font-bold text-emerald-300 mt-0.5">
                    {activeTest.liveStats.averageScorePercentage}%
                  </div>
                  <div className="text-[11px] text-slate-300 mt-1">
                    High: {activeTest.liveStats.highestScore} / {activeTest.totalMarks}
                  </div>
                </div>
              </div>
            )}

            {/* Broadcast live alert */}
            <div className="pt-2 flex items-center gap-2">
              <input
                type="text"
                value={announcementText}
                onChange={(e) => setAnnouncementText(e.target.value)}
                placeholder="Broadcast instant hint or time warning to all 68 active student screens..."
                className="flex-1 px-3.5 py-1.5 text-xs bg-white/10 border border-white/15 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <button
                type="button"
                onClick={handleBroadcastAnnouncement}
                className="px-3 py-1.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <BellRing className="w-3.5 h-3.5" />
                <span>Broadcast Alert</span>
              </button>
            </div>

            {activeAnnouncementToast && (
              <div className="p-2.5 bg-emerald-500/20 border border-emerald-400/40 rounded-xl text-xs text-emerald-200 flex items-center gap-2 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Alert successfully pushed: "{activeAnnouncementToast}"</span>
              </div>
            )}
          </div>
        </div>
      ) : null}

      {/* 2. APPROVED TESTS READY FOR INSTRUCTOR ACTIVATION */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-600" />
              Approved MCQ Assessments for Classroom Activation
            </h3>
            <p className="text-xs text-slate-500">
              Select coordinator-approved assessments to configure test windows, generate student passcodes, and launch sessions.
            </p>
          </div>
          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100">
            {approvedTests.length} Ready Tests
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {approvedTests.map((test) => {
            const isTestCurrentlyActive = test.status === 'Active';
            return (
              <div
                key={test.id}
                className={`p-5 rounded-2xl border transition-all space-y-4 flex flex-col justify-between ${
                  isTestCurrentlyActive
                    ? 'bg-emerald-50/50 border-emerald-300 ring-2 ring-emerald-500/10'
                    : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-xs'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                      {test.testCode}
                    </span>
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                        isTestCurrentlyActive
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {isTestCurrentlyActive ? 'Active Live' : 'Scheduled & Approved'}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 leading-snug">{test.testName}</h4>
                  
                  {/* Detailed Specs */}
                  <div className="text-xs text-slate-600 space-y-1 pt-1 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Scheduled window:</span>
                      <span className="font-semibold text-slate-800">
                        {test.schedule?.scheduledWindowText || 'Pending instructor window'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Duration:</span>
                      <span className="font-semibold text-slate-800">
                        {test.schedule?.durationMinutes || 45} Minutes
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Eligible Students:</span>
                      <span className="font-semibold text-slate-800">
                        {test.eligibleStudentsCount} Enrolled ({test.batch})
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Test Status:</span>
                      <span className="font-bold text-indigo-700">{test.status}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar: Secure Code + CTA Button */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <Key className="w-3.5 h-3.5 text-slate-500" />
                    <span className="text-xs text-slate-500 font-medium">Passcode:</span>
                    <span className="font-mono font-bold text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {test.secureTestCode}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {onNavigateToResults && (
                      <button
                        type="button"
                        onClick={() => onNavigateToResults(test.id)}
                        className="px-3 py-1.5 text-xs font-bold bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-xl transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>Results</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedTestForSchedule(test)}
                      className="px-3 py-1.5 text-xs font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-xl transition-colors cursor-pointer"
                    >
                      Configure
                    </button>

                    {!isTestCurrentlyActive ? (
                      <button
                        type="button"
                        onClick={() => setSelectedTestForSchedule(test)}
                        className="px-3.5 py-1.5 text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl shadow-2xs transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>Activate Test</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onUpdateTestStatus(test.id, 'Closed')}
                        className="px-3 py-1.5 text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl transition-colors cursor-pointer"
                      >
                        Close Test
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal for instructor schedule config & activation */}
      {selectedTestForSchedule && (
        <ConfigureTestScheduleModal
          isOpen={true}
          onClose={() => setSelectedTestForSchedule(null)}
          test={selectedTestForSchedule}
          onUpdateScheduleAndActivate={onUpdateScheduleAndActivate}
          onTriggerAiJob={onTriggerAiJob}
        />
      )}
    </div>
  );
};
