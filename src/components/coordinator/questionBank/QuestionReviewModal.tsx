import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  BookOpen,
  HelpCircle,
  Award,
  Check
} from 'lucide-react';
import { QuestionBankItem } from './questionBankTypes';

interface QuestionReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  question: QuestionBankItem | null;
  onApprove: (question: QuestionBankItem, reviewerNote: string) => void;
  onReject: (question: QuestionBankItem, reason: string) => void;
  onRegenerate: (question: QuestionBankItem) => void;
}

export const QuestionReviewModal: React.FC<QuestionReviewModalProps> = ({
  isOpen,
  onClose,
  question,
  onApprove,
  onReject,
  onRegenerate,
}) => {
  const [reviewerNote, setReviewerNote] = useState(
    question?.reviewerNotes || 'Verified mathematical derivation and cognitive Bloom taxonomy alignment.'
  );
  const [isNbaCompliant, setIsNbaCompliant] = useState(true);
  const [isDistractorVerified, setIsDistractorVerified] = useState(true);
  const [isRubricChecked, setIsRubricChecked] = useState(true);

  if (!isOpen || !question) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-lg bg-blue-500/20 text-blue-300">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
                Faculty Peer Review &amp; Quality Gate
              </span>
            </div>
            <h2 className="text-base font-black">
              Review Question {question.qNo} — {question.coCode} ({question.knowledgeLevel})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
          {/* Question Summary Box */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-mono font-bold text-slate-900">{question.qNo} ({question.type})</span>
              <span className="font-bold text-amber-800">{question.marks} Marks</span>
            </div>
            <p className="text-slate-900 font-medium leading-relaxed">{question.questionText}</p>
            {question.type === 'MCQ' && question.correctAnswer && (
              <div className="text-[11px] font-bold text-emerald-800 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                Correct Key: Option {question.correctAnswer}
              </div>
            )}
          </div>

          {/* Institutional Compliance Checklist */}
          <div className="space-y-2">
            <label className="font-bold text-slate-800 block text-xs">
              Quality Assurance Checklist:
            </label>
            <div className="space-y-2">
              <label className="flex items-start gap-2.5 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100/60 transition-colors">
                <input
                  type="checkbox"
                  checked={isNbaCompliant}
                  onChange={(e) => setIsNbaCompliant(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4 mt-0.5 cursor-pointer"
                />
                <div>
                  <span className="font-bold text-slate-900 block">
                    Bloom’s Cognitive Level Calibration
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Question statement genuinely assesses {question.knowledgeLevel} without rote reliance.
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-2.5 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100/60 transition-colors">
                <input
                  type="checkbox"
                  checked={isDistractorVerified}
                  onChange={(e) => setIsDistractorVerified(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4 mt-0.5 cursor-pointer"
                />
                <div>
                  <span className="font-bold text-slate-900 block">
                    Unambiguous Key &amp; High-Quality Distractors
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Eliminated misleading wording, double negatives, or overlapping distractors.
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-2.5 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100/60 transition-colors">
                <input
                  type="checkbox"
                  checked={isRubricChecked}
                  onChange={(e) => setIsRubricChecked(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4 mt-0.5 cursor-pointer"
                />
                <div>
                  <span className="font-bold text-slate-900 block">
                    Definitive Step-Wise Marking Scheme
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Clear points allocation for derivation, calculation, diagram, and final conclusion.
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Reviewer Note Input */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-800 block text-xs">
              Reviewer Endorsement &amp; Commentary
            </label>
            <textarea
              rows={3}
              value={reviewerNote}
              onChange={(e) => setReviewerNote(e.target.value)}
              placeholder="Provide validation comments or instructions for the course coordinator..."
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onRegenerate(question);
                onClose();
              }}
              className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold border border-purple-200 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Regenerate Variation</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onReject(question, reviewerNote);
                onClose();
              }}
              className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 transition-colors cursor-pointer"
            >
              Reject / Revoke
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onApprove(question, reviewerNote);
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Approve &amp; Unlock for Test Selection</span>
          </button>
        </div>
      </div>
    </div>
  );
};
