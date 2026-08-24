import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Globe,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  Lock,
  Sparkles,
  BookOpen,
  Award
} from 'lucide-react';
import { LearningMaterialDocument, MaterialStatus } from './learningMaterialTypes';

interface ApprovePublishModalProps {
  material: LearningMaterialDocument;
  onClose: () => void;
  onConfirmApprove: (action: 'approve_internal' | 'approve_and_publish', approverName: string, notes: string) => void;
}

export const ApprovePublishModal: React.FC<ApprovePublishModalProps> = ({
  material,
  onClose,
  onConfirmApprove,
}) => {
  const [targetAction, setTargetAction] = useState<'approve_internal' | 'approve_and_publish'>('approve_and_publish');
  const [approverName, setApproverName] = useState<string>('Dr. Arun Kumar (Course Coordinator)');
  const [approvalNotes, setApprovalNotes] = useState<string>(
    'Verified curricular alignment with Bloom K3 level, confirmed C++ code safety, and validated Weiss 4th Ed textbook mapping.'
  );

  // Compliance checklist items
  const [checklist, setChecklist] = useState<{ [key: string]: boolean }>({
    syllabusAlignment: true,
    bloomRigor: true,
    codeSafety: true,
    textbookCitations: true,
    nbaCriterion2: true,
  });

  const allChecked = Object.values(checklist).every(Boolean);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allChecked) return;
    onConfirmApprove(targetAction, approverName, approvalNotes);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl overflow-hidden text-xs">
        {/* Modal Header */}
        <div className="p-4 bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">Approve & Ratify Learning Material</h3>
              <p className="text-[11px] text-slate-300">
                Institutional quality assurance audit and student portal visibility release.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Target Material Summary */}
          <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-100 flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono font-black text-indigo-900 text-xs">
                  Unit {material.unit} • {material.topicCode}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-200 text-indigo-900 font-mono">
                  {material.currentVersion}
                </span>
                <span className="text-[11px] text-slate-500 font-mono">
                  ({material.coCode} • {material.knowledgeLevel})
                </span>
              </div>
              <h4 className="font-bold text-slate-900 text-xs leading-tight">
                {material.topicTitle}
              </h4>
            </div>
            <Award className="w-5 h-5 text-indigo-600 shrink-0" />
          </div>

          {/* Action Choice: Approve Internal vs Approve & Publish */}
          <div>
            <label className="block font-bold text-slate-900 mb-2">
              Select Ratification Scope & Visibility
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                onClick={() => setTargetAction('approve_and_publish')}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer select-none space-y-1.5 ${
                  targetAction === 'approve_and_publish'
                    ? 'bg-emerald-50/80 border-emerald-500 ring-2 ring-emerald-500/20 text-emerald-950 font-bold shadow-2xs'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-emerald-600" />
                  <strong className="text-xs text-emerald-950">Approve & Publish to LMS</strong>
                </div>
                <p className="text-[11px] text-emerald-900/80 leading-relaxed font-normal">
                  Grants official approval and immediately activates the <strong>Student-Visible</strong> badge on LMS Course Portal.
                </p>
              </div>

              <div
                onClick={() => setTargetAction('approve_internal')}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer select-none space-y-1.5 ${
                  targetAction === 'approve_internal'
                    ? 'bg-indigo-50/80 border-indigo-500 ring-2 ring-indigo-500/20 text-indigo-950 font-bold shadow-2xs'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                  <strong className="text-xs text-indigo-950">Approve Internally (Faculty Only)</strong>
                </div>
                <p className="text-[11px] text-indigo-900/80 leading-relaxed font-normal">
                  Marks material as approved by coordinator, but keeps it restricted from student portal until final course launch.
                </p>
              </div>
            </div>
          </div>

          {/* Institutional Compliance Checklist */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2.5">
            <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px] font-mono block">
              Curricular Quality Assurance Checklist
            </span>

            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={checklist.syllabusAlignment}
                  onChange={(e) => setChecklist({ ...checklist, syllabusAlignment: e.target.checked })}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
                <span className="text-slate-800 text-xs">
                  Syllabus alignment verified against approved Unit {material.unit} topics.
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={checklist.bloomRigor}
                  onChange={(e) => setChecklist({ ...checklist, bloomRigor: e.target.checked })}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
                <span className="text-slate-800 text-xs">
                  Cognitive Bloom Level ({material.knowledgeLevel}) and Course Outcome ({material.coCode}) verified.
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={checklist.codeSafety}
                  onChange={(e) => setChecklist({ ...checklist, codeSafety: e.target.checked })}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
                <span className="text-slate-800 text-xs">
                  Code drills and memory formulas audited for correctness and edge case safety.
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={checklist.textbookCitations}
                  onChange={(e) => setChecklist({ ...checklist, textbookCitations: e.target.checked })}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
                <span className="text-slate-800 text-xs">
                  Prescribed textbook chapters ({material.textbookRef}) accurately referenced.
                </span>
              </label>
            </div>
          </div>

          {/* Signatory & Notes */}
          <div className="space-y-3">
            <div>
              <label className="block font-bold text-slate-800 mb-1">
                Ratifying Coordinator / Academic Head <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={approverName}
                onChange={(e) => setApproverName(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-800 mb-1">
                Audit Trail & Ratification Notes
              </label>
              <textarea
                rows={2}
                value={approvalNotes}
                onChange={(e) => setApprovalNotes(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white leading-relaxed"
              />
            </div>
          </div>

          {/* Footer CTAs */}
          <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!allChecked}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-black text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-200" />
              <span>
                {targetAction === 'approve_and_publish'
                  ? 'Confirm & Publish (Student-Visible)'
                  : 'Approve Material Internally'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
