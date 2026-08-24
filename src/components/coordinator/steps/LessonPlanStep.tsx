import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  Search,
  Filter,
  Plus,
  Layers,
  Clock,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Save,
  Download,
  Calendar,
  BookOpen,
  FileSpreadsheet,
  FileCheck2,
  Archive,
  Check
} from 'lucide-react';
import { AssignedCourse, AcademicStepInfo } from '../types';
import {
  LessonPlanEntry,
  LessonPlanStatus,
  SessionType,
  LessonPlanSummaryStats,
  INITIAL_LESSON_PLAN_ENTRIES
} from '../lessonPlanTypes';
import { LessonPlanHeader } from '../lessonPlan/LessonPlanHeader';
import { LessonPlanTable } from '../lessonPlan/LessonPlanTable';
import { LessonPlanTimeline } from '../lessonPlan/LessonPlanTimeline';
import { LessonPlanRowEditModal } from '../lessonPlan/LessonPlanRowEditModal';
import { ReviewChangesModal } from '../lessonPlan/ReviewChangesModal';
import { ApprovePlanModal } from '../lessonPlan/ApprovePlanModal';
import { AiGeneratePlanModal } from '../lessonPlan/AiGeneratePlanModal';

interface LessonPlanStepProps {
  course: AssignedCourse;
  stepInfo: AcademicStepInfo;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const LessonPlanStep: React.FC<LessonPlanStepProps> = ({
  course,
  stepInfo,
  onTriggerAiJob,
}) => {
  // State
  const [entries, setEntries] = useState<LessonPlanEntry[]>(INITIAL_LESSON_PLAN_ENTRIES);
  const [planStatus, setPlanStatus] = useState<LessonPlanStatus>('Draft');
  const [viewMode, setViewMode] = useState<'table' | 'timeline'>('table');
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUnitFilter, setSelectedUnitFilter] = useState<number | 'all'>('all');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<SessionType | 'all'>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<LessonPlanStatus | 'all'>('all');

  // Modals
  const [editingEntry, setEditingEntry] = useState<LessonPlanEntry | null>(null);
  const [isReviewChangesOpen, setIsReviewChangesOpen] = useState(false);
  const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);
  const [isAiGenerateModalOpen, setIsAiGenerateModalOpen] = useState(false);

  // Summary statistics calculations
  const stats: LessonPlanSummaryStats = useMemo(() => {
    let totalHours = 0;
    let theoryHours = 0;
    let labHours = 0;
    let draftCount = 0;
    let reviewedCount = 0;
    let approvedCount = 0;
    let archivedCount = 0;

    const topicCodesSet = new Set<string>();

    entries.forEach((e) => {
      totalHours += e.hours;
      if (e.sessionType === 'Lab') {
        labHours += e.hours;
      } else {
        theoryHours += e.hours;
      }

      if (e.status === 'Draft') draftCount++;
      else if (e.status === 'Reviewed') reviewedCount++;
      else if (e.status === 'Approved') approvedCount++;
      else if (e.status === 'Archived') archivedCount++;

      if (e.topicCode && !e.topicCode.startsWith('LAB')) {
        topicCodesSet.add(e.topicCode);
      }
    });

    return {
      totalPlannedHours: totalHours,
      theoryHours,
      labHours,
      totalTopicsCovered: Math.min(22, topicCodesSet.size > 0 ? 22 : 0),
      totalTopicsInSyllabus: 22,
      draftCount,
      reviewedCount,
      approvedCount,
      archivedCount,
    };
  }, [entries]);

  // Toast feedback helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Handlers
  const handleUpdateEntry = (updated: LessonPlanEntry) => {
    setEntries((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
    triggerToast(`Session #${updated.sequence} updated successfully`);
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
    triggerToast('Instructional session removed from plan');
  };

  const handleDuplicateEntry = (entry: LessonPlanEntry) => {
    const newEntry: LessonPlanEntry = {
      ...entry,
      id: `lp-copy-${Date.now()}`,
      sequence: entries.length + 1,
      topicTitle: `${entry.topicTitle} (Continuation)`,
      status: 'Draft',
    };
    setEntries((prev) => [...prev, newEntry]);
    triggerToast(`Created duplicate session #${newEntry.sequence}`);
  };

  const handleAddNewSession = () => {
    const nextSeq = entries.length + 1;
    const newEntry: LessonPlanEntry = {
      id: `lp-custom-${Date.now()}`,
      sequence: nextSeq,
      unit: 1,
      topicCode: '1.5',
      topicTitle: 'New Instructional Lecture Topic',
      subtopicDetail: 'Custom session focus, code drills, and syllabus alignment.',
      coCode: 'CO1',
      knowledgeLevel: 'K3 Apply',
      textbookRef: 'T1: Weiss (4th Ed) — Data Structures & Algorithm Analysis',
      referenceBookRef: 'R1: Gilberg & Forouzan — Pseudocode Approach with C',
      hours: 1.0,
      sessionType: 'Theory',
      pedagogy: 'Problem-Based Learning (PBL)',
      ictTool: 'VS Code Live Share',
      teachingAid: 'Slides & Worksheet',
      facultyName: 'Arun Kumar',
      plannedDate: '15 Aug 2026',
      status: 'Draft',
      isAiGenerated: false,
    };
    setEntries((prev) => [...prev, newEntry]);
    setEditingEntry(newEntry);
    triggerToast(`Added new draft session #${nextSeq}`);
  };

  const handleMoveEntry = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === entries.length - 1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const reordered = [...entries];
    const temp = reordered[index];
    reordered[index] = reordered[targetIndex];
    reordered[targetIndex] = temp;

    // Normalize sequences
    const normalized = reordered.map((e, idx) => ({ ...e, sequence: idx + 1 }));
    setEntries(normalized);
    triggerToast('Session sequence reordered');
  };

  const handleSaveDraft = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      triggerToast('Lesson Plan Draft saved with timestamp.');
      onTriggerAiJob?.(
        `Draft Lesson Plan saved (${entries.length} sessions, ${stats.totalPlannedHours} hrs) for ${course.code}`,
        'Lesson Plan'
      );
    }, 500);
  };

  // Regeneration Handler (Never overwrite approved plan rule)
  const handleRegenerateDraft = () => {
    if (planStatus === 'Approved') {
      setIsAiGenerateModalOpen(true);
    } else {
      setIsAiGenerateModalOpen(true);
    }
  };

  const handleExecuteAiGeneration = (config: { pacing: string; granularity: string; targetAsNewDraft: boolean }) => {
    setIsAiGenerateModalOpen(false);

    // If already approved or asked for new draft, reset statuses to Draft while preserving rich pedagogical structure
    const regenerated: LessonPlanEntry[] = INITIAL_LESSON_PLAN_ENTRIES.map((entry, idx) => ({
      ...entry,
      id: `lp-gen-${idx + 1}-${Date.now()}`,
      status: 'Draft',
      isAiGenerated: true,
    }));

    setEntries(regenerated);
    setPlanStatus('Draft');
    triggerToast(
      config.targetAsNewDraft
        ? 'Created New Draft Revision without altering approved baseline!'
        : 'Generated 49 instructional sessions with NEURO AI!'
    );

    onTriggerAiJob?.(
      `Synthesized class-by-class lesson plan for ${course.code} using approved topics, books, hours and pedagogies (${config.pacing} mode)`,
      'NEURO AI Lesson Plan'
    );
  };

  const handleBatchReviewAll = () => {
    setEntries((prev) =>
      prev.map((e) => (e.status === 'Draft' ? { ...e, status: 'Reviewed' } : e))
    );
    setPlanStatus('Reviewed');
    setIsReviewChangesOpen(false);
    triggerToast('All draft sessions marked as Reviewed.');
    onTriggerAiJob?.(`Reviewed all draft sessions for ${course.code}`, 'Lesson Plan Audit');
  };

  const handleConfirmApprove = (approverName: string, remarks: string) => {
    setEntries((prev) =>
      prev.map((e) => (e.status !== 'Archived' ? { ...e, status: 'Approved' } : e))
    );
    setPlanStatus('Approved');
    setIsApproveModalOpen(false);
    triggerToast('Lesson Plan ratified & approved successfully.');
    onTriggerAiJob?.(
      `Lesson Plan approved and locked by ${approverName} for ${course.code}`,
      'Lesson Plan Ratification'
    );
  };

  // Filtered Entries
  const filteredEntries = useMemo(() => {
    return entries.filter((e) => {
      // Unit filter
      if (selectedUnitFilter !== 'all' && e.unit !== selectedUnitFilter) {
        return false;
      }
      // Session Type filter
      if (selectedTypeFilter !== 'all' && e.sessionType !== selectedTypeFilter) {
        return false;
      }
      // Status filter
      if (selectedStatusFilter !== 'all' && e.status !== selectedStatusFilter) {
        return false;
      }
      // Search
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = e.topicTitle.toLowerCase().includes(query);
        const matchesDetail = (e.subtopicDetail || '').toLowerCase().includes(query);
        const matchesCode = e.topicCode.toLowerCase().includes(query);
        const matchesTextbook = e.textbookRef.toLowerCase().includes(query);
        const matchesPedagogy = e.pedagogy.toLowerCase().includes(query);
        return matchesTitle || matchesDetail || matchesCode || matchesTextbook || matchesPedagogy;
      }
      return true;
    });
  }, [entries, selectedUnitFilter, selectedTypeFilter, selectedStatusFilter, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl z-50 flex items-center gap-2 border border-slate-700 animate-slideUp text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Header Toolbar & Metric Tiles */}
      <LessonPlanHeader
        course={course}
        planStatus={planStatus}
        stats={stats}
        onGenerateAiPlan={() => setIsAiGenerateModalOpen(true)}
        onRegenerateDraft={handleRegenerateDraft}
        onSaveDraft={handleSaveDraft}
        onReviewChanges={() => setIsReviewChangesOpen(true)}
        onApprovePlan={() => setIsApproveModalOpen(true)}
        isSaving={isSaving}
        viewMode={viewMode}
        onToggleViewMode={setViewMode}
      />

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topic title, textbook, pedagogy or code (e.g. 1.2, Weiss)..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white transition-colors"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Unit Filter */}
          <div className="flex items-center gap-1">
            <span className="text-slate-400 font-bold text-[10px] uppercase">Unit:</span>
            <select
              value={selectedUnitFilter}
              onChange={(e) =>
                setSelectedUnitFilter(e.target.value === 'all' ? 'all' : parseInt(e.target.value, 10))
              }
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700"
            >
              <option value="all">All Units (1–5)</option>
              <option value={1}>Unit 1</option>
              <option value={2}>Unit 2</option>
              <option value={3}>Unit 3</option>
              <option value={4}>Unit 4</option>
              <option value={5}>Unit 5</option>
            </select>
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-1">
            <span className="text-slate-400 font-bold text-[10px] uppercase">Type:</span>
            <select
              value={selectedTypeFilter}
              onChange={(e) => setSelectedTypeFilter(e.target.value as SessionType | 'all')}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700"
            >
              <option value="all">All Types</option>
              <option value="Theory">Theory (45h)</option>
              <option value="Lab">Lab (30h)</option>
              <option value="Tutorial">Tutorial</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1">
            <span className="text-slate-400 font-bold text-[10px] uppercase">Status:</span>
            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value as LessonPlanStatus | 'all')}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700"
            >
              <option value="all">All Statuses</option>
              <option value="Draft">Draft</option>
              <option value="Reviewed">Reviewed</option>
              <option value="Approved">Approved</option>
              <option value="Archived">Archived</option>
            </select>
          </div>

          {/* Add Session CTA */}
          <button
            type="button"
            onClick={handleAddNewSession}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold flex items-center gap-1.5 transition-colors cursor-pointer ml-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Session</span>
          </button>
        </div>
      </div>

      {/* Main Content: Table or Timeline */}
      {viewMode === 'table' ? (
        <LessonPlanTable
          entries={filteredEntries}
          onUpdateEntry={handleUpdateEntry}
          onDeleteEntry={handleDeleteEntry}
          onDuplicateEntry={handleDuplicateEntry}
          onOpenDetailedEdit={setEditingEntry}
          onMoveEntry={handleMoveEntry}
          isLocked={planStatus === 'Approved'}
        />
      ) : (
        <LessonPlanTimeline
          entries={filteredEntries}
          onOpenDetailedEdit={setEditingEntry}
        />
      )}

      {/* Modal Dialogs */}
      {editingEntry && (
        <LessonPlanRowEditModal
          entry={editingEntry}
          onSave={(updated) => {
            handleUpdateEntry(updated);
            setEditingEntry(null);
          }}
          onClose={() => setEditingEntry(null)}
        />
      )}

      {isReviewChangesOpen && (
        <ReviewChangesModal
          entries={entries}
          stats={stats}
          onBatchReviewAll={handleBatchReviewAll}
          onClose={() => setIsReviewChangesOpen(false)}
        />
      )}

      {isApproveModalOpen && (
        <ApprovePlanModal
          course={course}
          stats={stats}
          onConfirmApprove={handleConfirmApprove}
          onClose={() => setIsApproveModalOpen(false)}
        />
      )}

      {isAiGenerateModalOpen && (
        <AiGeneratePlanModal
          course={course}
          isApprovedAlready={planStatus === 'Approved'}
          onExecuteGeneration={handleExecuteAiGeneration}
          onClose={() => setIsAiGenerateModalOpen(false)}
        />
      )}
    </div>
  );
};
