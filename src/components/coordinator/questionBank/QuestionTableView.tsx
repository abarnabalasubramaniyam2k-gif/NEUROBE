import React from 'react';
import {
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Clock,
  Archive,
  Edit3,
  Check,
  X,
  RotateCcw,
  BookOpen,
  Lock,
  Unlock
} from 'lucide-react';
import { QuestionBankItem, QuestionLifecycleStatus } from './questionBankTypes';
import { BLOOM_KNOWLEDGE_LEVELS } from '../topicTypes';

interface QuestionTableViewProps {
  questions: QuestionBankItem[];
  onEdit: (question: QuestionBankItem) => void;
  onReview: (question: QuestionBankItem) => void;
  onApprove: (question: QuestionBankItem) => void;
  onReject: (question: QuestionBankItem) => void;
  onRegenerate: (question: QuestionBankItem) => void;
  onRetire: (question: QuestionBankItem) => void;
}

export const QuestionTableView: React.FC<QuestionTableViewProps> = ({
  questions,
  onEdit,
  onReview,
  onApprove,
  onReject,
  onRegenerate,
  onRetire,
}) => {
  const getStatusBadge = (status: QuestionLifecycleStatus) => {
    switch (status) {
      case 'Approved':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>Approved</span>
          </span>
        );
      case 'Reviewed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-extrabold">
            <ShieldCheck className="w-3 h-3 text-blue-600" />
            <span>Reviewed</span>
          </span>
        );
      case 'Generated':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-extrabold">
            <Sparkles className="w-3 h-3 text-purple-600" />
            <span>Generated</span>
          </span>
        );
      case 'Draft':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">
            <Clock className="w-3 h-3 text-amber-600" />
            <span>Draft</span>
          </span>
        );
      case 'Retired':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold">
            <Archive className="w-3 h-3 text-slate-500" />
            <span>Retired</span>
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider">
              <th className="py-3 px-4">Question</th>
              <th className="py-3 px-3">Course</th>
              <th className="py-3 px-2 text-center">Unit</th>
              <th className="py-3 px-3">Topic</th>
              <th className="py-3 px-2 text-center">CO</th>
              <th className="py-3 px-3 text-center">Knowledge Level</th>
              <th className="py-3 px-3 text-center">Type</th>
              <th className="py-3 px-2 text-center">Marks</th>
              <th className="py-3 px-3">Source</th>
              <th className="py-3 px-3 text-center">Status</th>
              <th className="py-3 px-2 text-center">Version</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {questions.map((q) => {
              const bloomMeta = BLOOM_KNOWLEDGE_LEVELS.find((b) => b.level === q.knowledgeLevel) || {
                level: q.knowledgeLevel,
                shortCode: q.knowledgeLevel.substring(0, 2),
                color: 'text-indigo-800',
                bg: 'bg-indigo-50',
                border: 'border-indigo-200',
              };

              return (
                <tr key={q.id} className="hover:bg-slate-50/80 transition-colors">
                  {/* Question (Q-code + text snippet) */}
                  <td className="py-3 px-4 max-w-xs">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="px-1.5 py-0.5 rounded bg-slate-900 text-white font-mono font-bold text-[10px]">
                        {q.qNo}
                      </span>
                      {q.status === 'Approved' ? (
                        <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-0.5">
                          <Unlock className="w-2.5 h-2.5" /> Test-Ready
                        </span>
                      ) : (
                        <span className="text-[10px] font-medium text-slate-400 flex items-center gap-0.5">
                          <Lock className="w-2.5 h-2.5" /> Locked
                        </span>
                      )}
                    </div>
                    <div className="font-medium text-slate-900 line-clamp-2 leading-snug">
                      {q.questionText}
                    </div>
                  </td>

                  {/* Course */}
                  <td className="py-3 px-3 font-mono font-bold text-slate-800 text-[11px]">
                    {q.courseCode}
                  </td>

                  {/* Unit */}
                  <td className="py-3 px-2 text-center font-mono font-bold text-slate-700">
                    U{q.unit}
                  </td>

                  {/* Topic */}
                  <td className="py-3 px-3 max-w-[160px] truncate text-slate-700 font-medium">
                    {q.topic}
                  </td>

                  {/* CO */}
                  <td className="py-3 px-2 text-center">
                    <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold text-[10px] border border-indigo-200">
                      {q.coCode}
                    </span>
                  </td>

                  {/* Knowledge Level */}
                  <td className="py-3 px-3 text-center">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold border ${bloomMeta.bg} ${bloomMeta.color} ${bloomMeta.border}`}
                    >
                      {q.knowledgeLevel}
                    </span>
                  </td>

                  {/* Type */}
                  <td className="py-3 px-3 text-center">
                    <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-700 font-semibold text-[10px] border border-purple-200 whitespace-nowrap">
                      {q.type}
                    </span>
                  </td>

                  {/* Marks */}
                  <td className="py-3 px-2 text-center font-mono font-black text-amber-800">
                    {q.marks}
                  </td>

                  {/* Source */}
                  <td className="py-3 px-3 text-slate-600 max-w-[140px] truncate text-[11px]">
                    {q.aiSuggested ? (
                      <span className="inline-flex items-center gap-1 text-purple-700 font-medium">
                        <Sparkles className="w-3 h-3 text-purple-500" />
                        <span>AI Synthesized</span>
                      </span>
                    ) : (
                      <span>{q.source}</span>
                    )}
                  </td>

                  {/* Status */}
                  <td className="py-3 px-3 text-center whitespace-nowrap">
                    {getStatusBadge(q.status)}
                  </td>

                  {/* Version */}
                  <td className="py-3 px-2 text-center font-mono text-[10px] font-bold text-slate-500">
                    {q.version}
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(q)}
                        className="p-1 rounded hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                        title="Edit question"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onRegenerate(q)}
                        className="p-1 rounded hover:bg-purple-100 text-purple-600 hover:text-purple-900 transition-colors cursor-pointer"
                        title="Regenerate with AI"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>

                      {q.status !== 'Approved' && (
                        <button
                          type="button"
                          onClick={() => onApprove(q)}
                          className="p-1 rounded bg-emerald-100 hover:bg-emerald-200 text-emerald-800 transition-colors cursor-pointer font-bold"
                          title="Approve (Make Test-Ready)"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {q.status !== 'Draft' && q.status !== 'Retired' && (
                        <button
                          type="button"
                          onClick={() => onReject(q)}
                          className="p-1 rounded hover:bg-rose-100 text-rose-600 transition-colors cursor-pointer"
                          title="Reject / Revoke"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
