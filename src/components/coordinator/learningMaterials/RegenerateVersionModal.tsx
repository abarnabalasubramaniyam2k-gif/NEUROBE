import React, { useState } from 'react';
import {
  X,
  RotateCcw,
  Sparkles,
  Layers,
  ShieldCheck,
  AlertCircle,
  Code2,
  ChevronDown
} from 'lucide-react';
import {
  LearningMaterialDocument,
  MaterialTemplateType,
  MATERIAL_TEMPLATES,
  MaterialGenerationConfig
} from './learningMaterialTypes';

interface RegenerateVersionModalProps {
  material: LearningMaterialDocument;
  onClose: () => void;
  onConfirmRegenerate: (config: MaterialGenerationConfig, nextVersionTag: string, changelog: string) => void;
  isGenerating?: boolean;
}

export const RegenerateVersionModal: React.FC<RegenerateVersionModalProps> = ({
  material,
  onClose,
  onConfirmRegenerate,
  isGenerating = false,
}) => {
  // Compute next suggested version tag (e.g., if v1.0 -> v2.0 or v1.1)
  const currentMajor = parseInt(material.currentVersion.replace('v', '').split('.')[0] || '1', 10);
  const currentMinor = parseInt(material.currentVersion.replace('v', '').split('.')[1] || '0', 10);
  const nextMajorTag = `v${currentMajor + 1}.0`;
  const nextMinorTag = `v${currentMajor}.${currentMinor + 1}`;

  const [versionTag, setVersionTag] = useState<string>(nextMajorTag);
  const [template, setTemplate] = useState<MaterialTemplateType>('comprehensive_lecture');
  const [changelog, setChangelog] = useState<string>(
    'Regenerated with expanded mathematical proofs, additional boundary condition code drills, and refreshed Bloom K3 exercises.'
  );
  const [narrativePrompt, setNarrativePrompt] = useState<string>(
    'Enrich with deeper algorithmic invariants, additional real-world systems use cases (such as operating system memory pagers), and interactive self-check questions.'
  );
  const [includeExamples, setIncludeExamples] = useState<boolean>(true);
  const [includeExercises, setIncludeExercises] = useState<boolean>(true);
  const [codeLanguage, setCodeLanguage] = useState<'C++' | 'Python' | 'Java' | 'Pseudocode'>('C++');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmRegenerate(
      {
        topicId: material.topicId,
        template,
        narrativePrompt,
        includeExamples,
        includeExercises,
        codeLanguage,
        targetAudience: 'Undergraduate Tier-1',
      },
      versionTag,
      changelog
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl overflow-hidden text-xs">
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <RotateCcw className="w-5 h-5 text-indigo-300" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">Regenerate as New Version</h3>
              <p className="text-[11px] text-slate-300">
                Synthesize updated content into a new revision without overwriting prior approved baselines.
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

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Integrity Guarantee Card */}
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-emerald-900">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5 text-[11px]">
              <strong className="font-bold text-emerald-950 block">
                Version Preservation Guarantee
              </strong>
              <p className="text-emerald-800 leading-snug">
                Your current baseline ({material.currentVersion} • {material.status}) will be safely archived into Version History.
                The new synthesis will be created as <strong>{versionTag} Draft</strong>, remaining editable and reviewable.
              </p>
            </div>
          </div>

          {/* Version Increment Selection */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-800 mb-1">
                Target Version Number <span className="text-rose-500">*</span>
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setVersionTag(nextMajorTag)}
                  className={`flex-1 p-2 rounded-xl border text-center font-mono font-bold text-xs cursor-pointer ${
                    versionTag === nextMajorTag
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {nextMajorTag} (Major)
                </button>
                <button
                  type="button"
                  onClick={() => setVersionTag(nextMinorTag)}
                  className={`flex-1 p-2 rounded-xl border text-center font-mono font-bold text-xs cursor-pointer ${
                    versionTag === nextMinorTag
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {nextMinorTag} (Minor)
                </button>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-800 mb-1">
                Template Format
              </label>
              <select
                value={template}
                onChange={(e) => setTemplate(e.target.value as any)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 text-xs"
              >
                {MATERIAL_TEMPLATES.map((tmpl) => (
                  <option key={tmpl.id} value={tmpl.id}>
                    {tmpl.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Custom Narrative Directives */}
          <div>
            <label className="block font-bold text-slate-800 mb-1">
              New Synthesis Directives & Narrative Prompt
            </label>
            <textarea
              rows={3}
              value={narrativePrompt}
              onChange={(e) => setNarrativePrompt(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs leading-relaxed focus:bg-white"
              placeholder="Specify what should be enhanced, added, or clarified in this version..."
            />
          </div>

          {/* Changelog Entry */}
          <div>
            <label className="block font-bold text-slate-800 mb-1">
              Version Changelog Note (For Audit Log) <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={changelog}
              onChange={(e) => setChangelog(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs font-medium focus:bg-white"
              required
            />
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/80">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includeExamples}
                onChange={(e) => setIncludeExamples(e.target.checked)}
                className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
              />
              <span className="text-xs text-slate-800 font-bold">Include Code Drills</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includeExercises}
                onChange={(e) => setIncludeExercises(e.target.checked)}
                className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
              />
              <span className="text-xs text-slate-800 font-bold">Include Bloom Exercises</span>
            </label>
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
              disabled={isGenerating}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-black text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-indigo-200 animate-pulse" />
              <span>{isGenerating ? 'Synthesizing Version...' : `Generate ${versionTag} Draft`}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
