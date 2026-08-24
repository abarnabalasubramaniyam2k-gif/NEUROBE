import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  Sliders,
  CheckCircle2,
  AlertCircle,
  FileCheck2,
  RefreshCw,
  Zap,
  Info,
  BookOpen,
  HelpCircle,
  X
} from 'lucide-react';
import { CiaTemplate } from './ciaPaperTypes';
import { AssignedCourse } from '../types';

interface AiCiaGenerationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  template: CiaTemplate;
  course: AssignedCourse;
  onGeneratePaper: (generatedPayload: {
    template: CiaTemplate;
    difficultyMod: 'Standard' | 'Challenging (GATE/Tier-1)' | 'Remedial/Foundational';
    includeAlternativeChoice: boolean;
    includeMarkingScheme: boolean;
    customPrompt?: string;
  }) => void;
}

export const AiCiaGenerationDrawer: React.FC<AiCiaGenerationDrawerProps> = ({
  isOpen,
  onClose,
  template,
  course,
  onGeneratePaper
}) => {
  const [difficultyMod, setDifficultyMod] = useState<'Standard' | 'Challenging (GATE/Tier-1)' | 'Remedial/Foundational'>('Challenging (GATE/Tier-1)');
  const [includeAlternativeChoice, setIncludeAlternativeChoice] = useState(true);
  const [includeMarkingScheme, setIncludeMarkingScheme] = useState(true);
  const [useApprovedBankFirst, setUseApprovedBankFirst] = useState(true);
  const [customPrompt, setCustomPrompt] = useState(
    'Synthesize high-discrimination questions with rigorous proofs, code tracing, and zero ambiguity in distractor statements.'
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationPhase, setGenerationPhase] = useState<string>('');

  if (!isOpen) return null;

  const handleTrigger = () => {
    setIsGenerating(true);
    setGenerationPhase('Analyzing OBE Syllabus & Course Outcome matrices...');

    setTimeout(() => {
      setGenerationPhase('Querying Approved Question Bank pool for direct matches...');
    }, 600);

    setTimeout(() => {
      setGenerationPhase('Synthesizing higher-order Bloom (K3-K6) scenario problems with NEURO-AI...');
    }, 1200);

    setTimeout(() => {
      setGenerationPhase('Calibrating marks distribution, step-wise rubrics, and answer keys...');
    }, 1800);

    setTimeout(() => {
      setIsGenerating(false);
      onGeneratePaper({
        template,
        difficultyMod,
        includeAlternativeChoice,
        includeMarkingScheme,
        customPrompt
      });
      onClose();
    }, 2400);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-200">
        
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-indigo-600 text-white shadow-xs">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-600">
                  NEURO AI Question Paper Synthesizer
                </span>
                <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[10px] font-bold">
                  Gemini 2.5 Pro
                </span>
              </div>
              <h2 className="text-base font-black text-slate-900">
                Generate CIA Questions with NEURO AI
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isGenerating}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50/40">
          {/* Target Template Summary */}
          <div className="bg-white p-4.5 rounded-2xl border border-indigo-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                Target Assessment Template
              </span>
              <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-mono font-bold text-xs">
                {template.version}
              </span>
            </div>
            <h3 className="text-sm font-black text-slate-900">
              {template.templateName}
            </h3>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs font-mono">
              <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/60">
                <span className="text-[10px] text-slate-400 block">Marks</span>
                <strong className="text-slate-800">{template.totalMarks} Marks</strong>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/60">
                <span className="text-[10px] text-slate-400 block">Duration</span>
                <strong className="text-slate-800">{template.durationMinutes} Mins</strong>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/60">
                <span className="text-[10px] text-slate-400 block">Slots</span>
                <strong className="text-slate-800">{template.slots.length} Blueprint Slots</strong>
              </div>
            </div>
          </div>

          {/* AI Synthesis Controls */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800 block">
                Academic Rigor & Cognitive Calibration
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Standard', 'Challenging (GATE/Tier-1)', 'Remedial/Foundational'] as const).map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setDifficultyMod(diff)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                      difficultyMod === diff
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-900 ring-2 ring-indigo-500/20 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {diff.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-xs font-bold text-slate-800 block">
                Synthesis Options & Pedagogical Guardrails
              </span>

              <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer">
                <span>Prioritize Approved Question Bank items first</span>
                <input
                  type="checkbox"
                  checked={useApprovedBankFirst}
                  onChange={(e) => setUseApprovedBankFirst(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer">
                <span>Generate Dual Either/Or Alternates for Part B/C</span>
                <input
                  type="checkbox"
                  checked={includeAlternativeChoice}
                  onChange={(e) => setIncludeAlternativeChoice(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer">
                <span>Generate Detailed Step-wise Evaluation Rubrics</span>
                <input
                  type="checkbox"
                  checked={includeMarkingScheme}
                  onChange={(e) => setIncludeMarkingScheme(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
              </label>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800 block">
                Coordinator Prompt Directives / Specific Constraints (Optional)
              </label>
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                rows={3}
                className="w-full p-3 text-xs rounded-xl border border-slate-300 bg-white font-medium focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. Include real-world system design application for CO2 Part C..."
              />
            </div>
          </div>

          {/* Live Generation Progress State */}
          {isGenerating && (
            <div className="p-5 rounded-2xl bg-indigo-950 text-white space-y-3 shadow-lg border border-indigo-800 animate-in fade-in duration-150">
              <div className="flex items-center gap-3">
                <RefreshCw className="w-5 h-5 text-amber-400 animate-spin" />
                <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
                  NEURO AI Synthesis in progress
                </span>
              </div>
              <p className="text-xs text-indigo-100 font-mono">
                {generationPhase}
              </p>
              <div className="w-full h-1.5 bg-indigo-900 rounded-full overflow-hidden">
                <div className="h-full bg-linear-to-r from-amber-400 to-indigo-400 animate-pulse w-3/4 rounded-full" />
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-6 border-t border-slate-200 bg-white flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            disabled={isGenerating}
            className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleTrigger}
            disabled={isGenerating}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Generate CIA Questions with NEURO AI</span>
          </button>
        </div>
      </div>
    </div>
  );
};
