import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Code2,
  FileText,
  Edit3,
  Check,
  X,
  RotateCcw,
  Archive,
  ChevronDown,
  ChevronUp,
  Tag,
  BookOpen,
  Award,
  Layers,
  Clock,
  ShieldCheck,
  CheckSquare,
  Lock,
  Unlock
} from 'lucide-react';
import { QuestionBankItem, QuestionLifecycleStatus } from './questionBankTypes';
import { BLOOM_KNOWLEDGE_LEVELS } from '../topicTypes';

interface QuestionCardItemProps {
  question: QuestionBankItem;
  onEdit: (question: QuestionBankItem) => void;
  onReview: (question: QuestionBankItem) => void;
  onApprove: (question: QuestionBankItem) => void;
  onReject: (question: QuestionBankItem) => void;
  onRegenerate: (question: QuestionBankItem) => void;
  onRetire: (question: QuestionBankItem) => void;
}

export const QuestionCardItem: React.FC<QuestionCardItemProps> = ({
  question,
  onEdit,
  onReview,
  onApprove,
  onReject,
  onRegenerate,
  onRetire,
}) => {
  const [isExplanationExpanded, setIsExplanationExpanded] = useState(false);
  const [isRubricExpanded, setIsRubricExpanded] = useState(false);

  // Status color styles
  const getStatusBadge = (status: QuestionLifecycleStatus) => {
    switch (status) {
      case 'Approved':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold border border-emerald-300">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>Approved (Test-Ready)</span>
          </span>
        );
      case 'Reviewed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-extrabold border border-blue-300">
            <ShieldCheck className="w-3 h-3 text-blue-600" />
            <span>Reviewed</span>
          </span>
        );
      case 'Generated':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-extrabold border border-purple-300">
            <Sparkles className="w-3 h-3 text-purple-600" />
            <span>Generated (AI)</span>
          </span>
        );
      case 'Draft':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold border border-amber-300">
            <Clock className="w-3 h-3 text-amber-600" />
            <span>Draft</span>
          </span>
        );
      case 'Retired':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold border border-slate-300">
            <Archive className="w-3 h-3 text-slate-500" />
            <span>Retired</span>
          </span>
        );
    }
  };

  // Bloom styling
  const bloomMeta = BLOOM_KNOWLEDGE_LEVELS.find((b) => b.level === question.knowledgeLevel) || {
    level: question.knowledgeLevel,
    shortCode: question.knowledgeLevel.substring(0, 2),
    color: 'text-indigo-800',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
  };

  return (
    <div
      className={`bg-white rounded-2xl border transition-all shadow-2xs hover:shadow-xs flex flex-col justify-between overflow-hidden ${
        question.status === 'Approved'
          ? 'border-emerald-200/90 ring-1 ring-emerald-500/10'
          : question.status === 'Retired'
          ? 'border-slate-200 opacity-80 bg-slate-50/40'
          : 'border-slate-200/90'
      }`}
    >
      {/* Top Meta Bar */}
      <div className="p-4 pb-3 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Left identifiers: Q-Code, Unit, CO, Marks */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-lg bg-slate-900 text-white font-mono font-bold text-[11px]">
              {question.qNo}
            </span>
            <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-bold font-mono">
              Unit {question.unit}
            </span>
            <span className="px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-200">
              {question.coCode}
            </span>
            <span
              className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border ${bloomMeta.bg} ${bloomMeta.color} ${bloomMeta.border}`}
            >
              {question.knowledgeLevel}
            </span>
            <span className="px-2 py-0.5 rounded-lg bg-purple-50 text-purple-700 text-[10px] font-bold border border-purple-200">
              {question.type}
            </span>
            <span className="px-2 py-0.5 rounded-lg bg-amber-50 text-amber-800 text-[10px] font-extrabold border border-amber-200">
              {question.marks} {question.marks === 1 ? 'Mark' : 'Marks'}
            </span>
          </div>

          {/* Right: Version & Status */}
          <div className="flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-[10px] font-bold">
              {question.version}
            </span>
            {getStatusBadge(question.status)}
          </div>
        </div>

        {/* Topic Title */}
        <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
          <BookOpen className="w-3 h-3 text-slate-400" />
          <span>Topic: <strong className="text-slate-700">{question.topic}</strong></span>
        </div>

        {/* Question Text */}
        <div className="text-sm font-medium text-slate-900 leading-relaxed pt-1">
          {question.questionText}
        </div>

        {/* Code Snippet block if present */}
        {question.codeSnippet && (
          <div className="bg-slate-900 text-slate-100 rounded-xl p-3 text-xs font-mono overflow-x-auto border border-slate-800">
            <div className="flex items-center justify-between text-[10px] text-slate-400 pb-1 mb-2 border-b border-slate-800">
              <span className="flex items-center gap-1">
                <Code2 className="w-3 h-3 text-indigo-400" /> Code Snippet Trace
              </span>
              <span>C++ / Memory Invariant</span>
            </div>
            <pre className="whitespace-pre">{question.codeSnippet}</pre>
          </div>
        )}

        {/* MCQ Options Rendering (MANDATED FOR MCQ CARDS) */}
        {question.type === 'MCQ' && question.options && (
          <div className="space-y-2 pt-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Multiple Choice Options:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {question.options.map((opt) => (
                <div
                  key={opt.key}
                  className={`p-2.5 rounded-xl border text-xs flex items-start gap-2.5 transition-all ${
                    opt.isCorrect
                      ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950 font-medium ring-1 ring-emerald-500/30'
                      : 'bg-slate-50/60 border-slate-200 text-slate-700'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center font-bold text-[10px] shrink-0 ${
                      opt.isCorrect
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <div className="space-y-0.5 flex-1">
                    <div className="leading-snug">{opt.text}</div>
                    {opt.isCorrect && (
                      <span className="inline-block text-[9px] font-bold text-emerald-700 uppercase tracking-wide">
                        ✓ Correct Answer
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Explanation & Rationale Box */}
        <div className="pt-2 border-t border-slate-100 space-y-1.5">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setIsExplanationExpanded(!isExplanationExpanded)}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
            >
              <span>{isExplanationExpanded ? 'Hide' : 'View'} Rationale &amp; Proof Explanation</span>
              {isExplanationExpanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            {question.rubricHint && (
              <button
                type="button"
                onClick={() => setIsRubricExpanded(!isRubricExpanded)}
                className="text-xs font-bold text-amber-700 hover:text-amber-900 flex items-center gap-1 cursor-pointer"
              >
                <span>{isRubricExpanded ? 'Hide Rubric' : 'Scoring Rubric'}</span>
                {isRubricExpanded ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            )}
          </div>

          {isExplanationExpanded && (
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 leading-relaxed space-y-1 animate-fadeIn">
              <div className="font-bold text-slate-900 flex items-center gap-1 text-[11px]">
                <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
                <span>Analytical Derivation / Key Explanation:</span>
              </div>
              <p className="whitespace-pre-line">{question.explanation}</p>
            </div>
          )}

          {isRubricExpanded && question.rubricHint && (
            <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl text-xs text-amber-900 leading-relaxed space-y-1 animate-fadeIn">
              <div className="font-bold text-amber-900 flex items-center gap-1 text-[11px]">
                <Award className="w-3.5 h-3.5 text-amber-700" />
                <span>Evaluation Rubric &amp; Step-Wise Marks Breakdown:</span>
              </div>
              <p>{question.rubricHint}</p>
            </div>
          )}
        </div>

        {/* AI Origin Badge & Reviewer Notes */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-2">
            {question.aiSuggested ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 font-semibold text-[10px]">
                <Sparkles className="w-3 h-3 text-purple-600" />
                <span>{question.source}</span>
                {question.aiConfidence && (
                  <strong className="text-purple-900 font-mono">({question.aiConfidence}% conf)</strong>
                )}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-semibold text-[10px]">
                <span>{question.source}</span>
              </span>
            )}
          </div>

          {/* Test Reusability Indicator */}
          <div className="flex items-center gap-1">
            {question.status === 'Approved' ? (
              <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200">
                <Unlock className="w-3 h-3 text-emerald-600" />
                <span>Available for Exam Selection</span>
              </span>
            ) : (
              <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-lg">
                <Lock className="w-3 h-3 text-slate-400" />
                <span>Locked from Exams (Needs Approval)</span>
              </span>
            )}
          </div>
        </div>

        {/* Reviewer Note preview if exists */}
        {question.reviewerNotes && (
          <div className="text-[10px] text-slate-500 italic bg-slate-50 p-1.5 rounded-lg border border-slate-100">
            <strong>Reviewer Note:</strong> {question.reviewerNotes}
          </div>
        )}
      </div>

      {/* Action Footer: Edit, Review, Approve, Reject, Regenerate, Retire */}
      <div className="bg-slate-50/80 px-4 py-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {/* Edit */}
          <button
            type="button"
            onClick={() => onEdit(question)}
            className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Edit3 className="w-3 h-3" />
            <span>Edit</span>
          </button>

          {/* Regenerate with AI */}
          <button
            type="button"
            onClick={() => onRegenerate(question)}
            className="px-2.5 py-1 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold border border-purple-200 flex items-center gap-1 transition-colors cursor-pointer"
            title="Regenerate alternative distractors or question variation"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Regenerate</span>
          </button>
        </div>

        {/* Lifecycle transitions */}
        <div className="flex items-center gap-1.5">
          {question.status !== 'Reviewed' && question.status !== 'Approved' && (
            <button
              type="button"
              onClick={() => onReview(question)}
              className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold border border-blue-200 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Review</span>
            </button>
          )}

          {question.status !== 'Approved' && (
            <button
              type="button"
              onClick={() => onApprove(question)}
              className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1 shadow-xs transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Approve</span>
            </button>
          )}

          {question.status !== 'Draft' && question.status !== 'Retired' && (
            <button
              type="button"
              onClick={() => onReject(question)}
              className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 flex items-center gap-1 transition-colors cursor-pointer"
              title="Reject to Draft with critique"
            >
              <X className="w-3 h-3" />
              <span>Reject</span>
            </button>
          )}

          {question.status !== 'Retired' && (
            <button
              type="button"
              onClick={() => onRetire(question)}
              className="px-2 py-1 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-slate-800 text-xs font-medium transition-colors cursor-pointer"
              title="Retire / Archive Question"
            >
              <Archive className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
