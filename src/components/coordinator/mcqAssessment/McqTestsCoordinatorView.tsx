import React, { useState } from 'react';
import {
  Sparkles,
  Plus,
  Search,
  SlidersHorizontal,
  CheckCircle2,
  Clock,
  Play,
  FileCheck,
  Archive,
  Layers,
  Users,
  Key,
  ShieldCheck,
  AlertCircle,
  Eye,
  Trash2,
  Copy,
  ChevronRight,
  BrainCircuit,
  Filter,
  Check,
  ExternalLink
} from 'lucide-react';
import { McqAssessmentTest, McqTestStatus } from './mcqAssessmentTypes';
import { QuestionBankItem } from '../questionBank/questionBankTypes';
import { CreateMcqTestModal } from './CreateMcqTestModal';
import { ConfigureTestScheduleModal } from './ConfigureTestScheduleModal';

interface McqTestsCoordinatorViewProps {
  courseCode: string;
  courseTitle: string;
  tests: McqAssessmentTest[];
  questionBank: QuestionBankItem[];
  onSaveTest: (test: McqAssessmentTest, generatedQuestions?: QuestionBankItem[]) => void;
  onUpdateTestStatus: (testId: string, status: McqTestStatus) => void;
  onUpdateScheduleAndActivate: (
    testId: string,
    schedule: any,
    secureCode: string,
    activateNow: boolean
  ) => void;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const McqTestsCoordinatorView: React.FC<McqTestsCoordinatorViewProps> = ({
  courseCode,
  courseTitle,
  tests,
  questionBank,
  onSaveTest,
  onUpdateTestStatus,
  onUpdateScheduleAndActivate,
  onTriggerAiJob,
}) => {
  const [selectedStatusTab, setSelectedStatusTab] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedTestForSchedule, setSelectedTestForSchedule] = useState<McqAssessmentTest | null>(null);
  const [inspectingTest, setInspectingTest] = useState<McqAssessmentTest | null>(null);

  // Status counts
  const countByStatus = {
    All: tests.length,
    Draft: tests.filter((t) => t.status === 'Draft').length,
    Scheduled: tests.filter((t) => t.status === 'Scheduled').length,
    Active: tests.filter((t) => t.status === 'Active').length,
    Closed: tests.filter((t) => t.status === 'Closed').length,
    Published: tests.filter((t) => t.status === 'Published').length,
    Archived: tests.filter((t) => t.status === 'Archived').length,
  };

  const filteredTests = tests.filter((test) => {
    if (selectedStatusTab !== 'All' && test.status !== selectedStatusTab) {
      return false;
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        test.testName.toLowerCase().includes(q) ||
        test.testCode.toLowerCase().includes(q) ||
        test.secureTestCode.toLowerCase().includes(q) ||
        test.instructions.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getStatusBadge = (status: McqTestStatus) => {
    switch (status) {
      case 'Draft':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-300 flex items-center gap-1">
            <Clock className="w-3 h-3" /> Draft Specification
          </span>
        );
      case 'Scheduled':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-1">
            <Clock className="w-3 h-3 text-blue-600" /> Scheduled & Approved
          </span>
        );
      case 'Active':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-300 flex items-center gap-1.5 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Active Session
          </span>
        );
      case 'Closed':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-300 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-amber-600" /> Closed (Graded)
          </span>
        );
      case 'Published':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-purple-600" /> Published (OBE Sync)
          </span>
        );
      case 'Archived':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-500 border border-slate-200 flex items-center gap-1">
            <Archive className="w-3 h-3" /> Archived
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner & Primary CTA */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-md border border-slate-800 relative overflow-hidden flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 uppercase">
              Coordinator Assessment Engine
            </span>
            <span className="text-xs text-indigo-300 font-semibold">• Outcome-Based Testing Pool</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Continuous MCQ Assessments & Diagnostic Tests ({courseCode})
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl">
            Design cognitive Bloom-calibrated MCQ tests from the verified Question Bank pool, validate constraint sufficiency, or synthesize missing items via NEURO AI.
          </p>
        </div>

        <div className="flex items-center gap-3 z-10">
          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2.5 text-xs font-bold bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer hover:scale-[1.02]"
          >
            <Plus className="w-4 h-4" />
            <span>Create Test</span>
          </button>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Status Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'All', label: 'All Tests' },
              { id: 'Draft', label: 'Draft' },
              { id: 'Scheduled', label: 'Scheduled' },
              { id: 'Active', label: 'Active' },
              { id: 'Closed', label: 'Closed' },
              { id: 'Published', label: 'Published' },
              { id: 'Archived', label: 'Archived' },
            ].map((tab) => {
              const count = countByStatus[tab.id as keyof typeof countByStatus] ?? 0;
              const isActive = selectedStatusTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedStatusTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by test name, code..."
              className="w-full pl-9 pr-3.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800"
            />
          </div>
        </div>

        {/* Tests List */}
        {filteredTests.length === 0 ? (
          <div className="py-12 text-center text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-300 space-y-3">
            <FileCheck className="w-8 h-8 text-slate-400 mx-auto" />
            <div className="text-sm font-bold text-slate-700">No MCQ assessments found in this view</div>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No tests match the current filter "{selectedStatusTab}". Create a new test or switch filter categories.
            </p>
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              className="px-4 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create New Test</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredTests.map((test) => (
              <div
                key={test.id}
                className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-indigo-200 hover:shadow-sm transition-all space-y-4"
              >
                {/* Header row */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
                        {test.testCode}
                      </span>
                      {getStatusBadge(test.status)}
                      <span className="text-[11px] text-slate-500 font-medium">
                        Created {test.createdAt} • by {test.createdBy}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{test.testName}</h3>
                  </div>

                  {/* Top Right Quick Actions */}
                  <div className="flex items-center gap-2">
                    {test.status === 'Draft' && (
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateTestStatus(test.id, 'Scheduled');
                          onTriggerAiJob?.(`Approved MCQ Assessment "${test.testName}" for Instructor deployment`, 'MCQ Workflow');
                        }}
                        className="px-3 py-1.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-2xs flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Approve for Instructor</span>
                      </button>
                    )}

                    {(test.status === 'Scheduled' || test.status === 'Draft') && (
                      <button
                        type="button"
                        onClick={() => setSelectedTestForSchedule(test)}
                        className="px-3 py-1.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Clock className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Configure / Schedule</span>
                      </button>
                    )}

                    {test.status === 'Active' && (
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateTestStatus(test.id, 'Closed');
                          onTriggerAiJob?.(`Closed active test session for "${test.testName}"`, 'MCQ Workflow');
                        }}
                        className="px-3 py-1.5 text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>End & Close Test</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50/80 p-3 rounded-xl border border-slate-100 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[11px]">Assessment Structure</span>
                    <span className="font-bold text-slate-800">
                      {test.numberOfQuestions} Qs ({test.totalMarks} Marks)
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Cognitive Bloom Ratio</span>
                    <span className="font-bold text-slate-800">
                      K1/K2: {test.knowledgeRatio.k1k2RememberUnderstand}% | K3: {test.knowledgeRatio.k3Apply}% | K4: {test.knowledgeRatio.k4Analyze}%
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Target Batch & Enrolled</span>
                    <span className="font-bold text-slate-800">
                      {test.eligibleStudentsCount} Students (CSE-A & B)
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Secure Passcode</span>
                    <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {test.secureTestCode}
                    </span>
                  </div>
                </div>

                {/* Unit and Topic badges */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-slate-500 text-[11px] font-semibold">Unit Scope:</span>
                    {test.unitConstraints.map((u) => (
                      <span key={u} className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold text-[11px]">
                        Unit {u}
                      </span>
                    ))}
                    {test.topicConstraints.length > 0 && (
                      <span className="text-slate-400 text-[11px] ml-1">
                        • {test.topicConstraints.length} selected topics
                      </span>
                    )}
                  </div>

                  {test.schedule && (
                    <div className="text-slate-600 text-[11px] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{test.schedule.scheduledWindowText}</span>
                    </div>
                  )}
                </div>

                {/* Live Stats Bar if Active */}
                {test.status === 'Active' && test.liveStats && (
                  <div className="p-3 bg-emerald-950 text-white rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                      <span className="font-bold text-emerald-300">Live Test In Progress</span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-200">
                      <span>In Progress: <strong className="text-white">{test.liveStats.inProgress}</strong></span>
                      <span>Submitted: <strong className="text-white">{test.liveStats.submitted}</strong></span>
                      <span>Not Started: <strong className="text-white">{test.liveStats.notStarted}</strong></span>
                      <span>Avg Score: <strong className="text-emerald-300">{test.liveStats.averageScorePercentage}%</strong></span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <CreateMcqTestModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        courseCode={courseCode}
        courseTitle={courseTitle}
        questionBank={questionBank}
        onSaveTest={onSaveTest}
        onTriggerAiJob={onTriggerAiJob}
      />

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
