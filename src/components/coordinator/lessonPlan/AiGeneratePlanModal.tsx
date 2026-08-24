import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Layers,
  BookOpen,
  Clock,
  CheckCircle2,
  Cpu,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import { AssignedCourse } from '../types';

interface AiGeneratePlanModalProps {
  course: AssignedCourse;
  isApprovedAlready: boolean;
  onExecuteGeneration: (config: { pacing: string; granularity: string; targetAsNewDraft: boolean }) => void;
  onClose: () => void;
}

export const AiGeneratePlanModal: React.FC<AiGeneratePlanModalProps> = ({
  course,
  isApprovedAlready,
  onExecuteGeneration,
  onClose,
}) => {
  const [pacing, setPacing] = useState('standard'); // 'standard' | 'accelerated' | 'lab_focused'
  const [granularity, setGranularity] = useState('detailed');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);

  const steps = [
    'Parsing Approved Topics Hierarchy (Units 1–5, 22 Topics)...',
    'Aligning Prescribed Contact Hours (45 Theory + 30 Practical)...',
    'Synthesizing Bloom Cognitive Levels (K1–K6) with Approved Pedagogies...',
    'Indexing Textbooks (Weiss, CLRS) & Reference Citations (Gilberg, Horowitz)...',
    'Generating 49 Synchronized Class-by-Class Delivery Sessions...',
  ];

  const handleStartGeneration = () => {
    setIsGenerating(true);
    setGenerationStep(0);

    const interval = setInterval(() => {
      setGenerationStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            onExecuteGeneration({
              pacing,
              granularity,
              targetAsNewDraft: isApprovedAlready,
            });
          }, 400);
          return prev;
        }
        return prev + 1;
      });
    }, 450);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/40 border border-indigo-400/30 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-indigo-300" />
            </div>
            <div>
              <h3 className="text-sm font-black tracking-tight">
                Generate Lesson Plan with NEURO AI
              </h3>
              <p className="text-xs text-indigo-200 font-mono">
                {course.code} • Automated Academic Synthesis Engine
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isGenerating}
            className="p-1.5 rounded-xl hover:bg-white/10 text-indigo-200 hover:text-white transition-colors cursor-pointer disabled:opacity-40"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 text-xs">
          {/* Approved Plan Notice */}
          {isApprovedAlready && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <strong className="block font-bold">Approved Baseline Protected</strong>
                <p className="text-[11px] text-amber-800 leading-relaxed">
                  Your current lesson plan is in <strong>Approved</strong> state. NEURO AI will generate this plan as a 
                  <strong>New Draft Revision</strong> to strictly protect the approved institutional baseline from being overwritten.
                </p>
              </div>
            </div>
          )}

          {/* Sources Summary Banner */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px] block">
              Synthesizing 4 Approved Academic Artifacts
            </span>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-700">
              <div className="flex items-center gap-1.5 font-medium">
                <Layers className="w-3.5 h-3.5 text-indigo-600" />
                <span>22 Approved Topics (Units 1–5)</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <Clock className="w-3.5 h-3.5 text-indigo-600" />
                <span>75 Total Planned Contact Hours</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                <span>Weiss & CLRS Textbooks</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>18 Approved Pedagogies (PBL, Live Code)</span>
              </div>
            </div>
          </div>

          {!isGenerating ? (
            <div className="space-y-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Instructional Pacing Strategy
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPacing('standard')}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                      pacing === 'standard'
                        ? 'bg-indigo-50/80 border-indigo-500 text-indigo-950 font-bold ring-1 ring-indigo-500'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <strong className="block text-xs">Standard Pacing</strong>
                    <span className="text-[10px] text-slate-500 font-normal">15-Week Semester Schedule</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPacing('accelerated')}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                      pacing === 'accelerated'
                        ? 'bg-indigo-50/80 border-indigo-500 text-indigo-950 font-bold ring-1 ring-indigo-500'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <strong className="block text-xs">Accelerated</strong>
                    <span className="text-[10px] text-slate-500 font-normal">Fast-Track Foundation</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPacing('lab_focused')}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                      pacing === 'lab_focused'
                        ? 'bg-indigo-50/80 border-indigo-500 text-indigo-950 font-bold ring-1 ring-indigo-500'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <strong className="block text-xs">Lab-Coupled</strong>
                    <span className="text-[10px] text-slate-500 font-normal">Concurrent Practical Labs</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Textbook Citation Granularity
                </label>
                <select
                  value={granularity}
                  onChange={(e) => setGranularity(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                >
                  <option value="detailed">Section-Level Precision (e.g. Weiss Ch 3.1–3.4, CLRS Ch 10.2)</option>
                  <option value="chapter">Chapter-Level Aggregation (e.g. Weiss Ch 3, CLRS Ch 10)</option>
                  <option value="comprehensive">Multi-Textbook Primary & Secondary Cross-References</option>
                </select>
              </div>
            </div>
          ) : (
            /* Progress state */
            <div className="py-6 space-y-4 text-center">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mx-auto shadow-md animate-pulse">
                <Cpu className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <strong className="text-sm font-black text-slate-900 block">
                  NEURO AI Synthesis in Progress...
                </strong>
                <p className="text-xs text-indigo-600 font-mono font-medium animate-pulse">
                  {steps[generationStep]}
                </p>
              </div>
              {/* Progress bar */}
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                <div
                  className="bg-indigo-600 h-full transition-all duration-300 rounded-full"
                  style={{ width: `${((generationStep + 1) / steps.length) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-end gap-2 bg-slate-50/80">
          <button
            type="button"
            onClick={onClose}
            disabled={isGenerating}
            className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold transition-colors cursor-pointer disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleStartGeneration}
            disabled={isGenerating}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isApprovedAlready ? 'Generate as New Draft Revision' : 'Generate Full Lesson Plan'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
