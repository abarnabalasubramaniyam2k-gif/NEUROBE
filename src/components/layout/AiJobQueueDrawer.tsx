import React, { useState } from 'react';
import {
  Sparkles,
  X,
  RefreshCw,
  CheckCircle2,
  Clock,
  AlertCircle,
  Play,
  RotateCcw,
  Zap,
  BookOpen,
  Target,
  Layers,
  Calendar,
  FileText,
  HelpCircle,
  ScanLine,
  User,
  ExternalLink,
  Ban,
  ChevronRight,
  Filter,
  Search,
  PlusCircle,
  Check
} from 'lucide-react';
import { AiJobCategory, AiJobItem, AiJobState } from '../../types';
import { AiJobResultModal } from './AiJobResultModal';

interface AiJobQueueDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  jobs: AiJobItem[];
  onTriggerNewJob: (title: string, module: string, jobType?: AiJobCategory, course?: string) => void;
  onRetryJob: (id: string) => void;
  onCancelJob?: (id: string) => void;
  onNavigateToModule?: (moduleId: string) => void;
}

export const AiJobQueueDrawer: React.FC<AiJobQueueDrawerProps> = ({
  isOpen,
  onClose,
  jobs,
  onTriggerNewJob,
  onRetryJob,
  onCancelJob,
  onNavigateToModule,
}) => {
  const [selectedTab, setSelectedTab] = useState<'all' | 'active' | 'completed' | 'failed'>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedResultJob, setSelectedResultJob] = useState<AiJobItem | null>(null);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);

  // Quick simulation state
  const [simJobType, setSimJobType] = useState<AiJobCategory>('Syllabus Extraction');
  const [simCourse, setSimCourse] = useState<string>('CS301 - Data Structures & Algorithms');

  if (!isOpen) return null;

  const activeCount = jobs.filter((j) => j.state === 'Processing' || j.state === 'Queued').length;
  const completedCount = jobs.filter((j) => j.state === 'Completed').length;
  const failedCount = jobs.filter((j) => j.state === 'Failed' || j.state === 'Cancelled').length;

  // Filtered jobs list
  const filteredJobs = jobs.filter((job) => {
    // Tab filter
    if (selectedTab === 'active' && !(job.state === 'Processing' || job.state === 'Queued')) {
      return false;
    }
    if (selectedTab === 'completed' && job.state !== 'Completed') {
      return false;
    }
    if (selectedTab === 'failed' && !(job.state === 'Failed' || job.state === 'Cancelled')) {
      return false;
    }

    // Type filter
    if (selectedType !== 'all' && job.jobType !== selectedType) {
      return false;
    }

    // Course filter
    if (selectedCourse !== 'all' && !job.course.includes(selectedCourse)) {
      return false;
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = job.title.toLowerCase().includes(q);
      const matchCourse = job.course.toLowerCase().includes(q);
      const matchRequester = job.initiatedBy.toLowerCase().includes(q);
      const matchType = job.jobType.toLowerCase().includes(q);
      if (!matchTitle && !matchCourse && !matchRequester && !matchType) {
        return false;
      }
    }

    return true;
  });

  const getJobTypeIcon = (type: AiJobCategory) => {
    switch (type) {
      case 'Syllabus Extraction':
        return <BookOpen className="w-4 h-4 text-blue-600" />;
      case 'CO–PO Mapping':
        return <Target className="w-4 h-4 text-purple-600" />;
      case 'Topic Structuring':
        return <Layers className="w-4 h-4 text-emerald-600" />;
      case 'Lesson Plan':
        return <Calendar className="w-4 h-4 text-amber-600" />;
      case 'Material Generation':
        return <Sparkles className="w-4 h-4 text-cyan-600" />;
      case 'Question Generation':
        return <HelpCircle className="w-4 h-4 text-violet-600" />;
      case 'Marks Extraction':
        return <ScanLine className="w-4 h-4 text-rose-600" />;
    }
  };

  const getJobTypeBadgeStyle = (type: AiJobCategory) => {
    switch (type) {
      case 'Syllabus Extraction':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'CO–PO Mapping':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Topic Structuring':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'Lesson Plan':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'Material Generation':
        return 'bg-cyan-50 text-cyan-800 border-cyan-200';
      case 'Question Generation':
        return 'bg-violet-50 text-violet-700 border-violet-200';
      case 'Marks Extraction':
        return 'bg-rose-50 text-rose-800 border-rose-200';
    }
  };

  const getStatusBadge = (state: AiJobState) => {
    switch (state) {
      case 'Completed':
        return (
          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Completed
          </span>
        );
      case 'Processing':
        return (
          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200 flex items-center gap-1 animate-pulse">
            <RefreshCw className="w-3 h-3 text-purple-600 animate-spin" />
            Processing
          </span>
        );
      case 'Queued':
        return (
          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-600" />
            Queued
          </span>
        );
      case 'Failed':
        return (
          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200 flex items-center gap-1">
            <AlertCircle className="w-3 h-3 text-rose-600" />
            Failed
          </span>
        );
      case 'Cancelled':
        return (
          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200 flex items-center gap-1">
            <Ban className="w-3 h-3 text-slate-500" />
            Cancelled
          </span>
        );
    }
  };

  const jobCategories: { id: string; label: string }[] = [
    { id: 'all', label: 'All Job Types' },
    { id: 'Syllabus Extraction', label: 'Syllabus Extraction' },
    { id: 'CO–PO Mapping', label: 'CO–PO Mapping' },
    { id: 'Topic Structuring', label: 'Topic Structuring' },
    { id: 'Lesson Plan', label: 'Lesson Plan' },
    { id: 'Material Generation', label: 'Material Generation' },
    { id: 'Question Generation', label: 'Question Generation' },
    { id: 'Marks Extraction', label: 'Marks Extraction' },
  ];

  const handleSimulateSubmit = () => {
    let title = `${simJobType} Task`;
    let targetModule = 'course_workspace';

    switch (simJobType) {
      case 'Syllabus Extraction':
        title = `Syllabus Outcome Extraction & Module Mapping`;
        targetModule = 'course_workspace';
        break;
      case 'CO–PO Mapping':
        title = `OBE Criterion 3 Correlation & Matrix Generator`;
        targetModule = 'copo_matrix';
        break;
      case 'Topic Structuring':
        title = `DAG Topic Graph & Prerequisite Synthesizer`;
        targetModule = 'course_workspace';
        break;
      case 'Lesson Plan':
        title = `45-Hour Outcome-Based Lesson Plan`;
        targetModule = 'course_workspace';
        break;
      case 'Material Generation':
        title = `Lecture Notes & Concept Flashcards`;
        targetModule = 'course_workspace';
        break;
      case 'Question Generation':
        title = `Bloom-Aligned CIA Question Bank`;
        targetModule = 'question_bank';
        break;
      case 'Marks Extraction':
        title = `Optical Answer Script Mark Extraction`;
        targetModule = 'ocr_marks';
        break;
    }

    onTriggerNewJob(title, targetModule, simJobType, simCourse);
    setIsSimulatorOpen(false);
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-2xs animate-in fade-in duration-200"
        onClick={onClose}
      >
        <div
          className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col border-l border-purple-200 animate-in slide-in-from-right duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-5 flex items-center justify-between border-b border-purple-900 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center relative">
                <Sparkles className="w-5 h-5 text-purple-300 animate-pulse" />
                {activeCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-purple-500 text-white font-black text-[9px] flex items-center justify-center ring-2 ring-[#0F172A]">
                    {activeCount}
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-bold text-base text-white tracking-tight flex items-center gap-2">
                  NEURO AI Activity Drawer
                </h3>
                <p className="text-xs text-purple-200">
                  Contextual Background Jobs & Academic Task Queue
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Engine Status & Compute Ribbon */}
          <div className="bg-purple-50/80 px-4 py-2.5 border-b border-purple-100 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-bold text-purple-950">Engine:</span>
              <span className="text-emerald-700 font-semibold">Online</span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-600 text-[11px]">3 Compute Workers</span>
            </div>

            <button
              type="button"
              onClick={() => setIsSimulatorOpen(!isSimulatorOpen)}
              className="px-2.5 py-1 text-[11px] font-bold text-purple-700 bg-white border border-purple-200 rounded-lg hover:bg-purple-100 flex items-center gap-1 shadow-2xs cursor-pointer transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5 text-purple-600" />
              <span>Launch AI Job</span>
            </button>
          </div>

          {/* New Job Launch Simulator Form */}
          {isSimulatorOpen && (
            <div className="p-4 bg-purple-50/95 border-b border-purple-200 space-y-3 animate-in fade-in duration-150 text-xs shrink-0">
              <div className="flex items-center justify-between">
                <span className="font-bold text-purple-950 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-purple-600" />
                  Trigger Contextual Academic AI Job
                </span>
                <button
                  type="button"
                  onClick={() => setIsSimulatorOpen(false)}
                  className="text-[10px] text-purple-700 hover:underline cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    AI Job Category:
                  </label>
                  <select
                    value={simJobType}
                    onChange={(e) => setSimJobType(e.target.value as AiJobCategory)}
                    className="w-full px-2.5 py-1.5 bg-white border border-purple-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-purple-400"
                  >
                    <option value="Syllabus Extraction">1. Syllabus Extraction</option>
                    <option value="CO–PO Mapping">2. CO–PO Mapping</option>
                    <option value="Topic Structuring">3. Topic Structuring</option>
                    <option value="Lesson Plan">4. Lesson Plan</option>
                    <option value="Material Generation">5. Material Generation</option>
                    <option value="Question Generation">6. Question Generation</option>
                    <option value="Marks Extraction">7. Marks Extraction</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Target Course:
                  </label>
                  <select
                    value={simCourse}
                    onChange={(e) => setSimCourse(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-purple-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-purple-400"
                  >
                    <option value="CS301 - Data Structures & Algorithms">CS301 - Data Structures</option>
                    <option value="CS302 - Database Management Systems">CS302 - Database Systems</option>
                    <option value="CS303 - Operating Systems">CS303 - Operating Systems</option>
                    <option value="CS304 - Computer Networks">CS304 - Computer Networks</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleSimulateSubmit}
                  className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg text-xs shadow-2xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Execute Job in Background</span>
                </button>
              </div>
            </div>
          )}

          {/* Status Tabs Ribbon */}
          <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-xl overflow-x-auto">
              <button
                type="button"
                onClick={() => setSelectedTab('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedTab === 'all'
                    ? 'bg-white text-indigo-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>All ({jobs.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedTab('active')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  selectedTab === 'active'
                    ? 'bg-white text-purple-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Active</span>
                {activeCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-purple-100 text-purple-700 font-black">
                    {activeCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setSelectedTab('completed')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedTab === 'completed'
                    ? 'bg-white text-emerald-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Completed ({completedCount})</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedTab('failed')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedTab === 'failed'
                    ? 'bg-white text-rose-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Failed ({failedCount})</span>
              </button>
            </div>
          </div>

          {/* Type Filter Carousel & Search */}
          <div className="px-4 py-2 border-b border-slate-100 bg-white space-y-2 shrink-0">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by course, job title, or requester..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            {/* Filter Pills */}
            <div className="overflow-x-auto flex items-center gap-1.5 pb-1 scrollbar-none">
              {jobCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedType(cat.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedType === cat.id
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Job List Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filteredJobs.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-400 flex items-center justify-center mx-auto">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-700">No AI Jobs Found</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {selectedTab === 'active'
                      ? 'No active background tasks currently running.'
                      : 'No AI jobs matching the selected filters.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTab('all');
                    setSelectedType('all');
                    setSelectedCourse('all');
                    setSearchQuery('');
                  }}
                  className="px-3 py-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              filteredJobs.map((job) => {
                return (
                  <div
                    key={job.id}
                    className={`p-4 rounded-2xl border transition-all space-y-3 relative group ${
                      job.state === 'Processing'
                        ? 'bg-purple-50/40 border-purple-200 shadow-sm'
                        : job.state === 'Failed'
                        ? 'bg-rose-50/30 border-rose-200 shadow-2xs'
                        : 'bg-white border-slate-200 shadow-2xs hover:border-slate-300'
                    }`}
                  >
                    {/* Top Row: Category Icon, Job Type Badge, Course Code, and Status */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="p-1.5 rounded-lg bg-white shadow-2xs border border-slate-200/80">
                          {getJobTypeIcon(job.jobType)}
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${getJobTypeBadgeStyle(
                            job.jobType
                          )}`}
                        >
                          {job.jobType}
                        </span>
                        <span className="text-[10px] font-bold font-mono text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
                          {job.courseCode || job.course.split('-')[0].trim()}
                        </span>
                      </div>

                      <div className="shrink-0">{getStatusBadge(job.state)}</div>
                    </div>

                    {/* Job Title & Course Info */}
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 leading-snug tracking-tight">
                        {job.title}
                      </h4>
                      <p className="text-[11px] text-slate-600 font-medium mt-1 flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-slate-400" />
                        <span className="truncate">{job.course}</span>
                      </p>
                    </div>

                    {/* Live Progress Bar for Processing State */}
                    {job.state === 'Processing' && (
                      <div className="space-y-1.5 p-2.5 bg-white rounded-xl border border-purple-100 shadow-2xs">
                        <div className="flex items-center justify-between text-[11px] font-medium text-purple-950">
                          <span className="flex items-center gap-1.5">
                            <RefreshCw className="w-3 h-3 animate-spin text-purple-600" />
                            <span>Synthesizing neural tensor embeddings...</span>
                          </span>
                          <span className="font-bold text-purple-700">{job.progress}%</span>
                        </div>
                        <div className="w-full bg-purple-100/70 rounded-full h-1.5 overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-purple-600 to-indigo-600 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${job.progress}%` }}
                          />
                        </div>
                        {job.estimatedRemaining && (
                          <div className="text-[10px] text-purple-700 text-right">
                            Est. Remaining: {job.estimatedRemaining}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Queued Position Indicator */}
                    {job.state === 'Queued' && (
                      <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-xs flex items-center justify-between text-amber-900">
                        <div className="flex items-center gap-1.5 font-semibold text-[11px]">
                          <Clock className="w-3.5 h-3.5 text-amber-600" />
                          <span>Position in Academic Compute Queue:</span>
                        </div>
                        <span className="font-bold text-xs bg-white px-2 py-0.5 rounded-md border border-amber-200 shadow-2xs">
                          #{job.queuePosition || 1} in Queue
                        </span>
                      </div>
                    )}

                    {/* Failed Error Message Panel */}
                    {job.state === 'Failed' && (
                      <div className="p-2.5 bg-rose-50 rounded-xl border border-rose-200 text-xs space-y-1 text-rose-900">
                        <div className="flex items-center gap-1.5 font-bold text-[11px] text-rose-800">
                          <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                          <span>Failure Reason:</span>
                        </div>
                        <p className="text-[11px] text-rose-700 leading-relaxed font-mono bg-white/80 p-2 rounded-lg border border-rose-100">
                          {job.errorMessage || 'Unknown extraction exception encountered.'}
                        </p>
                      </div>
                    )}

                    {/* Job Details & Summary */}
                    {job.details && job.state !== 'Failed' && (
                      <p className="text-[11px] text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100 leading-relaxed">
                        {job.details}
                      </p>
                    )}

                    {/* Metadata Footer: Requester & Timestamp */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-[10px] text-slate-500">
                      <div className="flex items-center gap-1 truncate max-w-[220px]">
                        <User className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate">By: {job.initiatedBy}</span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0 font-medium">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{job.timestamp}</span>
                      </div>
                    </div>

                    {/* Contextual Action Buttons */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
                      {/* Completed -> View Result */}
                      {job.state === 'Completed' && (
                        <button
                          type="button"
                          onClick={() => setSelectedResultJob(job)}
                          className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-2xs transition-all cursor-pointer flex items-center gap-1.5"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>View Result</span>
                        </button>
                      )}

                      {/* Failed -> Retry */}
                      {job.state === 'Failed' && (
                        <button
                          type="button"
                          onClick={() => onRetryJob(job.id)}
                          className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-2xs transition-all cursor-pointer flex items-center gap-1.5"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Retry Job</span>
                        </button>
                      )}

                      {/* Processing or Queued -> Cancel */}
                      {(job.state === 'Processing' || job.state === 'Queued') && onCancelJob && (
                        <button
                          type="button"
                          onClick={() => onCancelJob(job.id)}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 text-xs font-bold rounded-xl border border-slate-200 transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          <Ban className="w-3 h-3" />
                          <span>Cancel</span>
                        </button>
                      )}

                      {/* Cancelled -> Restart */}
                      {job.state === 'Cancelled' && (
                        <button
                          type="button"
                          onClick={() => onRetryJob(job.id)}
                          className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Restart</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Info */}
          <div className="p-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 px-5 shrink-0">
            <span>
              {jobs.length} total tasks logged | {completedCount} completed
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* Detailed Result Inspection Modal */}
      <AiJobResultModal
        job={selectedResultJob}
        isOpen={Boolean(selectedResultJob)}
        onClose={() => setSelectedResultJob(null)}
        onNavigateToModule={onNavigateToModule}
      />
    </>
  );
};
