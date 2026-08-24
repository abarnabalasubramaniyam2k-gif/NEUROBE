import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  PlusCircle,
  BrainCircuit,
  BookOpen,
  FileCheck,
  FileText,
  Lock,
  Unlock,
  Check,
  RefreshCw,
  RotateCcw,
  SlidersHorizontal,
  LayoutGrid,
  List
} from 'lucide-react';
import { AssignedCourse, AcademicStepInfo } from '../types';
import {
  QuestionBankItem,
  QuestionBankFilterState,
  AiQuestionGenConfig,
  QuestionLifecycleStatus
} from '../questionBank/questionBankTypes';
import { INITIAL_QUESTION_BANK_DATA } from '../questionBank/mockQuestionBankData';
import { QuestionBankStats } from '../questionBank/QuestionBankStats';
import { QuestionBankFilterBar } from '../questionBank/QuestionBankFilterBar';
import { QuestionCardItem } from '../questionBank/QuestionCardItem';
import { QuestionTableView } from '../questionBank/QuestionTableView';
import { AiQuestionGenerationDrawer } from '../questionBank/AiQuestionGenerationDrawer';
import { ManualQuestionModal } from '../questionBank/ManualQuestionModal';
import { QuestionReviewModal } from '../questionBank/QuestionReviewModal';
import { TestPoolPreviewDrawer } from '../questionBank/TestPoolPreviewDrawer';

interface QuestionBankStepProps {
  course: AssignedCourse;
  stepInfo?: AcademicStepInfo;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const QuestionBankStep: React.FC<QuestionBankStepProps> = ({
  course,
  stepInfo,
  onTriggerAiJob,
}) => {
  const [questions, setQuestions] = useState<QuestionBankItem[]>(INITIAL_QUESTION_BANK_DATA);
  const [viewMode, setViewMode] = useState<'card' | 'table'>('card');

  // Filter state
  const [filters, setFilters] = useState<QuestionBankFilterState>({
    searchTerm: '',
    unit: 'all',
    topic: 'all',
    coCode: 'all',
    knowledgeLevel: 'all',
    type: 'all',
    status: 'all',
    onlyApprovedForTests: false,
  });

  // Modal / Drawer states
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<QuestionBankItem | null>(null);
  const [reviewingQuestion, setReviewingQuestion] = useState<QuestionBankItem | null>(null);
  const [isTestPoolDrawerOpen, setIsTestPoolDrawerOpen] = useState(false);

  // Toast feedback
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warn' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'warn' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Filter handlers
  const handleFilterChange = (newFilters: Partial<QuestionBankFilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilters({
      searchTerm: '',
      unit: 'all',
      topic: 'all',
      coCode: 'all',
      knowledgeLevel: 'all',
      type: 'all',
      status: 'all',
      onlyApprovedForTests: false,
    });
  };

  // Filtered dataset
  const filteredQuestions = questions.filter((q) => {
    // Search matching
    const search = filters.searchTerm.toLowerCase().trim();
    if (search) {
      const matchText = q.questionText.toLowerCase().includes(search);
      const matchQNo = q.qNo.toLowerCase().includes(search);
      const matchTopic = q.topic.toLowerCase().includes(search);
      const matchOptions = q.options?.some((o) => o.text.toLowerCase().includes(search)) ?? false;
      if (!matchText && !matchQNo && !matchTopic && !matchOptions) return false;
    }

    // Unit
    if (filters.unit !== 'all' && q.unit.toString() !== filters.unit) return false;

    // Topic
    if (filters.topic !== 'all' && !q.topic.toLowerCase().includes(filters.topic.toLowerCase())) return false;

    // CO Code
    if (filters.coCode !== 'all' && q.coCode !== filters.coCode) return false;

    // Knowledge Level (Bloom)
    if (filters.knowledgeLevel !== 'all' && !q.knowledgeLevel.startsWith(filters.knowledgeLevel)) return false;

    // Question Type
    if (filters.type !== 'all' && q.type !== filters.type) return false;

    // Status
    if (filters.status !== 'all' && q.status !== filters.status) return false;

    // Only approved for tests
    if (filters.onlyApprovedForTests && q.status !== 'Approved') return false;

    return true;
  });

  // Action: Save Manual / Edited Question
  const handleSaveQuestion = (savedQuestion: QuestionBankItem) => {
    setQuestions((prev) => {
      const exists = prev.some((q) => q.id === savedQuestion.id);
      if (exists) {
        return prev.map((q) => (q.id === savedQuestion.id ? savedQuestion : q));
      }
      return [savedQuestion, ...prev];
    });
    showToast(
      `Question ${savedQuestion.qNo} successfully saved (${savedQuestion.status})`,
      'success'
    );
  };

  // Action: AI Generation Trigger
  const handleAiGenerate = (config: AiQuestionGenConfig) => {
    const genTimestamp = new Date().toLocaleString();
    const createdQuestions: QuestionBankItem[] = [];

    for (let i = 1; i <= config.numberOfQuestions; i++) {
      const newQNo = 'Q' + (200 + Math.floor(Math.random() * 700));
      const newItem: QuestionBankItem = {
        id: 'qb_ai_' + Date.now() + '_' + i,
        qNo: newQNo,
        courseCode: course.code,
        courseTitle: course.title,
        unit: config.unit,
        unitTitle: `Unit ${config.unit}`,
        topic: config.topic,
        coCode: config.coCode,
        knowledgeLevel: config.knowledgeLevel,
        type: config.type,
        marks: config.marksPerQuestion,
        questionText:
          config.type === 'MCQ'
            ? `Evaluate the optimal memory restructuring strategy for ${config.topic} under ${config.difficulty} constraints.`
            : `Analyze and formulate the mathematical or code invariant proof for ${config.topic} with respect to ${config.coCode} learning outcomes.`,
        codeSnippet: config.includeCodeSnippet
          ? `// Synthesized Verification Trace for ${config.topic}\nvoid executeInvariantCheck() {\n    // Invariant condition: balance factor <= 1\n    verifyMemoryLayout();\n}`
          : undefined,
        options:
          config.type === 'MCQ'
            ? [
                { key: 'A', text: `Primary optimal strategy for ${config.topic}`, isCorrect: true, distractorRationale: 'Optimal choice according to prescribed textbook guidelines.' },
                { key: 'B', text: `Plausible sub-optimal distractor with off-by-one boundary`, isCorrect: false, distractorRationale: 'Fails to account for root balance boundary.' },
                { key: 'C', text: `Secondary heuristic violating time complexity bound`, isCorrect: false, distractorRationale: 'Introduces O(N) overhead violating O(log N) requirement.' },
                { key: 'D', text: `Legacy R2021 approach with memory leak hazard`, isCorrect: false, distractorRationale: 'Leaves dangling pointer reference.' }
              ]
            : undefined,
        correctAnswer: config.type === 'MCQ' ? 'A' : undefined,
        explanation: `Comprehensive AI rationale for ${config.topic}: Derived mathematically using Bloom's ${config.knowledgeLevel} cognitive framework. Validated against prescribed reference textbooks.`,
        rubricHint:
          config.type !== 'MCQ'
            ? `3 marks for formulation; ${Math.round(config.marksPerQuestion * 0.5)} marks for derivation; ${Math.round(config.marksPerQuestion * 0.2)} marks for concluding proof.`
            : undefined,
        source: 'NEURO AI Synthesizer (Gemini 2.5)',
        status: 'Generated', // MANDATED LIFECYCLE STATE
        version: 'v1.0',
        aiConfidence: 96,
        aiSuggested: true,
        modelSignature: 'NEURO-Taxonomy-v4.2-Flash',
        createdAt: genTimestamp,
        lastModified: genTimestamp,
        isEligibleForTest: false, // MANDATE: Ineligible until Approved
        timesUsedInAssessments: 0,
      };
      createdQuestions.push(newItem);
    }

    setQuestions((prev) => [...createdQuestions, ...prev]);

    onTriggerAiJob?.(
      `Synthesized ${config.numberOfQuestions} ${config.type} Questions for ${course.code} (${config.coCode} - ${config.knowledgeLevel})`,
      'Taxonomy Question Engine'
    );

    showToast(
      `Synthesized ${config.numberOfQuestions} new questions in 'Generated' status. Ready for peer review.`,
      'success'
    );
  };

  // Action: Edit
  const handleEdit = (q: QuestionBankItem) => {
    setEditingQuestion(q);
    setIsManualModalOpen(true);
  };

  // Action: Open Review Modal
  const handleOpenReview = (q: QuestionBankItem) => {
    setReviewingQuestion(q);
  };

  // Action: Approve
  const handleApprove = (q: QuestionBankItem, reviewerNote?: string) => {
    setQuestions((prev) =>
      prev.map((item) =>
        item.id === q.id
          ? {
              ...item,
              status: 'Approved' as QuestionLifecycleStatus,
              isEligibleForTest: true,
              approvedBy: `${course.coordinator.name} (Course Coordinator)`,
              approvedAt: new Date().toLocaleString(),
              reviewerNotes: reviewerNote || item.reviewerNotes || 'Approved for examination repository.',
              lastModified: new Date().toLocaleString(),
            }
          : item
      )
    );
    showToast(`Question ${q.qNo} APPROVED and unlocked for Reusable Test Selection Pool! 🎉`, 'success');
  };

  // Action: Reject
  const handleReject = (q: QuestionBankItem, reason?: string) => {
    setQuestions((prev) =>
      prev.map((item) =>
        item.id === q.id
          ? {
              ...item,
              status: 'Draft' as QuestionLifecycleStatus,
              isEligibleForTest: false,
              rejectionReason: reason || 'Peer review requested revision of distractors.',
              lastModified: new Date().toLocaleString(),
            }
          : item
      )
    );
    showToast(`Question ${q.qNo} reverted to Draft for revisions.`, 'warn');
  };

  // Action: Regenerate
  const handleRegenerate = (q: QuestionBankItem) => {
    onTriggerAiJob?.(
      `Regenerating Distractor & Cognitive Variations for ${q.qNo} (${q.topic})`,
      'Taxonomy Question Engine'
    );

    const nextVer = 'v' + (parseFloat(q.version.replace('v', '')) + 1.0).toFixed(1);
    setQuestions((prev) =>
      prev.map((item) =>
        item.id === q.id
          ? {
              ...item,
              version: nextVer,
              status: 'Generated' as QuestionLifecycleStatus,
              isEligibleForTest: false,
              aiConfidence: 98,
              lastModified: new Date().toLocaleString(),
              explanation: `${item.explanation}\n[Regenerated variation ${nextVer}: Refined distractors for heightened cognitive discrimination.]`,
            }
          : item
      )
    );
    showToast(`Regenerated new variation of ${q.qNo} (${nextVer} - Generated status).`, 'info');
  };

  // Action: Retire
  const handleRetire = (q: QuestionBankItem) => {
    setQuestions((prev) =>
      prev.map((item) =>
        item.id === q.id
          ? {
              ...item,
              status: 'Retired' as QuestionLifecycleStatus,
              isEligibleForTest: false,
              lastModified: new Date().toLocaleString(),
            }
          : item
      )
    );
    showToast(`Question ${q.qNo} marked as Retired (Archived).`, 'info');
  };

  return (
    <div className="space-y-6">
      {/* Toast feedback banner */}
      {toast && (
        <div
          className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-between shadow-md transition-all animate-fadeIn ${
            toast.type === 'success'
              ? 'bg-emerald-900 text-white border-emerald-800'
              : toast.type === 'warn'
              ? 'bg-amber-900 text-white border-amber-800'
              : 'bg-indigo-900 text-white border-indigo-800'
          }`}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-xs text-white/70 hover:text-white font-bold cursor-pointer"
          >
            ×
          </button>
        </div>
      )}

      {/* 1. Header Stats Component */}
      <QuestionBankStats
        questions={questions}
        activeStatusFilter={filters.status}
        onSelectStatusFilter={(status) => handleFilterChange({ status })}
        onOpenTestPoolPreview={() => setIsTestPoolDrawerOpen(true)}
      />

      {/* 2. Filter Bar Component */}
      <QuestionBankFilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
        onResetFilters={handleResetFilters}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        onOpenManualModal={() => {
          setEditingQuestion(null);
          setIsManualModalOpen(true);
        }}
        onOpenAiDrawer={() => setIsAiDrawerOpen(true)}
        totalFilteredCount={filteredQuestions.length}
        totalCount={questions.length}
      />

      {/* 3. Question Content (Card View vs Table View) */}
      {filteredQuestions.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200/80 text-center space-y-3 shadow-2xs">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800">No Questions Match Active Filters</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Try adjusting your Unit, CO, Bloom Knowledge Level, or Question Type filters to expand the search.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : viewMode === 'card' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredQuestions.map((question) => (
            <QuestionCardItem
              key={question.id}
              question={question}
              onEdit={handleEdit}
              onReview={handleOpenReview}
              onApprove={(q) => handleApprove(q)}
              onReject={(q) => handleReject(q)}
              onRegenerate={handleRegenerate}
              onRetire={handleRetire}
            />
          ))}
        </div>
      ) : (
        <QuestionTableView
          questions={filteredQuestions}
          onEdit={handleEdit}
          onReview={handleOpenReview}
          onApprove={(q) => handleApprove(q)}
          onReject={(q) => handleReject(q)}
          onRegenerate={handleRegenerate}
          onRetire={handleRetire}
        />
      )}

      {/* 4. AI Generation Drawer */}
      <AiQuestionGenerationDrawer
        isOpen={isAiDrawerOpen}
        onClose={() => setIsAiDrawerOpen(false)}
        onGenerate={handleAiGenerate}
        courseCode={course.code}
        courseTitle={course.title}
      />

      {/* 5. Manual Question Create / Edit Modal */}
      <ManualQuestionModal
        isOpen={isManualModalOpen}
        onClose={() => {
          setIsManualModalOpen(false);
          setEditingQuestion(null);
        }}
        onSave={handleSaveQuestion}
        courseCode={course.code}
        courseTitle={course.title}
        editingQuestion={editingQuestion}
      />

      {/* 6. Review & Approval Modal */}
      <QuestionReviewModal
        isOpen={!!reviewingQuestion}
        onClose={() => setReviewingQuestion(null)}
        question={reviewingQuestion}
        onApprove={handleApprove}
        onReject={handleReject}
        onRegenerate={handleRegenerate}
      />

      {/* 7. Reusable Test Pool Preview Drawer */}
      <TestPoolPreviewDrawer
        isOpen={isTestPoolDrawerOpen}
        onClose={() => setIsTestPoolDrawerOpen(false)}
        questions={questions}
        courseCode={course.code}
        courseTitle={course.title}
      />
    </div>
  );
};
