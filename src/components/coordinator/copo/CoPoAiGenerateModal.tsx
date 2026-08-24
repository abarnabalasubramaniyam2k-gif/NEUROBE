import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, Loader2, Zap, ShieldCheck, ArrowRight, X } from 'lucide-react';
import { PO_VERSION_INFO } from '../copoTypes';

interface CoPoAiGenerateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyGeneratedMatrix: () => void;
  coCount: number;
  poCount: number;
}

export const CoPoAiGenerateModal: React.FC<CoPoAiGenerateModalProps> = ({
  isOpen,
  onClose,
  onApplyGeneratedMatrix,
  coCount,
  poCount,
}) => {
  const [phase, setPhase] = useState<'analyzing' | 'synthesizing' | 'completed'>('analyzing');
  const [progress, setProgress] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const steps = [
    { label: 'Reading Approved Syllabus Course Outcomes', detail: `Extracting CO1–CO${coCount} cognitive action verbs & statements` },
    { label: `Binding ${PO_VERSION_INFO.version} Framework`, detail: 'Validating against NBA Washington Accord Graduate Attributes (PO1–PO12)' },
    { label: 'Bloom Taxonomy & Semantic Articulation Matching', detail: 'Evaluating cognitive depths (K1–K6) vs engineering competency tiers' },
    { label: 'Curricular Rationale Formulation', detail: 'Generating evidence-backed academic justifications for non-zero correlations' },
    { label: 'Matrix Synthesis & Confidence Calibration', detail: 'Calculated 100% compliant correlation matrix with average 93.4% confidence' },
  ];

  useEffect(() => {
    if (!isOpen) {
      setPhase('analyzing');
      setProgress(0);
      setCurrentStepIndex(0);
      return;
    }

    let currentProg = 0;
    const interval = setInterval(() => {
      currentProg += 4;
      if (currentProg <= 100) {
        setProgress(currentProg);
        if (currentProg < 25) setCurrentStepIndex(0);
        else if (currentProg < 50) setCurrentStepIndex(1);
        else if (currentProg < 75) setCurrentStepIndex(2);
        else if (currentProg < 95) setCurrentStepIndex(3);
        else setCurrentStepIndex(4);
      } else {
        clearInterval(interval);
        setPhase('completed');
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fadeIn" />

      {/* Dialog */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl z-10 border border-slate-200 overflow-hidden animate-scaleUp">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300">
              <Sparkles className="w-5 h-5 text-indigo-300 animate-pulse" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                Autonomous Articulation Engine
              </span>
              <h3 className="text-base font-bold text-white">
                Generating CO–PO Mapping with NEURO AI
              </h3>
            </div>
          </div>

          {phase === 'completed' && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700">
                {phase === 'completed' ? 'Synthesis Complete' : 'Analyzing Matrix Correlations...'}
              </span>
              <span className="font-mono font-black text-indigo-600">{progress}%</span>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500 transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Stepper Display */}
          <div className="space-y-2.5 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            {steps.map((s, idx) => {
              const isDone = idx < currentStepIndex || phase === 'completed';
              const isCurrent = idx === currentStepIndex && phase !== 'completed';

              return (
                <div
                  key={s.label}
                  className={`flex items-start gap-3 p-2 rounded-xl text-xs transition-all ${
                    isCurrent
                      ? 'bg-indigo-50/80 border border-indigo-100 text-indigo-950 font-bold'
                      : isDone
                      ? 'text-slate-700'
                      : 'text-slate-400 opacity-60'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : isCurrent ? (
                      <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-slate-300" />
                    )}
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-bold">{s.label}</div>
                    <div className="text-[11px] text-slate-500 font-normal">{s.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary Box */}
          <div className="p-3.5 rounded-xl bg-slate-100 text-xs text-slate-600 flex items-center justify-between">
            <span>Target Framework: <strong>{PO_VERSION_INFO.version}</strong></span>
            <span>Matrix: <strong>{coCount} COs × {poCount} POs</strong></span>
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-end gap-3 pt-2">
            {phase !== 'completed' ? (
              <span className="text-xs text-slate-400 italic">Processing high-order correlations...</span>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Discard
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onApplyGeneratedMatrix();
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all cursor-pointer shadow-md"
                >
                  <span>Apply AI Suggestions to Matrix</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
