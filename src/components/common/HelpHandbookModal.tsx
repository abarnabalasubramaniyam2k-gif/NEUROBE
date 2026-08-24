import React from 'react';
import { X, BookOpen, Target, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { INSTITUTION_INFO } from '../../mockData';

interface HelpHandbookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpHandbookModal: React.FC<HelpHandbookModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in">
      <div
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-purple-200 overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-purple-300" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white tracking-tight">
                NEUROBE OBE & NBA Guidelines Handbook
              </h3>
              <p className="text-xs text-purple-200">{INSTITUTION_INFO.name} • Academic Charter</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-700 leading-relaxed">
          <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-100 space-y-1">
            <h4 className="font-bold text-purple-950 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-purple-600" />
              What is Outcome Based Education (OBE)?
            </h4>
            <p className="text-purple-900 text-xs">
              OBE is an educational framework where curriculum design, instructional delivery, and assessment
              benchmarks are strictly driven by measurable student capabilities (Course Outcomes & Program Outcomes)
              rather than passive course completion.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
              1. Bloom’s Revised Cognitive Taxonomy Levels
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { k: 'K1 Remember', desc: 'Recall facts, basic concepts & formulas' },
                { k: 'K2 Understand', desc: 'Explain ideas, classify & summarize' },
                { k: 'K3 Apply', desc: 'Use info in new situations, solve problems' },
                { k: 'K4 Analyze', desc: 'Draw connections among ideas, decompose' },
                { k: 'K5 Evaluate', desc: 'Justify a stand, critique & evaluate bounds' },
                { k: 'K6 Create', desc: 'Produce new or original work & algorithms' },
              ].map((b) => (
                <div key={b.k} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                  <strong className="text-purple-700 font-bold block">{b.k}</strong>
                  <span className="text-[11px] text-slate-500">{b.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
              2. CO-PO Correlation Scale (NBA Standard)
            </h4>
            <ul className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <li><strong>Level 3 (Substantial / High):</strong> Outcome directly satisfies over 70% of the Program Outcome competencies.</li>
              <li><strong>Level 2 (Moderate / Medium):</strong> Outcome contributes 40% to 70% toward the PO.</li>
              <li><strong>Level 1 (Slight / Low):</strong> Outcome provides foundational or indirect 10% to 40% correlation.</li>
              <li><strong>Level 0 (No Correlation):</strong> Independent or unassociated domain.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
              3. Human-in-the-Loop AI Guardrails
            </h4>
            <p className="text-slate-600">
              NEURO AI operates as an assistive draft assistant. Faculty members and course coordinators
              retain 100% authority to review, adjust, and approve all outcome matrices, marks extractions,
              and question blueprints.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-xs"
          >
            Got it, Back to Workspace
          </button>
        </div>
      </div>
    </div>
  );
};
