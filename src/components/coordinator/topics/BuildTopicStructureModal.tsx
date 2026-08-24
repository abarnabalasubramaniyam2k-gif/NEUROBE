import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Loader2,
  Layers,
  ArrowRight,
  X,
  BookOpen,
  Clock,
  Award,
  Zap,
} from 'lucide-react';
import { AssignedCourse } from '../types';

interface BuildTopicStructureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyGeneratedHierarchy: () => void;
  course: AssignedCourse;
}

export const BuildTopicStructureModal: React.FC<BuildTopicStructureModalProps> = ({
  isOpen,
  onClose,
  onApplyGeneratedHierarchy,
  course,
}) => {
  const [phase, setPhase] = useState<'synthesizing' | 'completed'>('synthesizing');
  const [progress, setProgress] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const steps = [
    {
      label: 'Analyzing Ingested Course Syllabus',
      detail: `Deconstructing 5 syllabus units, lecture scopes & 45 contact hours for ${course.code}`,
    },
    {
      label: 'Hierarchical Subtopic Decomposition',
      detail: 'Formulating multi-tier Parent Topic → Subtopic → Nested Subtopic trees',
    },
    {
      label: 'Cognitive Taxonomy Calibration (Bloom K1–K6)',
      detail: 'Assigning progressive cognitive levels from Understand (K2) to Create (K6)',
    },
    {
      label: 'Contact Hour Allocation & Pacing',
      detail: 'Balancing modular lecture durations across theoretical models & practical labs',
    },
    {
      label: 'Synthesizing Verified Topic Catalog',
      detail: 'Generated 5 Units, 23 Major Topics & 45 Granular Subtopics with AI badges',
    },
  ];

  useEffect(() => {
    if (!isOpen) {
      setPhase('synthesizing');
      setProgress(0);
      setCurrentStepIndex(0);
      return;
    }

    let currentProg = 0;
    const interval = setInterval(() => {
      currentProg += 5;
      if (currentProg <= 100) {
        setProgress(currentProg);
        if (currentProg < 20) setCurrentStepIndex(0);
        else if (currentProg < 45) setCurrentStepIndex(1);
        else if (currentProg < 70) setCurrentStepIndex(2);
        else if (currentProg < 90) setCurrentStepIndex(3);
        else setCurrentStepIndex(4);
      } else {
        clearInterval(interval);
        setPhase('completed');
      }
    }, 90);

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
              <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                Cognitive Curriculum Synthesizer
              </span>
              <h3 className="text-base font-bold text-white">
                Build Topic Structure with NEURO AI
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
                {phase === 'completed'
                  ? 'Hierarchical Catalog Synthesized Successfully'
                  : 'Synthesizing Topic Hierarchy...'}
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

          {/* Summary Breakdown Grid */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Structure</span>
              <span className="text-sm font-black text-slate-900">5 Units</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Decomposition</span>
              <span className="text-sm font-black text-indigo-600">45 Topics</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Contact Pacing</span>
              <span className="text-sm font-black text-emerald-600">45 Hours</span>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
            {phase !== 'completed' ? (
              <span className="text-xs text-slate-400 italic">Formulating cognitive action mappings...</span>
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
                    onApplyGeneratedHierarchy();
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all cursor-pointer shadow-md"
                >
                  <span>Apply AI Topic Hierarchy</span>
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
