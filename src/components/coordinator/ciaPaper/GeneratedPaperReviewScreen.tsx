import React, { useState } from 'react';
import {
  ArrowUpDown,
  Edit3,
  RefreshCw,
  Sparkles,
  CheckCircle2,
  Lock,
  Printer,
  FileText,
  ChevronDown,
  ChevronUp,
  Award,
  AlertTriangle,
  Code2,
  Trash2,
  Layers,
  HelpCircle,
  Clock,
  ShieldCheck,
  Share2,
  Download,
  Eye,
  History,
  FileCheck2,
  Copy,
  ChevronRight
} from 'lucide-react';
import {
  CiaTemplate,
  GeneratedCiaPaper,
  GeneratedPaperQuestion
} from './ciaPaperTypes';
import { AssignedCourse } from '../types';
import { EditPaperQuestionModal } from './EditPaperQuestionModal';
import { PrintPreviewModal } from './PrintPreviewModal';

interface GeneratedPaperReviewScreenProps {
  paper: GeneratedCiaPaper;
  template: CiaTemplate;
  course: AssignedCourse;
  onUpdatePaper: (updatedPaper: GeneratedCiaPaper) => void;
  onBackToTemplates: () => void;
  onTriggerAiJob?: (title: string, module: string) => void;
}

export const GeneratedPaperReviewScreen: React.FC<GeneratedPaperReviewScreenProps> = ({
  paper,
  template,
  course,
  onUpdatePaper,
  onBackToTemplates,
  onTriggerAiJob
}) => {
  const [editingQuestion, setEditingQuestion] = useState<GeneratedPaperQuestion | null>(null);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [regeneratingId, setRegeneratingId] = useState<string | null>(null);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const [filterSection, setFilterSection] = useState<string>('ALL');

  // Stats calculation
  const totalQuestions = paper.questions.length;
  const totalMarks = paper.questions.reduce((acc, q) => acc + q.marks, 0);
  const isImmutable = paper.isImmutable || paper.status === 'Finalized (Immutable)';

  // Unique sections
  const sections = Array.from(new Set(paper.questions.map((q) => q.section)));

  // Reorder questions
  const handleMoveQuestion = (index: number, direction: 'UP' | 'DOWN') => {
    if (isImmutable) return;
    const newQuestions = [...paper.questions];
    const targetIndex = direction === 'UP' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newQuestions.length) return;

    const temp = newQuestions[index];
    newQuestions[index] = newQuestions[targetIndex];
    newQuestions[targetIndex] = temp;

    // Recalculate question numbers based on index or keep sub-numbering
    const updatedPaper: GeneratedCiaPaper = {
      ...paper,
      questions: newQuestions,
      lastModified: new Date().toLocaleString()
    } as any;

    onUpdatePaper(updatedPaper);
    onTriggerAiJob?.(`Reordered Question #${index + 1} with #${targetIndex + 1} in CIA paper`, 'Question Paper Review');
  };

  // Single Question AI Regeneration
  const handleRegenerateQuestion = (q: GeneratedPaperQuestion) => {
    if (isImmutable) return;
    setRegeneratingId(q.id);

    setTimeout(() => {
      const regeneratedQuestion: GeneratedPaperQuestion = {
        ...q,
        questionText: `[NEURO AI Regenerated ${new Date().toLocaleTimeString()}] ${q.questionText}`,
        aiConfidence: 98,
        version: `${q.version || 'v1.0'} (Regenerated)`,
        lastModified: new Date().toLocaleString()
      };

      const updatedQuestions = paper.questions.map((item) =>
        item.id === q.id ? regeneratedQuestion : item
      );

      const updatedPaper: GeneratedCiaPaper = {
        ...paper,
        questions: updatedQuestions
      };

      onUpdatePaper(updatedPaper);
      setRegeneratingId(null);
      onTriggerAiJob?.(`NEURO AI regenerated Question ${q.questionNumber} (${q.topic})`, 'Paper Synthesis');
    }, 1000);
  };

  // Update question after edit modal
  const handleSaveEditedQuestion = (updatedQ: GeneratedPaperQuestion) => {
    if (isImmutable) return;
    const updatedQuestions = paper.questions.map((item) =>
      item.id === updatedQ.id ? updatedQ : item
    );

    const updatedPaper: GeneratedCiaPaper = {
      ...paper,
      questions: updatedQuestions
    };

    onUpdatePaper(updatedPaper);
    onTriggerAiJob?.(`Updated Question ${updatedQ.questionNumber} manually in CIA Blueprint`, 'Question Paper Editor');
  };

  // Review status toggle
  const handleToggleQuestionReview = (qId: string) => {
    if (isImmutable) return;
    const updatedQuestions = paper.questions.map((item) => {
      if (item.id !== qId) return item;
      const nextStatus = item.status === 'Approved' ? 'Reviewed' : 'Approved';
      return { ...item, status: nextStatus as any };
    });

    const updatedPaper: GeneratedCiaPaper = {
      ...paper,
      questions: updatedQuestions
    };

    onUpdatePaper(updatedPaper);
  };

  // Finalize Paper -> Approved Immutable State
  const handleFinalizePaper = () => {
    setIsFinalizing(true);
    setTimeout(() => {
      const finalizedPaper: GeneratedCiaPaper = {
        ...paper,
        status: 'Finalized (Immutable)',
        isImmutable: true,
        approvedBy: 'Dr. Arun Kumar (Course Coordinator) & Exam Cell',
        approvedAt: new Date().toLocaleString(),
        finalizedAt: new Date().toLocaleString(),
        version: 'v2.0 (Ratified Immutable)',
        historyLogs: [
          ...(paper.historyLogs || []),
          {
            timestamp: new Date().toLocaleString(),
            action: 'Locked & Finalized Question Paper as Immutable COE Version',
            actor: 'Arun Kumar (Course Coordinator)'
          }
        ]
      };

      onUpdatePaper(finalizedPaper);
      setIsFinalizing(false);
      onTriggerAiJob?.(`Finalized & Ratified immutable CIA Question Paper for ${course.code}`, 'COE Examination Governance');
    }, 1200);
  };

  const filteredQuestions = filterSection === 'ALL'
    ? paper.questions
    : paper.questions.filter((q) => q.section === filterSection);

  return (
    <div className="space-y-6">
      {/* Top Banner & Coordinator Governance */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onBackToTemplates}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer mr-2"
              >
                ← Back to CIA Templates
              </button>

              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border flex items-center gap-1.5 ${
                isImmutable
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                  : 'bg-amber-50 text-amber-700 border-amber-300'
              }`}>
                {isImmutable ? <Lock className="w-3.5 h-3.5 text-emerald-600" /> : <Clock className="w-3.5 h-3.5 text-amber-600" />}
                <span>{paper.status}</span>
              </span>

              <span className="text-xs font-mono font-bold text-slate-500">
                Version {paper.version}
              </span>

              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px] font-bold">
                {paper.assessmentType}
              </span>
            </div>

            <h1 className="text-xl font-black text-slate-900">
              {paper.paperTitle}
            </h1>
            <p className="text-xs text-slate-500">
              Template: <strong className="text-slate-700">{paper.templateName}</strong> • Academic Year: <span className="font-mono text-slate-700">{paper.academicYear}</span> • Exam Date: <span className="font-mono text-slate-700">{paper.examDate}</span>
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Printable Preview CTA */}
            <button
              type="button"
              onClick={() => setIsPrintModalOpen(true)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-2 shadow-2xs transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4 text-indigo-600" />
              <span>Preview Printable Paper</span>
            </button>

            {/* Print / Export action */}
            <button
              type="button"
              onClick={() => setIsPrintModalOpen(true)}
              className="px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50/80 hover:bg-indigo-100 text-indigo-800 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 text-indigo-600" />
              <span>Print / Export UI</span>
            </button>

            {/* Finalize Button */}
            {!isImmutable ? (
              <button
                type="button"
                onClick={handleFinalizePaper}
                disabled={isFinalizing}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                {isFinalizing ? (
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                ) : (
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                )}
                <span>Finalize & Lock Paper (Immutable)</span>
              </button>
            ) : (
              <div className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center gap-2 shadow-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span>Paper Ratified & Locked</span>
              </div>
            )}
          </div>
        </div>

        {/* Paper Stats & Bloom's Distribution Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
              Total Questions
            </span>
            <strong className="text-base font-black text-slate-900 font-mono">
              {totalQuestions} Items
            </strong>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
              Total Paper Marks
            </span>
            <strong className="text-base font-black text-indigo-600 font-mono">
              {paper.totalMarks} Marks
            </strong>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
              Duration Allowed
            </span>
            <strong className="text-base font-black text-slate-900 font-mono">
              {paper.durationMinutes} Minutes
            </strong>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
              OBE Alignment
            </span>
            <strong className="text-base font-black text-emerald-600 flex items-center gap-1 font-mono">
              <CheckCircle2 className="w-4 h-4" />
              100% Compliant
            </strong>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Reorder Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 shadow-2xs">
          <button
            type="button"
            onClick={() => setFilterSection('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              filterSection === 'ALL'
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            All Sections ({paper.questions.length})
          </button>
          {sections.map((sec) => {
            const count = paper.questions.filter((q) => q.section === sec).length;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => setFilterSection(sec)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  filterSection === sec
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {sec} ({count})
              </button>
            );
          })}
        </div>

        <div className="text-xs text-slate-500 flex items-center gap-2 font-mono">
          <Award className="w-4 h-4 text-purple-600" />
          <span>Coordinator Actions: Edit • Regenerate • Reorder • Review • Finalize</span>
        </div>
      </div>

      {/* Generated Paper Review Table / Cards */}
      <div className="space-y-3">
        {filteredQuestions.map((q, idx) => {
          const isRegen = regeneratingId === q.id;

          return (
            <div
              key={q.id}
              className={`bg-white rounded-2xl border transition-all ${
                isImmutable
                  ? 'border-slate-200 shadow-2xs'
                  : 'border-slate-200/90 hover:border-indigo-300 shadow-xs'
              } p-5 space-y-4`}
            >
              {/* Question Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-mono text-xs font-black">
                    Q{q.questionNumber}
                  </span>

                  <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-mono text-xs font-bold border border-indigo-200">
                    {q.section}
                  </span>

                  <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-mono text-xs font-bold border border-blue-200">
                    {q.coCode}
                  </span>

                  <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 font-mono text-xs font-bold border border-purple-200">
                    {q.knowledgeLevel}
                  </span>

                  <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-bold">
                    {q.questionType}
                  </span>

                  {q.isAiGenerated && (
                    <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[10px] font-bold font-mono border border-amber-200 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      AI Synthesized ({q.aiConfidence || 98}%)
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="font-mono font-black text-sm text-slate-900">
                    {q.marks} Marks
                  </div>

                  {/* Reorder Buttons */}
                  {!isImmutable && (
                    <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                      <button
                        type="button"
                        onClick={() => handleMoveQuestion(idx, 'UP')}
                        disabled={idx === 0}
                        className="p-1 text-slate-600 hover:text-slate-900 disabled:opacity-30 cursor-pointer"
                        title="Move Up"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveQuestion(idx, 'DOWN')}
                        disabled={idx === paper.questions.length - 1}
                        className="p-1 text-slate-600 hover:text-slate-900 disabled:opacity-30 cursor-pointer"
                        title="Move Down"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Topic & Question Statement */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono text-slate-500 font-semibold">
                  Topic: <strong className="text-slate-800">{q.topic}</strong>
                </div>

                <p className="text-xs font-medium text-slate-900 leading-relaxed whitespace-pre-line">
                  {q.questionText}
                </p>

                {/* MCQ Options Display */}
                {q.options && q.options.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {q.options.map((opt) => (
                      <div
                        key={opt.key}
                        className={`p-2.5 rounded-xl border text-xs flex items-start gap-2 ${
                          opt.isCorrect
                            ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950 font-bold'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-md font-mono text-[11px] font-bold flex items-center justify-center shrink-0 ${
                          opt.isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {opt.key}
                        </span>
                        <div className="space-y-0.5 flex-1">
                          <div>{opt.text}</div>
                          {opt.distractorRationale && (
                            <div className="text-[10px] font-normal text-slate-500">
                              {opt.distractorRationale}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Code Snippet if any */}
                {q.codeSnippet && (
                  <pre className="p-3 bg-slate-900 text-indigo-200 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800">
                    <code>{q.codeSnippet}</code>
                  </pre>
                )}

                {/* Step-wise Rubric Hint */}
                {q.rubricHint && (
                  <div className="p-2.5 rounded-xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-900">
                    <strong>Step-wise Evaluation Rubric:</strong> {q.rubricHint}
                  </div>
                )}
              </div>

              {/* Card Actions Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
                <div className="flex items-center gap-2 text-slate-500 font-mono text-[11px]">
                  <span>Status:</span>
                  <button
                    type="button"
                    onClick={() => handleToggleQuestionReview(q.id)}
                    disabled={isImmutable}
                    className={`px-2 py-0.5 rounded-md font-bold text-[10px] cursor-pointer ${
                      q.status === 'Approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {q.status}
                  </button>
                  <span>• Last modified: {q.lastModified}</span>
                </div>

                {!isImmutable && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleRegenerateQuestion(q)}
                      disabled={isRegen}
                      className="px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>{isRegen ? 'Regenerating...' : 'Regenerate'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingQuestion(q)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                      <span>Edit</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Question Modal */}
      {editingQuestion && (
        <EditPaperQuestionModal
          isOpen={!!editingQuestion}
          onClose={() => setEditingQuestion(null)}
          question={editingQuestion}
          onSave={handleSaveEditedQuestion}
          onRegenerateSingle={handleRegenerateQuestion}
        />
      )}

      {/* Print Preview Modal */}
      {isPrintModalOpen && (
        <PrintPreviewModal
          isOpen={isPrintModalOpen}
          onClose={() => setIsPrintModalOpen(false)}
          paper={paper}
        />
      )}
    </div>
  );
};
